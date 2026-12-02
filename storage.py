"""Луна · хранилище.

Документы хранятся как JSON в SQLite (путь вида rooms/abc/msgs/xyz).
Сервер видит только то, что прислал клиент, а всё личное клиент шлёт
уже зашифрованным: текст, фото, реакции, истории, суммы звёзд.
"""
import json
import sqlite3
import threading
import time

import config

_local = threading.local()
_lock = threading.Lock()
changed = threading.Condition()

SCHEMA = """
PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS docs(path TEXT PRIMARY KEY, coll TEXT NOT NULL, data TEXT NOT NULL, seq INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS docs_coll ON docs(coll);
CREATE TABLE IF NOT EXISTS tomb(path TEXT PRIMARY KEY, coll TEXT NOT NULL, seq INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS counter(id INTEGER PRIMARY KEY CHECK(id=1), seq INTEGER NOT NULL);
INSERT OR IGNORE INTO counter VALUES(1,0);
CREATE TABLE IF NOT EXISTS accounts(
  uid TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, username TEXT UNIQUE NOT NULL,
  auth_hash TEXT NOT NULL, auth_salt TEXT NOT NULL, sign_pub TEXT NOT NULL, vault TEXT NOT NULL,
  created INTEGER NOT NULL, fails INTEGER NOT NULL DEFAULT 0, locked_until INTEGER NOT NULL DEFAULT 0,
  telegram_id TEXT, phone TEXT, auth_identity TEXT, telegram_username TEXT);
CREATE TABLE IF NOT EXISTS codes(email TEXT NOT NULL, purpose TEXT NOT NULL, hash TEXT NOT NULL,
  expires INTEGER NOT NULL, tries INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(email,purpose));
CREATE TABLE IF NOT EXISTS telegram_links(
  token_hash TEXT PRIMARY KEY, expected_username TEXT NOT NULL, purpose TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending', telegram_id TEXT, actual_username TEXT,
  account_uid TEXT, created INTEGER NOT NULL, expires INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS telegram_links_expiry ON telegram_links(expires);
CREATE TABLE IF NOT EXISTS nonces(nonce TEXT PRIMARY KEY, t INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS hits(key TEXT NOT NULL, t INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS hits_key ON hits(key,t);
CREATE TABLE IF NOT EXISTS bans(ip TEXT PRIMARY KEY, until INTEGER NOT NULL, reason TEXT);
CREATE TABLE IF NOT EXISTS blobs(id TEXT PRIMARY KEY, owner TEXT NOT NULL, ctype TEXT NOT NULL,
  size INTEGER NOT NULL, kind TEXT NOT NULL, created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS audit(t INTEGER NOT NULL, ip TEXT, uid TEXT, event TEXT NOT NULL);
"""


def conn():
    c = getattr(_local, "c", None)
    if c is None:
        c = sqlite3.connect(config.DB_PATH, timeout=20, isolation_level=None, check_same_thread=False)
        c.row_factory = sqlite3.Row
        c.execute("PRAGMA busy_timeout=20000")
        c.execute("PRAGMA foreign_keys=ON")
        c.execute("PRAGMA synchronous=FULL")
        c.execute("PRAGMA temp_store=MEMORY")
        c.execute("PRAGMA wal_autocheckpoint=1000")
        _local.c = c
    return c


def init():
    c = conn()
    c.executescript(SCHEMA)
    # Upgrade databases created before Telegram-only authentication.
    columns = {row[1] for row in c.execute("PRAGMA table_info(accounts)").fetchall()}
    if "telegram_id" not in columns:
        c.execute("ALTER TABLE accounts ADD COLUMN telegram_id TEXT")
    if "phone" not in columns:
        c.execute("ALTER TABLE accounts ADD COLUMN phone TEXT")
    if "auth_identity" not in columns:
        c.execute("ALTER TABLE accounts ADD COLUMN auth_identity TEXT")
    if "telegram_username" not in columns:
        c.execute("ALTER TABLE accounts ADD COLUMN telegram_username TEXT")
    c.execute("UPDATE accounts SET auth_identity=COALESCE(NULLIF(telegram_id,''),uid) WHERE auth_identity IS NULL OR auth_identity=''")
    c.execute("CREATE INDEX IF NOT EXISTS accounts_email_lower_idx ON accounts(lower(email))")
    c.execute("CREATE UNIQUE INDEX IF NOT EXISTS accounts_telegram_id_uq "
              "ON accounts(telegram_id) WHERE telegram_id IS NOT NULL")
    c.execute("CREATE UNIQUE INDEX IF NOT EXISTS accounts_phone_uq "
              "ON accounts(phone) WHERE phone IS NOT NULL AND phone!=''")
    link_columns = {row[1] for row in c.execute("PRAGMA table_info(telegram_links)").fetchall()}
    if "account_uid" not in link_columns:
        c.execute("ALTER TABLE telegram_links ADD COLUMN account_uid TEXT")
    c.execute("CREATE INDEX IF NOT EXISTS telegram_links_expiry ON telegram_links(expires)")


