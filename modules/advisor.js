import { translate as t } from "./i18n.js";

function card(title, message, icon) {
  const article = document.createElement("article");
  article.className = "advisor-card panel";
  const symbol = document.createElement("span");
  symbol.setAttribute("aria-hidden", "true");
  symbol.textContent = icon;
  const content = document.createElement("div");
  const heading = document.createElement("h3");
  heading.textContent = title;
  const body = document.createElement("p");
  body.textContent = message;
  content.append(heading, body);
  article.append(symbol, content);
  return article;
}

export function renderAdvice(container, { weather, air, unit }) {
  const currentAir = air?.current ?? {};
  const current = weather.current ?? {};
  const aqi = Number(currentAir.us_aqi);
  const rain = Number(current.precipitation);
  const uv = Number(hourlyValue(weather, "uv_index"));
  const temp = Number(current.temperature_2m);
  const items = [];

  items.push(card(t("advisor_air"), Number.isFinite(aqi)
    ? t(`aq_${aqi <= 50 ? "good" : aqi <= 100 ? "moderate" : aqi <= 150 ? "sensitive" : aqi <= 200 ? "unhealthy" : aqi <= 300 ? "very_unhealthy" : "hazardous"}`)
    : t("air_data_unavailable"), "◎"));
  items.push(card(t("advisor_rain"), Number.isFinite(rain) && rain > 0
    ? `${t("rain")}: ${rain.toLocaleString(undefined, { maximumFractionDigits: 1 })} ${weather.current_units?.precipitation ?? (unit === "imperial" ? "in" : "mm")}. ${t("rain_advice")}`
    : t("dry_advice"), "⌁"));
  items.push(card(t("advisor_sun"), Number.isFinite(uv)
    ? t(uv < 3 ? "uv_low" : uv < 6 ? "uv_moderate" : uv < 8 ? "uv_high" : uv < 11 ? "uv_very_high" : "uv_extreme")
    : t("uv_moderate"), "☼"));
  items.push(card(t("advisor_comfort"), Number.isFinite(temp) && temp >= (unit === "imperial" ? 80 : 27)
    ? t("hydration_hot")
    : t("hydration_normal"), "◒"));

  container.replaceChildren(...items);
}

function hourlyValue(weather, key) {
  const values = weather.hourly?.[key];
  if (!Array.isArray(values) || values.length === 0) return null;
  const now = new Date();
  const times = weather.hourly.time ?? [];
  const localHour = Number(new Intl.DateTimeFormat("en", {
    timeZone: weather.timezone || "UTC", hour: "2-digit", hourCycle: "h23"
  }).format(now));
  const currentDate = new Intl.DateTimeFormat("en-CA", {
    timeZone: weather.timezone || "UTC", year: "numeric", month: "2-digit", day: "2-digit"
  }).format(now);
  let index = times.findIndex((time) => time.startsWith(currentDate) && Number(time.slice(11, 13)) === localHour);
  if (index < 0) index = 0;
  return values[index];
}
