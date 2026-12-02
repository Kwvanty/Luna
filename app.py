"""Луна · сервер на Flask.

Запуск:  python app.py      (подробнее — README.md)

Сервер хранит только зашифрованные данные. Каждый запрос к /api (кроме входа)
должен быть подписан личным ключом пользователя — иначе он отклоняется,
а IP, с которого идут неподписанные запросы, блокируется.
"""
import base64
import hashlib
import json
import re
import secrets
import threading
import time

from flask import Flask, Response, abort, g, jsonify, render_template, request, send_file

import config
import assistant
import rules
import security
import storage
import telegram_bot

app = Flask(__name__, static_folder="static", template_folder="templates")
app.config["MAX_CONTENT_LENGTH"] = config.MAX_BLOB + 1024
app.json.ensure_ascii = False
storage.init()
print(f"[LUNA STORAGE] SQLite database: {config.DB_PATH}", flush=True)
telegram_bot.setup_webhook()

USER_RE = re.compile(r"^[a-z0-9_.]{3,24}$")
PRESENCE = {}           # uid -> {"t":..., "typing":...}; только в памяти
PRES_LOCK = threading.Lock()
OPEN = {"/api/auth/start", "/api/auth/link-status", "/api/auth/resend", "/api/auth/register", "/api/auth/login", "/api/auth/check-name", "/api/bot/ask"}


def sri(path):
    data = (config.BASE / "static" / path).read_bytes()
    return "sha384-" + base64.b64encode(hashlib.sha384(data).digest()).decode()


def err(msg, code=400):
    return jsonify({"error": msg}), code


# ---------------- охрана каждого запроса ----------------
@app.before_request
def guard():
    ip = security.client_ip(request)
    g.ip = ip
    g.uid = None
    if not security.ip_allowed(ip):
        storage.audit("IP не в списке разрешённых", ip)
        abort(403)
    if security.is_banned(ip):
        abort(429)
    if not request.path.startswith("/api/"):
        return None
    if request.method != "POST":
        abort(405)
    if request.path in OPEN:
        if security.hit("auth:" + ip, 40, 3600):
            return err("Слишком много попыток с вашего адреса. Попробуйте через час", 429)
        return None
    uid, why = security.check_request(request)
    if not uid:
        security.bad_signature(ip, why)
        return err("Запрос отклонён: нет действительной подписи (" + why + ")", 401)
    g.uid = uid
    return None


@app.after_request
def headers(resp):
    for k, v in security.SEC_HEADERS.items():
        resp.headers.setdefault(k, v)
    if request.is_secure:
        resp.headers["Strict-Transport-Security"] = "max-age=63072000; includeSubDomains"
    if request.path.startswith("/api/"):
        resp.headers["Cache-Control"] = "no-store"
        resp.headers["X-Luna-Time"] = str(int(time.time() * 1000))  # чтобы подпись не «устаревала» из-за неточных часов
    return resp


def body():
    try:
        d = json.loads(request.get_data(cache=True) or b"{}")
    except ValueError:
        abort(400)
    if not isinstance(d, dict):
        abort(400)
    return d


# ---------------- страница ----------------
@app.get("/")
def index():
    return render_template(
        "index.html",
        css_sri=sri("css/style.css"),
        js_sri=sri("js/app.js"),
        assistant_sri=sri("js/assistant.js"),
        bot_name=config.BOT_NAME,
        bot_widget_enabled=config.BOT_WIDGET_ENABLED,
    )


# ---------------- Telegram: привязка по @username, вход и регистрация ----------------
TELEGRAM_USERNAME_RE = re.compile(r"^[A-Za-z0-9_]{5,32}$")


def telegram_code_key(telegram_id):
    return "tg:" + str(telegram_id)


def telegram_link_hash(token):
    return security.code_hash("telegram-link", "start", str(token))


def get_telegram_link(token, purpose=None, verified=False):
    token = str(token or "").strip()
    if not re.fullmatch(r"[A-Za-z0-9_-]{24,80}", token):
        return None
    row = storage.conn().execute(
        "SELECT * FROM telegram_links WHERE token_hash=?", (telegram_link_hash(token),)
    ).fetchone()
    if not row or row["expires"] < storage.now():
        return None
    if purpose and row["purpose"] != purpose:
        return None
    if verified and row["status"] != "verified":
        return None
    return row


