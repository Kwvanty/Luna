# Luna Site

Статический фронтенд мессенджера Luna для Hostless Sites.

- `index.html` — точка входа сайта.
- `static/css/` — стили.
- `static/js/app.js` — интерфейс и логика клиента.
- `static/js/assistant.js` — локальная FAQ-помощь без внешней AI-модели.
- `static/js/config.js` — безопасный резолвер API URL; сам URL задаётся в meta-теге `luna-api-base` файла `index.html`.

Перед публикацией замените значение `content` у `<meta name="luna-api-base">` в `index.html` на точный публичный HTTPS URL вашего App `lunahost` из панели Hostless. Не добавляйте `/api` в конце.

Hostless Site:

- Deploy Branch: `main`
- Build Command: пусто
- Output Directory: `.`

Backend и статический frontend развёртываются отдельно. Разрешённый origin этого Site должен быть указан на backend в `LUNA_CORS_ORIGINS`.
