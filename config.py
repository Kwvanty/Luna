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
# at LUNA_DATA (normally /var/data). In production, fail fast when it is absent:
# quietly writing accounts to an ephemeral filesystem would create data loss.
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
    requested = _REQUESTED_DATA_DIR
    allow_ephemeral = os.environ.get("LUNA_ALLOW_EPHEMERAL_DATA", "0") == "1"
    try:
        requested.mkdir(parents=True, exist_ok=True)
        (requested / "blobs").mkdir(parents=True, exist_ok=True)
        if _ON_RENDER:
            persistent = _is_on_separate_mount(requested)
            if not persistent and not allow_ephemeral:
                raise RuntimeError(
                    f"Luna storage path {requested} is not a mounted Render Persistent Disk. "
                    "Attach a disk at this path (recommended: /var/data) and set LUNA_DATA=/var/data. "
                    "For a temporary test only, set LUNA_ALLOW_EPHEMERAL_DATA=1; accounts and uploads "
                    "may be lost when the instance restarts."
                )
            if not persistent:
                print(
                    f"[LUNA STORAGE] WARNING: explicitly using ephemeral storage at {requested}; "
                    "accounts and uploads can be lost on restart.", flush=True
                )
            return requested, persistent
        return requested, True
    except OSError as exc:
        if not _ON_RENDER or not allow_ephemeral:
            raise RuntimeError(
                f"Luna cannot access its data directory {requested}: {exc}. "
                "Check the Persistent Disk mount path and permissions."
            ) from exc
        fallback = Path("/tmp/luna-data")
        try:
            fallback.mkdir(parents=True, exist_ok=True)
            (fallback / "blobs").mkdir(parents=True, exist_ok=True)
        except OSError as fallback_exc:
            raise RuntimeError(
                f"Luna cannot create its data directory ({exc}) or temporary fallback ({fallback_exc})."
            ) from fallback_exc
        print(
            f"[LUNA STORAGE] WARNING: explicitly using temporary fallback {fallback}; "
            "DATABASE AND UPLOADS MAY BE LOST WHEN THE INSTANCE RESTARTS.", flush=True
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

ADMIN_UID = os.environ.get("LUNA_ADMIN_UID", "").strip()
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