def start_code(telegram_id, purpose):
    if not config.BOT_ENABLED:
        return False
    code = security.new_code()
    key = telegram_code_key(telegram_id)
    storage.conn().execute(
        "INSERT INTO codes VALUES(?,?,?,?,0) ON CONFLICT(email,purpose) DO UPDATE SET hash=excluded.hash,expires=excluded.expires,tries=0",
        (key, purpose, security.code_hash(key, purpose, code), storage.now() + config.CODE_TTL))
    try:
        telegram_bot.send_code(telegram_id, code, purpose)
        return True
    except telegram_bot.TelegramError as exc:
        storage.conn().execute("DELETE FROM codes WHERE email=? AND purpose=?", (key, purpose))
        print(f"[LUNA BOT] Could not deliver verification code: {exc}", flush=True)
        return False


def take_code(telegram_id, purpose, code):
    key = telegram_code_key(telegram_id)
    c = storage.conn()
    r = c.execute("SELECT hash,expires,tries FROM codes WHERE email=? AND purpose=?", (key, purpose)).fetchone()
    if not r or r["expires"] < storage.now():
        return "Код устарел — запросите новый в Telegram"
    if r["tries"] >= 5:
        c.execute("DELETE FROM codes WHERE email=? AND purpose=?", (key, purpose))
        return "Слишком много неверных попыток — запросите новый код"
    if not security.same(r["hash"], security.code_hash(key, purpose, str(code).strip())):
        c.execute("UPDATE codes SET tries=tries+1 WHERE email=? AND purpose=?", (key, purpose))
        return "Неверный код"
    c.execute("DELETE FROM codes WHERE email=? AND purpose=?", (key, purpose))
    return None


def handle_telegram_link(token, telegram_user):
    """Called only from the verified private-chat webhook after /start link_<token>."""
    token_hash = telegram_link_hash(token)
    c = storage.conn()
    link = c.execute("SELECT * FROM telegram_links WHERE token_hash=?", (token_hash,)).fetchone()
    if not link or link["expires"] < storage.now():
        return "Эта ссылка устарела или уже недействительна. Вернитесь на сайт Luna и запросите новую."
    if link["status"] == "verified":
        return "✅ Telegram уже подтверждён. Вернитесь на сайт Luna и нажмите «Проверить подтверждение»."
    if link["status"] == "already_linked":
        return "Этот Telegram уже привязан к аккаунту Luna. На сайте выберите «Вход»."
    if link["status"] == "no_account":
        return "Этот Telegram пока не привязан к аккаунту Luna. На сайте выберите «Регистрация»."
    if link["status"] == "processing":
        return "⏳ Подтверждение уже обрабатывается. Вернитесь на сайт через несколько секунд."

    telegram_id = str(telegram_user.get("id") or "").strip()
    actual_username = str(telegram_user.get("username") or "").strip().lstrip("@").casefold()
    if not telegram_id.isdigit() or not (5 <= len(telegram_id) <= 16):
        return "Не удалось прочитать Telegram ID. Попробуйте открыть бота ещё раз."
    if not actual_username:
        return "У вашего Telegram-аккаунта не задан username. Создайте его в настройках Telegram, затем повторите привязку."
    if not security.same(actual_username, link["expected_username"].casefold()):
        return (
            f"❌ Username не совпадает. Сейчас ваш Telegram username: @{actual_username}. "
            "Вернитесь на сайт и укажите именно его."
        )

    if link["purpose"] == "reg":
        if c.execute("SELECT 1 FROM accounts WHERE telegram_id=?", (telegram_id,)).fetchone():
            c.execute("UPDATE telegram_links SET status='already_linked' WHERE token_hash=?", (token_hash,))
            return "Этот Telegram уже привязан к аккаунту Luna. Выберите на сайте «Вход»."
    else:
        if not c.execute("SELECT 1 FROM accounts WHERE telegram_id=?", (telegram_id,)).fetchone():
            c.execute("UPDATE telegram_links SET status='no_account' WHERE token_hash=?", (token_hash,))
            return "Аккаунт с этим Telegram пока не найден. Вернитесь на сайт и выберите «Регистрация»."

    changed = c.execute(
        "UPDATE telegram_links SET status='processing',telegram_id=?,actual_username=? "
        "WHERE token_hash=? AND status='pending'",
        (telegram_id, actual_username, token_hash)
    ).rowcount
    if not changed:
        return "⏳ Эта ссылка уже обрабатывается. Вернитесь на сайт и проверьте подтверждение."

    if not start_code(telegram_id, link["purpose"]):
        c.execute(
            "UPDATE telegram_links SET status='pending',telegram_id=NULL,actual_username=NULL WHERE token_hash=?",
            (token_hash,)
        )
        return "Не удалось отправить код. Напишите боту /start ещё раз или запросите новую ссылку на сайте."

    c.execute("UPDATE telegram_links SET status='verified' WHERE token_hash=?", (token_hash,))
    return (
        "✅ Telegram успешно подтверждён!\n\n"
        "Код подтверждения отправлен отдельным сообщением. Вернитесь на сайт Luna, "
        "нажмите «Проверить подтверждение» и введите полученный код."
    )


