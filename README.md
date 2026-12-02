# 🌙 Luna — Flask messenger + Telegram bot

The Flask version uses a normal account/password flow. Users register and sign in with a Luna nickname, email address, or phone number plus their password. Telegram is optional and is used only for password recovery after it has been linked from account settings. Email and phone are optional login aliases; this build does not send email/SMS verification messages. The website includes a built-in FAQ helper; no AI model or external AI API is used.

**Private settings note:** this source package intentionally does not include `bot_settings.txt`, so an existing BotFather token cannot be overwritten accidentally. Keep your current private `bot_settings.txt`; use `bot_settings.example.txt` as a template. Add `ADMIN_SETUP_CODE` only if the reserved owner account `@backmounta` has not yet been created. On Render, update the Secret File separately.

## Project layout

```text
material/
├── app.py                    # Flask API, Telegram webhook, website
├── assistant.py              # Local keyword-based FAQ replies (no AI)
├── telegram_bot.py            # Telegram Bot API integration
├── config.py                 # Settings loader
├── storage.py                # SQLite database + migrations
├── security.py               # Request signatures, password hashing, limits
├── rules.py                  # Server-side access rules
├── bot_settings.txt          # Local private settings (gitignored)
├── bot_settings.example.txt  # Safe settings template
├── requirements.txt
├── templates/index.html
└── static/
    ├── css/style.css
    └── js/
        ├── app.js
        └── assistant.js
```

## Local setup

Use Python 3.10 or newer.

```bash
python -m venv venv
# Windows: venv\Scripts\activate
# macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
python app.py
```

Open `http://127.0.0.1:5000`.

## Telegram setup (password recovery only)

1. Create the bot with BotFather. This project expects `@Luna_2Code_bot` (or the exact username configured in `BOT_USERNAME`).
2. Set `BOT_TOKEN`, `BOT_USERNAME`, `PUBLIC_URL`, and `WEBHOOK_SECRET` in your private `bot_settings.txt` and Render Secret File.
3. Set a long random `ADMIN_SETUP_CODE`. It is required only if the reserved owner nickname `@backmounta` is being registered for the first time. Enter that one-time code in the owner registration form; do not share it.
4. Keep the actual settings file out of GitHub. The example file contains placeholders only.
5. Deploy/restart the web service. At startup Flask registers the Telegram webhook.

Telegram is not required for normal registration or login. After signing in, open **Settings → Security → Account and sign-in methods**, enter your Telegram username, open the generated bot link, and press Start. The bot's numeric Telegram ID is stored internally and is used only to send password-recovery codes later. Users do not need to type or copy their Telegram ID.

If a user forgets their password, they enter their Luna nickname/email/phone on the recovery screen, receive a one-time code in the previously linked Telegram chat, and set a new password. Because the password also encrypts the local E2EE vault, password reset generates new encryption keys. The account/profile remains, but old encrypted messages and private data cannot be decrypted after a true password reset. The UI warns about this before reset.

Email and phone are optional login aliases. They can be added during registration or later in **Settings → Security → Account and sign-in methods**. This build does not verify ownership by email/SMS because no SMTP or SMS provider is configured; password recovery remains Telegram-only.

## Website help widget

The floating 🌙 button opens a local FAQ helper. It matches common keywords and returns prepared answers about registration, password login, Telegram recovery, chats, groups, encryption and settings. It does not use an AI model, an external service, or an API key. The Telegram bot uses prepared answers for ordinary support questions.

The helper is informational only. It must never be used to authenticate an account and must never ask for passwords, Telegram verification codes, bot tokens, or secret keys.

## Render deployment

Recommended values:

**Build Command**

```bash
pip install -r requirements.txt
```

**Start Command**

```bash
waitress-serve --listen=0.0.0.0:$PORT app:app
```

Add `bot_settings.txt` in Render Dashboard → your Web Service → Environment → Secret Files. Use the complete contents of your local `bot_settings.txt` and set the filename to exactly `bot_settings.txt`. Render makes it available to the app at `/etc/secrets/bot_settings.txt`.

