# 🌙 Luna — Flask messenger + Telegram bot

The Flask version uses Telegram as its only account-verification channel. Email/SMTP verification has been removed. The website includes a simple built-in FAQ helper, and the Telegram bot provides commands and account-verification messages. No AI model or external AI API is used.

**Private settings note:** this source package intentionally does not include `bot_settings.txt`, so an existing BotFather token cannot be overwritten accidentally. Keep your current private `bot_settings.txt`; use `bot_settings.example.txt` as a template and add the new `ADMIN_TELEGRAM_USERNAME` and `LINK_TTL_SECONDS` keys. On Render, update the Secret File separately.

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

## Telegram setup

1. Create the bot with Telegram's BotFather.
2. Open `bot_settings.txt` and fill in:
   - `BOT_TOKEN` — token returned by BotFather.
   - `BOT_USERNAME` — the bot username without `@`.
   - `PUBLIC_URL` — public HTTPS address of the deployed Luna service.
   - `ADMIN_TELEGRAM_USERNAME` — the Telegram username of the person allowed to register the reserved Luna name `@backmounta` (without `@`).
3. Replace `WEBHOOK_SECRET` with a long random private value. Use only letters, digits, `_` and `-`; keep it private.
4. Add `bot_settings.txt` to Render as a Secret File with exactly that filename.
5. Restart or redeploy the Web Service. At startup, Flask registers the webhook with Telegram.

The user does not need to find or copy a numeric Telegram ID. Telegram linking works through a one-time deep link:

1. On the Luna login/registration screen, enter the Telegram username (the `@` is optional).
2. Luna creates a random, short-lived one-time link and opens the corresponding private bot chat.
3. The user presses **Start**. Telegram sends the bot the real sender ID and username. The server checks that the Telegram username matches the one entered on the website.
4. If the check succeeds, Luna binds the actual numeric Telegram ID internally and sends the verification code to that private chat.
5. Return to the site, press **Check confirmation**, and enter the code.

The numeric Telegram ID is still stored internally because usernames can be changed and are not a stable account identifier. Future sign-ins require the current Telegram username for the linking step; the confirmed numeric ID is then used to find the existing Luna account. If the user changes their Telegram username, they can enter the new one — the stored ID remains the same. A Telegram account must have a username set to use this username-based flow.

The link is valid for `LINK_TTL_SECONDS` (default 900 seconds). Verification codes expire after `CODE_TTL_SECONDS` (default 600 seconds) and allow up to five attempts. The bot must be started through the generated deep link before it can send the code.

### Existing accounts and deployment migration

- Accounts already linked by numeric Telegram ID keep working: the owner enters the current Telegram username, confirms the deep link, and the server resolves the same stored ID.
- Older email-only accounts with no `telegram_id` are not automatically linked. They need a separate, owner-approved migration before switching them to Telegram-only sign-in.
- When changing local `bot_settings.txt`, update the Render Secret File too. Changing only the file in the GitHub repository will not update Render's secret copy.

## Website help widget

The floating 🌙 button opens a local FAQ helper. It matches common keywords and returns prepared answers about registration, Telegram login, chats, groups, encryption and settings. It does not use an AI model, an external service, or an API key. The Telegram bot uses the same prepared answers for ordinary support questions.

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

Render's normal service filesystem is ephemeral. To preserve this data across restarts and deploys, attach a Persistent Disk to the Web Service:

1. Open the Luna Web Service in the Render Dashboard and open **Disks**.
2. Add a Persistent Disk with mount path exactly `/var/data`.
3. In **Environment**, add `LUNA_DATA` with value `/var/data`.
4. Save and let Render deploy the service again.
5. In the service logs, confirm the lines `[LUNA STORAGE] Data directory: /var/data` and `[LUNA STORAGE] SQLite database: /var/data/luna.sqlite3`.

Only files written under the disk's mount path persist. The database, `secret.key` and uploaded blobs are all written beneath `LUNA_DATA`. Do not change this path after the database has been created unless you deliberately migrate all three items together.

Render Persistent Disks are available only for supported paid services. If the service is on a plan that cannot attach a disk, this SQLite setup cannot provide durable storage on Render; use a supported persistent datastore or move to a plan that supports a disk.

**Important for existing deployments:** adding a disk does not recover data that has already disappeared from an ephemeral filesystem. If the current database still exists, back it up and migrate `luna.sqlite3`, its SQLite WAL files if present, `secret.key`, and the whole `blobs/` folder before switching the app to the new mount path. Do not commit these files to GitHub.

## Remember this device

The Telegram login screen includes **Remember this device**, enabled by default. When selected, Luna stores the decrypted device session in the browser's IndexedDB, encrypted with a non-exportable AES-GCM key held by that browser profile. This allows the same browser on the same device to restore the signed-in account after a page refresh, browser restart, or Render restart without repeating Telegram verification.

- The saved session belongs to that browser profile and site origin. Clearing site data, using another browser/device, or changing the site's origin requires signing in again.
- The existing automatic lock setting still applies. When Luna locks, the next visit asks for the Luna password to unlock the encryption vault, but should not require Telegram verification again.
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