@app.post("/api/auth/start")
def auth_start():
    d = body()
    purpose = d.get("purpose")
    if purpose not in ("reg", "login"):
        return err("Неизвестная операция авторизации")
    if not config.BOT_ENABLED or not config.BOT_USERNAME:
        return err("Telegram-бот не настроен. Проверьте BOT_TOKEN и BOT_USERNAME в bot_settings.txt", 503)

    entered = str(d.get("telegram_username", "")).strip().lstrip("@")
    if not TELEGRAM_USERNAME_RE.fullmatch(entered):
        return err("Введите Telegram username: от 5 до 32 символов, латинские буквы, цифры и _; можно с @")
    expected_username = entered.casefold()
    if security.hit("telegram-link-ip:" + g.ip, 6, 900):
        return err("Слишком много попыток привязки. Попробуйте через 15 минут", 429)

    token = secrets.token_urlsafe(24)
    token_hash = telegram_link_hash(token)
    now = storage.now()
    c = storage.conn()
    c.execute("DELETE FROM telegram_links WHERE expires<?", (now,))
    c.execute(
        "INSERT INTO telegram_links(token_hash,expected_username,purpose,status,created,expires) VALUES(?,?,?,'pending',?,?)",
        (token_hash, expected_username, purpose, now, now + config.BOT_LINK_TTL)
    )
    deep_link = f"https://t.me/{config.BOT_USERNAME}?start=link_{token}"
    storage.audit("создана Telegram-ссылка привязки (" + purpose + ")", g.ip)
    return jsonify({"ok": True, "link_token": token, "bot_url": deep_link,
                    "expires_in": config.BOT_LINK_TTL, "username": expected_username})


@app.post("/api/auth/link-status")
def auth_link_status():
    d = body()
    link = get_telegram_link(d.get("link_token"))
    if not link:
        return err("Ссылка привязки истекла. Начните заново", 410)
    status = link["status"]
    result = {"status": status, "expires_in": max(0, link["expires"] - storage.now())}
    if status == "verified":
        result.update({"telegram_id": link["telegram_id"], "telegram_username": link["actual_username"]})
    return jsonify(result)


@app.post("/api/auth/resend")
def auth_resend():
    d = body()
    link = get_telegram_link(d.get("link_token"), verified=True)
    if not link:
        return err("Сначала подтвердите Telegram через кнопку Start у бота", 400)
    telegram_id = link["telegram_id"]
    if security.hit("telegram-resend:" + telegram_id, 3, 900):
        return err("Слишком часто. Запросите новый код позже", 429)
    if not start_code(telegram_id, link["purpose"]):
        return err("Не удалось отправить сообщение. Откройте бота и нажмите Start", 502)
    return jsonify({"ok": True})


