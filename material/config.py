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


# Render's ordinary filesystem is ephemeral. A Persistent Disk must be mounted
# at LUNA_DATA (normally /var/data). Never let a missing/unwritable disk prevent
# the whole web service from booting: use a clearly-marked temporary fallback.
_ON_RENDER = any(os.environ.get(name) for name in ("RENDER", "RENDER_SERVICE_ID", "RENDER_EXTERNAL_URL"))
_DEFAULT_DATA_DIR = Path("/var/data") if _ON_RENDER else BASE / "data"
_REQUESTED_DATA_DIR = Path(os.environ.get("LUNA_DATA") or _DEFAULT_DATA_DIR).expanduser()


def _is_on_separate_mount(path: Path) -> bool:
    """Return True when path is inside a non-root mounted filesystem."""
    current = path.resolve()
    for parent in (current, *current.parents):
        if parent == Path(parent.anchor):
            break
        try:
            if os.path.ismount(parent):
                return True
        except OSError:
            pass
    return False


def _prepare_data_dir() -> tuple[Path, bool]:
    try:
        requested = _REQUESTED_DATA_DIR
        requested.mkdir(parents=True, exist_ok=True)
        (requested / "blobs").mkdir(parents=True, exist_ok=True)
        if _ON_RENDER:
            persistent = _is_on_separate_mount(requested)
            if not persistent:
                print(
                    f"[LUNA STORAGE] WARNING: {requested} is writable but is not detected as a mounted Persistent Disk. "
                    "The app can run, but local files may be lost on restart/deploy. Attach a Render disk at this path "
                    "or migrate storage to a managed database and persistent file storage.",
                    flush=True,
                )
            return requested, persistent
        return requested, True
    except OSError as exc:
        if not _ON_RENDER:
            raise
        fallback = Path("/tmp/luna-data")
        try:
            fallback.mkdir(parents=True, exist_ok=True)
            (fallback / "blobs").mkdir(parents=True, exist_ok=True)
        except OSError as fallback_exc:
            raise RuntimeError(
                f"Luna cannot create its data directory ({exc}) or temporary fallback ({fallback_exc}). "
                "Check LUNA_DATA and the Render disk mount permissions."
            ) from fallback_exc
        print(
            f"[LUNA STORAGE] ERROR: cannot access configured data directory {_REQUESTED_DATA_DIR}: {exc}",
            flush=True,
        )
        print(
            f"[LUNA STORAGE] WARNING: using temporary fallback {fallback}. DATABASE AND UPLOADS MAY BE LOST "
            "WHEN THE INSTANCE RESTARTS. Attach a Persistent Disk at /var/data and set LUNA_DATA=/var/data.",
            flush=True,
        )
        return fallback, False


DATA_DIR, DATA_PERSISTENT = _prepare_data_dir()
DB_PATH = DATA_DIR / "luna.sqlite3"
if _ON_RENDER:
    print(f"[LUNA STORAGE] Data directory: {DATA_DIR}", flush=True)
    print(f"[LUNA STORAGE] SQLite database: {DB_PATH}", flush=True)
    print(f"[LUNA STORAGE] Persistent disk detected: {'yes' if DATA_PERSISTENT else 'no'}", flush=True)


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
ADMIN_TELEGRAM_USERNAME = setting("ADMIN_TELEGRAM_USERNAME").lstrip("@").casefold()  # legacy; no longer used for login
ADMIN_SETUP_CODE = setting("ADMIN_SETUP_CODE")
BOT_LINK_URL = "https://t.me/Luna_2Code_bot"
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
