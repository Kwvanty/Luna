"""Luna configuration: environment, .env and bot_settings.txt."""
import os
import secrets
from pathlib import Path

BASE = Path(__file__).resolve().parent


def _parse_kv(path: Path):
    values = {}
    try:
        lines = path.read_text(encoding="utf-8").splitlines()
    except OSError:
        return values
    for raw in lines:
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        values[key.strip()] = value.strip().strip('"').strip("'")
    return values


def _load_env():
    for key, value in _parse_kv(BASE / ".env").items():
        os.environ.setdefault(key, value)


def _load_bot_settings():
    # Render Secret Files are preferred over the local file.
    candidates = []
    custom = os.environ.get("LUNA_BOT_SETTINGS_FILE", "").strip()
    if custom:
        candidates.append(Path(custom))
    candidates.extend([Path("/etc/secrets/bot_settings.txt"), BASE / "bot_settings.txt"])
    values = {}
    for path in candidates:
        values = _parse_kv(path)
        if values:
            break
    return values


_load_env()
_BOT = _load_bot_settings()


def setting(name, default=""):
    return os.environ.get(name, _BOT.get(name, default)).strip()


# Render's filesystem is ephemeral except for an attached Persistent Disk.
# Use /var/data by default on Render so mounting a disk there is sufficient.
_DEFAULT_DATA_DIR = Path("/var/data") if os.environ.get("RENDER") else BASE / "data"
DATA_DIR = Path(os.environ.get("LUNA_DATA") or _DEFAULT_DATA_DIR)
DATA_DIR.mkdir(parents=True, exist_ok=True)
(DATA_DIR / "blobs").mkdir(parents=True, exist_ok=True)
DB_PATH = DATA_DIR / "luna.sqlite3"
if os.environ.get("RENDER"):
    print(f"[LUNA STORAGE] Data directory: {DATA_DIR}", flush=True)
    if not os.environ.get("LUNA_DATA"):
        print("[LUNA STORAGE] Expected Render Persistent Disk mount: /var/data. Attach a disk at this exact path to preserve the database, server secret, and uploaded files across restarts.", flush=True)


def _secret():
    p = DATA_DIR / "secret.key"
    if os.environ.get("LUNA_SECRET"):
        return os.environ["LUNA_SECRET"].encode()
    if not p.exists():
        p.write_text(secrets.token_hex(32), encoding="utf-8")
        try:
            os.chmod(p, 0o600)
        except OSError:
            pass
    return p.read_text(encoding="utf-8").strip().encode()


SECRET = _secret()
HOST = os.environ.get("LUNA_HOST", "127.0.0.1")
PORT = int(os.environ.get("LUNA_PORT", "5000"))
TRUST_PROXY = os.environ.get("LUNA_TRUST_PROXY", "0") == "1"

ADMIN_USERNAME = os.environ.get("LUNA_ADMIN_USERNAME", "backmounta").lower()
ADMIN_TELEGRAM_USERNAME = setting("ADMIN_TELEGRAM_USERNAME").lstrip("@").casefold()
BOT_TOKEN = setting("BOT_TOKEN") or setting("TELEGRAM_BOT_TOKEN")
BOT_USERNAME = setting("BOT_USERNAME").lstrip("@").strip()
BOT_PUBLIC_URL = setting("PUBLIC_URL").rstrip("/")
BOT_WEBHOOK_SECRET = setting("WEBHOOK_SECRET")
BOT_ENABLED = bool(BOT_TOKEN)
BOT_CODE_TTL = max(120, min(1800, int(setting("CODE_TTL_SECONDS", "600") or "600")))
BOT_LINK_TTL = max(300, min(3600, int(setting("LINK_TTL_SECONDS", "900") or "900")))

BOT_NAME = setting("BOT_NAME", "Луна") or "Луна"
BOT_WIDGET_ENABLED = setting("BOT_WIDGET_ENABLED", "1") != "0"

ALLOWED_IPS = [x.strip() for x in os.environ.get("LUNA_ALLOWED_IPS", "").split(",") if x.strip()]
MAX_JSON = 2 * 1024 * 1024
MAX_BLOB = 25 * 1024 * 1024
CODE_TTL = BOT_CODE_TTL
SIG_WINDOW = 120