@app.post("/api/auth/check-name")
def check_name():
    d = body()
    un = str(d.get("username", "")).strip().lower().lstrip("@")
    link = get_telegram_link(d.get("link_token"), purpose="reg", verified=True)
    if not link:
        return err("Сначала подтвердите Telegram", 401)
    taken = storage.conn().execute("SELECT 1 FROM accounts WHERE username=?", (un,)).fetchone()
    reserved = un == config.ADMIN_USERNAME and (
        not config.ADMIN_TELEGRAM_USERNAME
        or link["actual_username"] != config.ADMIN_TELEGRAM_USERNAME
        or bool(rules.owner_uid())
    )
    return jsonify({"taken": bool(taken) or reserved})


@app.post("/api/auth/register")
def auth_register():
    d = body()
    link = get_telegram_link(d.get("link_token"), purpose="reg", verified=True)
    if not link:
        return err("Telegram не подтверждён или ссылка истекла. Начните регистрацию заново", 401)
    telegram_id = link["telegram_id"]
    actual_username = link["actual_username"]
    un = str(d.get("username", "")).strip().lower().lstrip("@")
    name = str(d.get("name", "")).strip()[:32]
    if not config.BOT_ENABLED:
        return err("Telegram-бот не настроен", 503)
    if not USER_RE.match(un):
        return err("Имя пользователя: латиница, цифры, «_» и «.», от 3 до 24 символов")
    if not name:
        return err("Введите имя")
    if un == config.ADMIN_USERNAME:
        if not config.ADMIN_TELEGRAM_USERNAME:
            return err("В bot_settings.txt не задан ADMIN_TELEGRAM_USERNAME")
        if actual_username != config.ADMIN_TELEGRAM_USERNAME:
            return err("Это имя пользователя зарезервировано")
        if rules.owner_uid():
            return err("Владелец Luna уже зарегистрирован")
    try:
        sign_pub = security.clean_jwk(d.get("sign_pub"))
        pub = security.clean_jwk(d.get("pub"))
    except (ValueError, KeyError, TypeError):
        return err("Повреждённые ключи")
    vault, kid, auth = d.get("vault"), str(d.get("kid", ""))[:20], str(d.get("auth", ""))
    if not isinstance(vault, dict) or len(json.dumps(vault)) > 20000 or len(auth) < 20:
        return err("Повреждённые данные")
    c = storage.conn()
    if c.execute("SELECT 1 FROM accounts WHERE username=?", (un,)).fetchone():
        return err("Это имя уже занято")
    if c.execute("SELECT 1 FROM accounts WHERE telegram_id=?", (telegram_id,)).fetchone():
        return err("Этот Telegram уже привязан к аккаунту. Попробуйте войти")
    bad = take_code(telegram_id, "reg", d.get("code"))
    if bad:
        return err(bad)
    uid = "u" + secrets.token_hex(10)
    salt = secrets.token_hex(16)
    # Legacy email column remains for database compatibility; no email is sent or used.
    internal_key = f"tg-{telegram_id}@telegram.local"
    try:
        c.execute(
            "INSERT INTO accounts(uid,email,username,auth_hash,auth_salt,sign_pub,vault,created,telegram_id) VALUES(?,?,?,?,?,?,?,?,?)",
            (uid, internal_key, un, security.auth_hash(auth, salt), salt, json.dumps(sign_pub), json.dumps(vault), storage.now(), telegram_id))
    except Exception:
        return err("Telegram или имя уже заняты")
    t = int(time.time() * 1000)
    storage.put("users/" + uid, {"name": name, "user": un, "bio": "", "photo": None, "g": int(uid[1:5], 16) % 8,
                                 "banner": {"i": int(uid[5:9], 16) % 8}, "wear": None, "t": t, "seen": t,
                                 "pub": pub, "kid": kid, "pubs": {kid: pub}, "v": 4})
    storage.put("priv/" + uid, {"vault": vault, "stars": 0, "got": [], "close": [], "set": {}})
    storage.put("names/" + un, {"uid": uid})
    if un == config.ADMIN_USERNAME and actual_username == config.ADMIN_TELEGRAM_USERNAME and not rules.owner_uid():
        storage.put("meta/owner", {"uid": uid})
    c.execute("DELETE FROM telegram_links WHERE token_hash=?", (link["token_hash"],))
    storage.audit("регистрация через Telegram username", g.ip, uid)
    return jsonify({"uid": uid})


