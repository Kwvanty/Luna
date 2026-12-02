/* Runtime endpoint configuration for the separate LunaHost App. */
const endpointMeta = document.querySelector('meta[name="luna-api-base"]');
window.LUNA_API_BASE = endpointMeta ? String(endpointMeta.content || "").trim().replace(/\/+$/, "") : "";
window.lunaApiUrl = function (path) {
  const base = String(window.LUNA_API_BASE || "").trim().replace(/\/+$/, "");
  if (!base || base.includes("REPLACE-WITH")) {
    throw new Error("Сначала укажите публичный HTTPS URL приложения lunahost в meta luna-api-base файла index.html.");
  }
  if (!/^https:\/\//i.test(base)) {
    throw new Error("Адрес LunaHost должен начинаться с https://");
  }
  const route = String(path || "").startsWith("/") ? String(path) : "/" + String(path || "");
  return base + route;
};
