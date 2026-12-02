"""Луна · настройки сервера.

Все значения берутся из переменных окружения (или файла .env рядом с app.py).
Ничего секретного в коде не хранится: секретный ключ сервера создаётся
один раз при первом запуске и лежит в data/secret.key.
"""
import os
import secrets
from pathlib import Path

BASE = Path(__file__).resolve().parent


def _load_env():
    env = BASE / ".env"
    if not env.exists():
        return
    for line in env.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


_load_env()

DATA_DIR = Path(os.environ.get("LUNA_DATA", BASE / "data"))
DATA_DIR.mkdir(parents=True, exist_ok=True)
(DATA_DIR / "blobs").mkdir(exist_ok=True)
DB_PATH = DATA_DIR / "luna.sqlite3"


def _secret():
    p = DATA_DIR / "secret.key"
    if os.environ.get("LUNA_SECRET"):
        return os.environ["LUNA_SECRET"].encode()
    if not p.exists():
        p.write_text(secrets.token_hex(32))
        try:
            os.chmod(p, 0o600)
        except OSError:
            pass
    return p.read_text().strip().encode()


SECRET = _secret()

HOST = os.environ.get("LUNA_HOST", "127.0.0.1")
PORT = int(os.environ.get("LUNA_PORT", "5000"))
# за прокси (nginx, Render и т.п.) реальный IP приходит в X-Forwarded-For
TRUST_PROXY = os.environ.get("LUNA_TRUST_PROXY", "0") == "1"

# владелец звёзд: только аккаунт с этой почтой может взять имя @backmounta
ADMIN_USERNAME = os.environ.get("LUNA_ADMIN_USERNAME", "backmounta").lower()
ADMIN_EMAIL = os.environ.get("LUNA_ADMIN_EMAIL", "").strip().lower()

# почта для кодов подтверждения
SMTP_HOST = os.environ.get("SMTP_HOST", "")
SMTP_PORT = int(os.environ.get("SMTP_PORT", "587"))
SMTP_USER = os.environ.get("SMTP_USER", "")
SMTP_PASS = os.environ.get("SMTP_PASS", "")
SMTP_SSL = os.environ.get("SMTP_SSL", "0") == "1"
MAIL_FROM = os.environ.get("MAIL_FROM", SMTP_USER or "luna@localhost")

# если почта не настроена — код печатается в консоль сервера (только для проверки у себя)
DEV_CONSOLE_CODES = not SMTP_HOST

# необязательный список разрешённых IP или сетей через запятую, например 10.0.0.0/8,1.2.3.4
ALLOWED_IPS = [x.strip() for x in os.environ.get("LUNA_ALLOWED_IPS", "").split(",") if x.strip()]

# проверка домена почты через DNS (MX). Выключать только для проверки без интернета
MX_CHECK = os.environ.get("LUNA_MX_CHECK", "1") != "0"

MAX_JSON = 2 * 1024 * 1024           # одно сообщение/документ
MAX_BLOB = 25 * 1024 * 1024          # видео и файлы
CODE_TTL = 10 * 60                   # код из письма живёт 10 минут
SIG_WINDOW = 120                     # подпись запроса действительна 2 минуты