@app.post("/api/auth/login")
def auth_login():
    d = body()
    link = get_telegram_link(d.get("link_token"), purpose="login", verified=True)
    if not link:
        return err("Telegram не подтверждён или ссылка истекла. Начните вход заново", 401)
    telegram_id = link["telegram_id"]
    c = storage.conn()
    acc = c.execute("SELECT * FROM accounts WHERE telegram_id=?", (telegram_id,)).fetchone()
    if not acc:
        return err("Аккаунт с этим Telegram не найден. Выберите регистрацию")
    if acc["locked_until"] > storage.now():
        return err(f"Аккаунт временно заблокирован после неверных паролей. Подождите {acc['locked_until'] - storage.now()} с", 429)
    bad = take_code(telegram_id, "login", d.get("code"))
    if bad:
        return err(bad)
    if not security.same(acc["auth_hash"], security.auth_hash(str(d.get("auth", "")), acc["auth_salt"])):
        fails = acc["fails"] + 1
        lock = storage.now() + min(3600, 30 * 2 ** max(0, fails - 3)) if fails >= 3 else 0
        c.execute("UPDATE accounts SET fails=?,locked_until=? WHERE uid=?", (fails, lock, acc["uid"]))
        storage.audit("неверный пароль", g.ip, acc["uid"])
        start_code(telegram_id, "login")
        return err("Неверный пароль. Новый код отправлен в Telegram", 403)
    c.execute("UPDATE accounts SET fails=0,locked_until=0 WHERE uid=?", (acc["uid"],))
    c.execute("DELETE FROM telegram_links WHERE token_hash=?", (link["token_hash"],))
    storage.audit("вход через Telegram username", g.ip, acc["uid"])
    return jsonify({"uid": acc["uid"], "vault": json.loads(acc["vault"]), "username": acc["username"]})


@app.post("/api/bot/ask")
def bot_ask():
    if not config.BOT_WIDGET_ENABLED:
        return err("Помощник временно отключён", 503)
    if security.hit("assistant:" + g.ip, 12, 60):
        return err("Слишком много сообщений. Попробуйте чуть позже", 429)
    d = body()
    message = d.get("message")
    if not isinstance(message, str) or not message.strip() or len(message) > 1500:
        return err("Напишите вопрос до 1500 символов")
    history = d.get("history", [])
    if not isinstance(history, list):
        history = []
    return jsonify({"reply": assistant.ask_assistant(message, history)})


@app.post("/telegram/webhook/<secret>")
def telegram_webhook(secret):
    expected = config.BOT_WEBHOOK_SECRET
    provided = request.headers.get("X-Telegram-Bot-Api-Secret-Token", "")
    if not expected or not security.same(secret, expected) or not security.same(provided, expected):
        abort(403)
    if not config.BOT_ENABLED:
        return err("bot disabled", 503)
    try:
        update = request.get_json(silent=True) or {}
        telegram_bot.handle_update(update, assistant, handle_telegram_link)
    except telegram_bot.TelegramError as exc:
        print(f"[LUNA BOT] Webhook message failed: {exc}", flush=True)
    except Exception as exc:
        print(f"[LUNA BOT] Webhook handler error: {type(exc).__name__}", flush=True)
    return jsonify({"ok": True})


@app.post("/api/auth/password")
def auth_password():
    d = body()
    vault, auth = d.get("vault"), str(d.get("auth", ""))
    if not isinstance(vault, dict) or len(auth) < 20:
        return err("Повреждённые данные")
    salt = secrets.token_hex(16)
    storage.conn().execute("UPDATE accounts SET auth_hash=?,auth_salt=?,vault=? WHERE uid=?",
                           (security.auth_hash(auth, salt), salt, json.dumps(vault), g.uid))
    old = storage.get("priv/" + g.uid) or {}
    storage.put("priv/" + g.uid, {**old, "vault": vault})
    storage.audit("смена пароля", g.ip, g.uid)
    return jsonify({"ok": True})


