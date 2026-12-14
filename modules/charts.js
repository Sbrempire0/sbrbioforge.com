import { translate as t } from "./i18n.js";

function css(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function paintChart(canvas, series, unit) {
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  const width = Math.max(280, rect.width);
  const height = 205;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const context = canvas.getContext("2d");
  if (!context) return;
  context.scale(ratio, ratio);
  context.clearRect(0, 0, width, height);

  const labels = series.labels;
  const temps = series.temps.map(Number);
  const rain = series.rain.map(Number);
  const validTemps = temps.filter(Number.isFinite);
  if (!labels.length || !validTemps.length) {
    context.fillStyle = css("--muted");
    context.font = "12px sans-serif";
    context.textAlign = "center";
    context.fillText(t("no_forecast"), width / 2, height / 2);
    return;
  }

  const left = 32, right = 12, top = 18, bottom = 30;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const min = Math.min(...validTemps) - 2;
  const max = Math.max(...validTemps) + 2 || min + 1;
  const line = css("--green");
  const grid = css("--line");
  const muted = css("--muted");
  const cyan = css("--cyan");
  const x = (index) => left + (labels.length <= 1 ? .5 : index / (labels.length - 1)) * plotWidth;
  const y = (value) => top + (max - value) / (max - min || 1) * plotHeight;

  context.strokeStyle = grid;
  context.lineWidth = 1;
  context.setLineDash([3, 5]);
  for (let row = 0; row < 4; row += 1) {
    const gy = top + row * plotHeight / 3;
    context.beginPath();
    context.moveTo(left, gy);
    context.lineTo(width - right, gy);
    context.stroke();
  }
  context.setLineDash([]);

  const maxRain = Math.max(1, ...rain.filter(Number.isFinite));
  rain.forEach((value, index) => {
    if (!Number.isFinite(value) || value <= 0) return;
    const barHeight = Math.max(3, value / maxRain * plotHeight * .42);
    context.fillStyle = `${cyan}88`;
    context.fillRect(x(index) - 2, top + plotHeight - barHeight, 4, barHeight);
  });

  context.beginPath();
  temps.forEach((value, index) => {
    if (!Number.isFinite(value)) return;
    if (index === 0 || !Number.isFinite(temps[index - 1])) context.moveTo(x(index), y(value));
    else context.lineTo(x(index), y(value));
  });
  context.strokeStyle = line;
  context.lineWidth = 2.5;
  context.lineJoin = "round";
  context.stroke();

  const step = Math.max(1, Math.ceil(labels.length / 6));
  context.fillStyle = muted;
  context.font = "9px sans-serif";
  context.textAlign = "center";
  labels.forEach((label, index) => {
    if (index % step !== 0 && index !== labels.length - 1) return;
    context.fillText(label, x(index), height - 8);
  });
  context.textAlign = "left";
  context.fillStyle = line;
  context.font = "9px sans-serif";
  context.fillText(`${Math.round(max)}°${unit}`, 3, top + 5);
  context.fillStyle = muted;
  context.fillText(`${Math.round(min)}°${unit}`, 3, top + plotHeight);
}

export function drawForecast(canvas, weather, range, unit) {
  const hourly = weather.hourly ?? {};
  const daily = weather.daily ?? {};
  if (range === "daily") {
    const labels = daily.time ?? [];
    paintChart(canvas, {
      labels: labels.map((date) => new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { weekday: "short" })),
      temps: labels.map((_, index) => {
        const high = Number(daily.temperature_2m_max?.[index]);
        const low = Number(daily.temperature_2m_min?.[index]);
        return (high + low) / 2;
      }),
      rain: daily.precipitation_probability_max ?? []
    }, unit);
    return;
  }
  const times = hourly.time ?? [];
  const start = findCurrentIndex(times, weather.timezone);
  const indexes = Array.from({ length: Math.min(24, times.length - start) }, (_, index) => start + index);
  paintChart(canvas, {
    labels: indexes.map((index) => times[index]?.slice(11, 16) ?? ""),
    temps: indexes.map((index) => hourly.temperature_2m?.[index]),
    rain: indexes.map((index) => hourly.precipitation_probability?.[index])
  }, unit);
}

function findCurrentIndex(times, timezone) {
  if (!times.length) return 0;
  try {
    const now = new Date();
    const date = new Intl.DateTimeFormat("en-CA", {
      timeZone: timezone || "UTC", year: "numeric", month: "2-digit", day: "2-digit"
    }).format(now);
    const hour = Number(new Intl.DateTimeFormat("en", {
      timeZone: timezone || "UTC", hour: "2-digit", hourCycle: "h23"
    }).format(now));
    const found = times.findIndex((time) => time.startsWith(date) && Number(time.slice(11, 13)) === hour);
    return found >= 0 ? found : 0;
  } catch {
    return 0;
  }
}

export function renderDailyForecast(container, weather, unit, language) {
  const daily = weather.daily ?? {};
  const dailyUnits = weather.daily_units ?? {};
  const days = daily.time ?? [];
  const fragment = document.createDocumentFragment();
  days.forEach((date, index) => {
    const item = document.createElement("div");
    item.className = "forecast-day";
    const day = document.createElement("span");
    day.textContent = index === 0 ? t("today") : new Date(`${date}T12:00:00`).toLocaleDateString(language, { weekday: "short" });
    const symbol = document.createElement("span");
    symbol.textContent = weatherSymbol(daily.weather_code?.[index]);
    const temperature = document.createElement("strong");
    const high = daily.temperature_2m_max?.[index];
    const low = daily.temperature_2m_min?.[index];
    temperature.textContent = Number.isFinite(high) && Number.isFinite(low) ? `${Math.round(high)}° / ${Math.round(low)}°` : "—";
    const precipitationChance = daily.precipitation_probability_max?.[index];
    const snowfall = Number(daily.snowfall_sum?.[index]);
    const amount = snowfall > 0 ? daily.snowfall_sum[index] : daily.precipitation_sum?.[index];
    const amountUnit = snowfall > 0 ? dailyUnits.snowfall_sum : dailyUnits.precipitation_sum;
    const precipitation = document.createElement("span");
    precipitation.textContent = `${Math.round(precipitationChance ?? 0)}% · ${displayAmount(amount)} ${amountUnit ?? ""}`.trim();
    precipitation.title = `${t("rain_chance")}: ${Math.round(precipitationChance ?? 0)}%`;
    item.append(day, symbol, temperature, precipitation);
    fragment.append(item);
  });
  container.replaceChildren(fragment);
}

function displayAmount(value) {
  return Number.isFinite(Number(value)) ? Number(value).toLocaleString(undefined, { maximumFractionDigits: 1 }) : "—";
}

export function weatherSymbol(code) {
  if (code === 0) return "☼";
  if ([1, 2].includes(code)) return "◒";
  if (code === 3 || [45, 48].includes(code)) return "☁";
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "⌁";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "❄";
  if ([95, 96, 99].includes(code)) return "ϟ";
  return "◌";
}