def now():
    return int(time.time())


def coll_of(path):
    return path.rsplit("/", 1)[0] if "/" in path else ""


def valid_path(path, doc=True):
    if not isinstance(path, str) or len(path) > 300:
        return False
    parts = path.split("/")
    if any(not p or len(p) > 120 or p in (".", "..") for p in parts):
        return False
    if any(not all(ch.isalnum() or ch in "-_." for ch in p) for p in parts):
        return False
    return (len(parts) % 2 == 0) if doc else (len(parts) % 2 == 1)


def _bump(c):
    c.execute("UPDATE counter SET seq=seq+1 WHERE id=1")
    return c.execute("SELECT seq FROM counter WHERE id=1").fetchone()[0]


def get(path):
    r = conn().execute("SELECT data FROM docs WHERE path=?", (path,)).fetchone()
    return json.loads(r[0]) if r else None


def query(coll):
    rows = conn().execute("SELECT path,data FROM docs WHERE coll=?", (coll,)).fetchall()
    return [(r[0].rsplit("/", 1)[1], json.loads(r[1])) for r in rows]


def put(path, data):
    with _lock:
        c = conn()
        c.execute("BEGIN IMMEDIATE")
        try:
            s = _bump(c)
            c.execute("INSERT INTO docs(path,coll,data,seq) VALUES(?,?,?,?) ON CONFLICT(path) DO UPDATE SET data=excluded.data,seq=excluded.seq",
                      (path, coll_of(path), json.dumps(data, ensure_ascii=False, separators=(",", ":")), s))
            c.execute("DELETE FROM tomb WHERE path=?", (path,))
            c.execute("COMMIT")
        except Exception:
            c.execute("ROLLBACK")
            raise
    _notify()


def delete(path):
    with _lock:
        c = conn()
        c.execute("BEGIN IMMEDIATE")
        try:
            s = _bump(c)
            c.execute("DELETE FROM docs WHERE path=? OR path LIKE ?", (path, path + "/%"))
            c.execute("INSERT INTO tomb(path,coll,seq) VALUES(?,?,?) ON CONFLICT(path) DO UPDATE SET seq=excluded.seq", (path, coll_of(path), s))
            c.execute("COMMIT")
        except Exception:
            c.execute("ROLLBACK")
            raise
    _notify()


def seq():
    return conn().execute("SELECT seq FROM counter WHERE id=1").fetchone()[0]


def changes_since(since, limit=500):
    c = conn()
    a = c.execute("SELECT path,seq FROM docs WHERE seq>? ORDER BY seq LIMIT ?", (since, limit)).fetchall()
    b = c.execute("SELECT path,seq FROM tomb WHERE seq>? ORDER BY seq LIMIT ?", (since, limit)).fetchall()
    return [r[0] for r in a] + [r[0] for r in b]


def _notify():
    with changed:
        changed.notify_all()


def merge(old, patch):
    """Слияние как у Firestore update: вложенные объекты сливаются, остальное заменяется."""
    out = dict(old or {})
    for k, v in patch.items():
        if isinstance(v, dict) and v and isinstance(out.get(k), dict):
            out[k] = merge(out[k], v)
        else:
            out[k] = v
    return out


def audit(event, ip=None, uid=None):
    try:
        conn().execute("INSERT INTO audit VALUES(?,?,?,?)", (now(), ip, uid, event[:300]))
    except sqlite3.Error:
        pass


def housekeeping():
    t = now()
    c = conn()
    c.execute("DELETE FROM nonces WHERE t<?", (t - 600,))
    c.execute("DELETE FROM hits WHERE t<?", (t - 3600,))
    c.execute("DELETE FROM codes WHERE expires<?", (t,))
    c.execute("DELETE FROM telegram_links WHERE expires<? OR created<?", (t, t - 86400))
    c.execute("DELETE FROM bans WHERE until<?", (t,))
    c.execute("DELETE FROM tomb WHERE seq < (SELECT seq FROM counter)-100000")
    old = c.execute("SELECT id FROM blobs WHERE kind='story' AND created<?", (t - 72 * 3600,)).fetchall()
    for r in old:
        try:
            (config.DATA_DIR / "blobs" / r[0]).unlink()
        except FileNotFoundError:
            pass
        c.execute("DELETE FROM blobs WHERE id=?", (r[0],))