@app.post("/api/auth/delete")
def auth_delete():
    uid = g.uid
    acc = storage.conn().execute("SELECT username FROM accounts WHERE uid=?", (uid,)).fetchone()
    for p in ("users/" + uid, "priv/" + uid, "names/" + (acc["username"] if acc else "-")):
        storage.delete(p)
    storage.conn().execute("DELETE FROM accounts WHERE uid=?", (uid,))
    storage.audit("аккаунт удалён", g.ip, uid)
    return jsonify({"ok": True})


# ---------------- база документов ----------------
def doc_path(d, key="path"):
    p = d.get(key)
    if not storage.valid_path(p, doc=True):
        abort(400)
    return p


def payload(d):
    data = d.get("data")
    if not isinstance(data, dict):
        abort(400)
    if len(json.dumps(data)) > config.MAX_JSON:
        abort(413)
    return data


def denied():
    d = request.get_json(silent=True) or {}
    storage.audit("отказано в доступе: " + request.path + " " + str(d.get("path") or d.get("coll")), g.ip, g.uid)
    return err("Нет доступа", 403)


@app.post("/api/db/get")
def db_get():
    p = doc_path(body())
    data = storage.get(p)
    if not rules.can_read(g.uid, p, data):
        return denied()
    return jsonify({"exists": data is not None, "data": data})


def match(doc, wh):
    for f, op, v in wh:
        x = doc.get(f)
        if op == "==" and x != v:
            return False
        if op == "array-contains" and not (isinstance(x, list) and v in x):
            return False
    return True


@app.post("/api/db/query")
def db_query():
    d = body()
    coll = d.get("coll")
    if not storage.valid_path(coll, doc=False):
        abort(400)
    wh = [w for w in (d.get("where") or []) if isinstance(w, list) and len(w) == 3 and w[1] in ("==", "array-contains")]
    rows = [(i, x) for i, x in storage.query(coll) if match(x, wh) and rules.can_read(g.uid, coll + "/" + i, x)]
    ob = d.get("orderBy")
    if isinstance(ob, list) and len(ob) == 2:
        rows.sort(key=lambda r: (r[1].get(ob[0]) is None, r[1].get(ob[0]) or 0), reverse=ob[1] == "desc")
    lim = d.get("limit")
    if isinstance(lim, int) and lim > 0:
        rows = rows[:lim]
    return jsonify({"docs": [{"id": i, "data": x} for i, x in rows]})


def write(p, new, op):
    if p.startswith("users/") and new is not None:
        un = str(new.get("user", "")).lower()
        acc = storage.conn().execute("SELECT username FROM accounts WHERE uid=?", (g.uid,)).fetchone()
        if acc and un and un != acc["username"]:
            if not USER_RE.match(un) or un == config.ADMIN_USERNAME:
                return err("Это имя нельзя занять")
            try:
                storage.conn().execute("UPDATE accounts SET username=? WHERE uid=?", (un, g.uid))
            except Exception:
                return err("Это имя уже занято")
    if op == "delete":
        storage.delete(p)
    else:
        storage.put(p, new)
    return jsonify({"ok": True})


@app.post("/api/db/set")
def db_set():
    d = body()
    p, data = doc_path(d), payload(d)
    old = storage.get(p)
    if not rules.can_write(g.uid, p, old, data, "set"):
        return denied()
    return write(p, data, "set")


@app.post("/api/db/update")
def db_update():
    d = body()
    p, patch = doc_path(d), payload(d)
    old = storage.get(p)
    if old is None:
        storage.audit("нет документа: " + p, g.ip, g.uid)
        return err("Документа нет", 404)
    new = storage.merge(old, patch)
    if not rules.can_write(g.uid, p, old, new, "update"):
        return denied()
    return write(p, new, "update")


@app.post("/api/db/delete")
def db_delete():
    p = doc_path(body())
    old = storage.get(p)
    if old is None:
        return jsonify({"ok": True})
    if not rules.can_write(g.uid, p, old, None, "delete"):
        return denied()
    return write(p, None, "delete")


@app.post("/api/db/add")
def db_add():
    d = body()
    coll = d.get("coll")
    if not storage.valid_path(coll, doc=False):
        abort(400)
    data = payload(d)
    p = coll + "/" + secrets.token_urlsafe(15).replace("-", "a").replace("_", "b")
    if not rules.can_write(g.uid, p, None, data, "set"):
        return denied()
    storage.put(p, data)
    return jsonify({"id": p.rsplit("/", 1)[1]})