Do not commit the real `bot_settings.txt` to GitHub. It is excluded by `.gitignore`. Keep its BotFather token and webhook secret private. If the settings file is changed, update the Render Secret File as well and redeploy/restart the service.

`PUBLIC_URL` must exactly match the public HTTPS URL of the Render service, for example `https://your-luna-service.onrender.com` (no trailing slash). On startup the app calls Telegram's `setWebhook` method for `/telegram/webhook/<WEBHOOK_SECRET>`.

## Data persistence on Render

Luna stores its SQLite database, server signing secret, and uploaded files together in `LUNA_DATA`:

- `luna.sqlite3` — accounts, profiles, chats and other app records.
- `secret.key` — the server-side secret used by authentication and verification.
- `blobs/` — uploaded photos, videos and other files.

Render's normal service filesystem is ephemeral. To preserve this data across restarts and deploys, attach a Persistent Disk to the Web Service. If the configured directory is missing or not writable, the app now starts using `/tmp/luna-data` and prints a loud warning; that fallback is temporary and does NOT preserve data across restarts:

1. Open the Luna Web Service in the Render Dashboard and open **Disks**.
2. Add a Persistent Disk with mount path exactly `/var/data`.
3. In **Environment**, add `LUNA_DATA` with value `/var/data`.
4. Save and let Render deploy the service again.
5. In the service logs, confirm `[LUNA STORAGE] Persistent disk detected: yes` and `[LUNA STORAGE] SQLite database: /var/data/luna.sqlite3`. If the logs say `Persistent disk detected: no` or `temporary fallback`, data will not survive an instance restart/deploy.

Only files written under the disk's mount path persist. The database, `secret.key` and uploaded blobs are all written beneath `LUNA_DATA`. Do not change this path after the database has been created unless you deliberately migrate all three items together.

Render Persistent Disks are available only for supported paid services. If the service is on a plan that cannot attach a disk, this SQLite setup cannot provide durable storage on Render; use a supported persistent datastore or move to a plan that supports a disk. The app's temporary fallback is only to keep the web service from failing to boot; it is not a substitute for a persistent disk.

**Important for existing deployments:** adding a disk does not recover data that has already disappeared from an ephemeral filesystem. If the current database still exists, back it up and migrate `luna.sqlite3`, its SQLite WAL files if present, `secret.key`, and the whole `blobs/` folder before switching the app to the new mount path. Do not commit these files to GitHub.

## Remember this device

The server login screen includes **Remember this device**, enabled by default. When selected, Luna stores the decrypted device session in the browser's IndexedDB, encrypted with a non-exportable AES-GCM key held by that browser profile. This allows the same browser on the same device to restore the signed-in account after a page refresh, browser restart, or Render restart without repeating the login process.

- The saved session belongs to that browser profile and site origin. Clearing site data, using another browser/device, or changing the site's origin requires signing in again.
- The existing automatic lock setting still applies. When Luna locks, the next visit asks for the Luna password to unlock the encryption vault, but should not require a Telegram code.
- Use **Settings → Privacy / Security → Forget this device** to remove the saved session. Uncheck **Remember this device** on the next login to avoid saving it again.
- Do not enable this option on a shared or public computer. Anyone with access to the already-unlocked browser profile may be able to use the messenger.

This browser session feature is separate from server persistence: both a remembered browser session and a Render Persistent Disk are needed for seamless recovery after a service restart.

## Security notes

- Every authenticated API request is signed by the user's ECDSA P-256 key.
- Passwords are not sent in plaintext. The browser derives authentication material and encrypts the local key vault.
- Telegram verification codes are one-time, short-lived, hashed in SQLite, and rate-limited.
- The Telegram bot does not read Luna conversations or account vaults.
- The FAQ helper only matches the question text explicitly entered by the visitor. It does not read messenger chats, profiles, or account data, and it does not contact an AI provider.
- Keep `.env`, `bot_settings.txt`, `data/`, and backups private.
