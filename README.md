# 🌙 Luna — Flask messenger + Telegram bot

The Flask version uses Telegram as its only account-verification channel. Email/SMTP verification has been removed. The website includes a simple built-in FAQ helper, and the Telegram bot provides commands and account-verification messages. No AI model or external AI API is used.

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
   - `BOT_USERNAME` — bot username without `@`.
   - `PUBLIC_URL` — public HTTPS address of the deployed Luna service.
   - `ADMIN_TELEGRAM_ID` — numeric Telegram ID of the owner who is allowed to register as `@backmounta`.
3. Replace `WEBHOOK_SECRET` with a long random private value. Use only letters, digits, `_` and `-`; keep it private.
4. Start the bot in Telegram with `/start`. The bot replies with your numeric Telegram ID and explains how to use `/id` and `/help`.
5. When `BOT_TOKEN`, `PUBLIC_URL`, and `WEBHOOK_SECRET` are configured, the Flask app registers its webhook with Telegram at startup.

The user must start the bot before the app can send them a verification message. This is a Telegram platform requirement: bots cannot initiate a private chat with a user who has not started them.

### Registration and login

- Registration: open the bot, send `/id`, enter the returned numeric ID on the registration screen, and request a code. The code is sent to that Telegram chat.
- Login: enter the same Telegram ID. The code is sent to that Telegram account, then enter the code and password. Login uses the stable Telegram ID, so changing your public @username does not break sign-in.
- Codes expire after `CODE_TTL_SECONDS` (default 600 seconds) and are limited to five verification attempts.
- Email addresses and SMTP credentials are not used. The legacy SQLite `accounts.email` column is retained internally for compatibility with existing database structure; new accounts receive an internal placeholder address and no email is sent or displayed.

### Important: existing accounts

Databases from the email-authentication version are migrated by adding a nullable `telegram_id` column. Existing accounts are **not automatically assigned a Telegram account**. An older account with no Telegram ID cannot use the new Telegram-only login flow until its owner is linked through a separate migration procedure. Do not switch an existing production database to Telegram-only authentication before planning this migration and taking a backup.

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

## Data persistence

The `data/` directory contains the SQLite database, server secret, and uploaded blobs. On Render, attach a Persistent Disk and set `LUNA_DATA` to its mount path (for example `/var/data`). Without persistent storage, SQLite accounts and uploaded files can be lost when the service is replaced or restarted.

## Security notes

- Every authenticated API request is signed by the user's ECDSA P-256 key.
- Passwords are not sent in plaintext. The browser derives authentication material and encrypts the local key vault.
- Telegram verification codes are one-time, short-lived, hashed in SQLite, and rate-limited.
- The Telegram bot does not read Luna conversations or account vaults.
- The FAQ helper only matches the question text explicitly entered by the visitor. It does not read messenger chats, profiles, or account data, and it does not contact an AI provider.
- Keep `.env`, `bot_settings.txt`, `data/`, and backups private.