def visible(uid, path):
    p = path.split("/")
    if p[0] == "priv":
        return len(p) > 1 and p[1] == uid
    if p[0] == "rooms" and len(p) > 2:
        room = storage.get("rooms/" + p[1])
        return rules.member(room, uid) or bool(room and room.get("pub"))
    return True


@app.post("/api/db/changes")
def db_changes():
    since = body().get("since")
    since = since if isinstance(since, int) and since >= 0 else storage.seq()
    pres_v = body().get("pv", 0)
    deadline = time.time() + 20
    while True:
        cur = storage.seq()
        if cur > since or PRES_V[0] != pres_v or time.time() > deadline:
            break
        with storage.changed:
            storage.changed.wait(timeout=2)
    paths = [x for x in storage.changes_since(since) if visible(g.uid, x)] if cur > since else []
    with PRES_LOCK:
        n = time.time()
        peers = {u: v for u, v in PRESENCE.items() if n - v["t"] < 70 and not v.get("hidden")}
    if secrets.randbelow(50) == 0:
        storage.housekeeping()
    return jsonify({"seq": cur, "paths": paths, "pv": PRES_V[0], "peers": peers})


PRES_V = [0]


@app.post("/api/presence")
def presence():
    d = body()
    with PRES_LOCK:
        typing = d.get("typing") if isinstance(d.get("typing"), str) and len(d.get("typing")) < 120 else None
        old = PRESENCE.get(g.uid, {})
        PRESENCE[g.uid] = {"t": time.time(), "typing": typing, "hidden": bool(d.get("hidden"))}
        if old.get("typing") != typing or old.get("hidden") != bool(d.get("hidden")) or not old:
            PRES_V[0] += 1
    storage._notify()
    return jsonify({"ok": True})


# ---------------- файлы: видео баннера и истории ----------------
CTYPES = {"video/mp4", "video/webm", "video/quicktime", "application/octet-stream", "image/jpeg", "image/png", "image/webp"}


@app.post("/api/blob")
def blob_put():
    ctype = request.headers.get("X-Blob-Type", "application/octet-stream")
    kind = request.headers.get("X-Blob-Kind", "file")
    if ctype not in CTYPES or kind not in ("banner", "story", "file"):
        return err("Такой тип файла не поддерживается")
    data = request.get_data(cache=True)
    if not data or len(data) > config.MAX_BLOB:
        return err("Файл слишком большой (до 25 МБ)", 413)
    if security.hit("blob:" + g.uid, 30, 3600):
        return err("Слишком много загрузок, попробуйте позже", 429)
    bid = secrets.token_urlsafe(24)
    (config.DATA_DIR / "blobs" / bid).write_bytes(data)
    storage.conn().execute("INSERT INTO blobs VALUES(?,?,?,?,?,?)", (bid, g.uid, ctype, len(data), kind, storage.now()))
    return jsonify({"id": bid, "url": "/blob/" + bid})


@app.get("/blob/<bid>")
def blob_get(bid):
    if not re.fullmatch(r"[A-Za-z0-9_\-]{20,64}", bid):
        abort(404)
    r = storage.conn().execute("SELECT ctype FROM blobs WHERE id=?", (bid,)).fetchone()
    f = config.DATA_DIR / "blobs" / bid
    if not r or not f.exists():
        abort(404)
    resp = send_file(f, mimetype=r["ctype"], conditional=True, max_age=86400)
    resp.headers["Content-Disposition"] = "inline"
    return resp


@app.errorhandler(413)
def too_big(_):
    return err("Слишком большой запрос", 413)


if __name__ == "__main__":
    print(f"\n  🌙 Луна запущена: http://{config.HOST}:{config.PORT}\n")
    if not config.BOT_ENABLED:
        print("  ⚠ Telegram-бот не настроен: заполните bot_settings.txt.\n")
    try:
        from waitress import serve
        serve(app, host=config.HOST, port=config.PORT, threads=16)
    except ImportError:
        app.run(host=config.HOST, port=config.PORT, threaded=True)
