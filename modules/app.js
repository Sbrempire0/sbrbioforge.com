import { getConditions, searchPlaces } from "./api.js";
import { drawForecast, renderDailyForecast, weatherSymbol } from "./charts.js";
import { getLanguage, setLanguage, translate as t } from "./i18n.js";
import {
  addFavorite, addLog, exportData, getCachedConditions, getData, importData,
  removeFavorite, removeLog, saveCachedConditions, saveLastPlace, savePreferences
} from "./storage.js";
import { renderAdvice } from "./advisor.js";
import { getModule } from "./registry.js";
import "./tools.js";

const $ = (selector) => document.querySelector(selector);
const data = getData();
const globalHubs = {
  delhi: { id: "hub:new-delhi", name: "New Delhi", admin: "Delhi", country: "India", latitude: 28.6139, longitude: 77.209, timezone: "Asia/Kolkata" },
  london: { id: "hub:london", name: "London", admin: "England", country: "United Kingdom", latitude: 51.5072, longitude: -0.1276, timezone: "Europe/London" },
  "new-york": { id: "hub:new-york", name: "New York", admin: "New York", country: "United States", latitude: 40.7128, longitude: -74.006, timezone: "America/New_York" },
  tokyo: { id: "hub:tokyo", name: "Tokyo", admin: "Tokyo", country: "Japan", latitude: 35.6762, longitude: 139.6503, timezone: "Asia/Tokyo" },
  dubai: { id: "hub:dubai", name: "Dubai", admin: "Dubai", country: "United Arab Emirates", latitude: 25.2048, longitude: 55.2708, timezone: "Asia/Dubai" }
};
const state = {
  place: null,
  conditions: null,
  conditionsFetchedAt: null,
  loadedUnit: null,
  chartRange: "hourly",
  loadRequest: 0,
  searchMatches: [],
  searchController: null,
  searchTimer: null
};

function setStatus(message, kind = "info") {
  const notice = $("#status-message");
  notice.hidden = !message;
  notice.dataset.kind = kind;
  const label = notice.querySelector("span:last-child");
  label.textContent = message;
}

function openModule(id) {
  const module = getModule(id);
  if (!module) {
    setStatus(`The "${id}" module is not registered.`, "error");
    return;
  }
  const dialog = $("#module-dialog");
  const content = $("#module-dialog-content");
  $("#module-dialog-title").textContent = module.title;
  content.replaceChildren();
  try {
    module.render(content, {
      place: state.place,
      conditions: state.conditions,
      unit: data.preferences.unit,
      favoriteCount: data.favorites.length,
      getLogs: () => data.logs,
      onLogToday: recordToday
    });
    dialog.showModal();
  } catch (error) {
    console.error(`Could not open the ${id} module.`, error);
    setStatus("This module could not be opened.", "error");
  }
}

function displayNumber(value, digits = 0) {
  const number = value === null || value === undefined ? NaN : Number(value);
  return Number.isFinite(number) ? number.toLocaleString(undefined, { maximumFractionDigits: digits }) : "—";
}

function currentHourIndex(weather) {
  const times = weather.hourly?.time ?? [];
  if (!times.length) return 0;
  try {
    const now = new Date();
    const timezone = weather.timezone || "UTC";
    const date = new Intl.DateTimeFormat("en-CA", { timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
    const hour = Number(new Intl.DateTimeFormat("en", { timeZone: timezone, hour: "2-digit", hourCycle: "h23" }).format(now));
    const exact = times.findIndex((time) => time.startsWith(date) && Number(time.slice(11, 13)) === hour);
    return exact >= 0 ? exact : 0;
  } catch {
    return 0;
  }
}

function weatherLabel(code) {
  const key = new Map([
    [0, "sunny"], [1, "mainly_clear"], [2, "partly_cloudy"], [3, "overcast"],
    [45, "fog"], [48, "fog"], [51, "drizzle"], [53, "drizzle"], [55, "drizzle"],
    [56, "freezing_drizzle"], [57, "freezing_drizzle"], [61, "rain"], [63, "rain"],
    [65, "rain"], [66, "freezing_rain"], [67, "freezing_rain"], [71, "snow_fall"],
    [73, "snow_fall"], [75, "snow_fall"], [77, "snow_fall"], [80, "showers"],
    [81, "showers"], [82, "showers"], [85, "snow_showers"], [86, "snow_showers"],
    [95, "thunderstorm"], [96, "thunderstorm"], [99, "thunderstorm"]
  ]).get(Number(code));
  return key ? t(key) : t("weather");
}

function localTimeLabel(timezone) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      timeZone: timezone || "UTC", hour: "numeric", minute: "2-digit"
    }).format(new Date());
  } catch {
    return new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  }
}

function updatedAtLabel(timestamp) {
  const time = new Date(timestamp).toLocaleTimeString(getLanguage(), {
    hour: "numeric", minute: "2-digit"
  });
  return `${t("updated_at")}: ${time}`;
}

function placeDescription(place) {
  return [place.admin, place.country].filter(Boolean).join(" · ") ||
    `${Number(place.latitude).toFixed(2)}, ${Number(place.longitude).toFixed(2)}`;
}

function getAqiCategory(value) {
  if (value <= 50) return ["healthy", "aq_good", "#47c989"];
  if (value <= 100) return ["moderate", "aq_moderate", "#d4c95c"];
  if (value <= 150) return ["sensitive", "aq_sensitive", "#efaa5a"];
  if (value <= 200) return ["unhealthy", "aq_unhealthy", "#e77970"];
  if (value <= 300) return ["very_unhealthy", "aq_very_unhealthy", "#bf8bd1"];
  return ["hazardous", "aq_hazardous", "#aa5262"];
}

function updateAQI(air) {
  const current = air?.current ?? {};
  const aqi = current.us_aqi;
  const numericAqi = aqi === null || aqi === undefined ? NaN : Number(aqi);
  $("#us-aqi").textContent = displayNumber(aqi);
  $("#eu-aqi").textContent = displayNumber(current.european_aqi);
  $("#pm25").textContent = displayNumber(current.pm2_5, 1);
  $("#pm10").textContent = displayNumber(current.pm10, 1);
  $("#ozone").textContent = displayNumber(current.ozone, 1);
  const ring = $("#aqi-ring");
  if (Number.isFinite(numericAqi)) {
    const [label, guidance, color] = getAqiCategory(numericAqi);
    $("#aqi-label").textContent = t(label);
    $("#aqi-guidance").textContent = t(guidance);
    ring.style.background = `conic-gradient(${color} ${Math.min(numericAqi, 500) / 500 * 360}deg, var(--line) 0deg)`;
    $("#aqi-label").style.background = color;
    $("#aqi-label").style.color = numericAqi > 300 ? "#fff" : "#171a22";
  } else {
    $("#aqi-label").textContent = t("unknown");
    $("#aqi-guidance").textContent = t("no_forecast");
    $("#aqi-label").style.removeProperty("background");
    ring.style.background = "conic-gradient(var(--line) 0deg, var(--line) 360deg)";
    $("#aqi-label").style.removeProperty("color");
  }
}

function renderConditions() {
  if (!state.place || !state.conditions) return;
  const { weather, air } = state.conditions;
  const current = weather.current ?? {};
  const hourly = weather.hourly ?? {};
  const index = currentHourIndex(weather);
  const units = weather.current_units ?? {};
  const unitSymbol = units.temperature_2m?.includes("F") ? "F" : "C";
  const temperature = current.temperature_2m;
  const feels = current.apparent_temperature;
  const wind = current.wind_speed_10m;
  const humidity = current.relative_humidity_2m;
  const weatherCode = current.weather_code;
  const dewPoint = hourly.dew_point_2m?.[index];
  const uv = hourly.uv_index?.[index];
  const soil = hourly.soil_moisture_0_to_7cm?.[index];
  const rainChance = hourly.precipitation_probability?.[index];
  const precipitation = current.precipitation;
  const precipitationUnit = units.precipitation ?? (data.preferences.unit === "imperial" ? "in" : "mm");

  $("#weather-content").hidden = false;
  $("#place-name").textContent = state.place.name;
  $("#place-meta").textContent = placeDescription(state.place);
  $("#temperature").textContent = displayNumber(temperature);
  $("#temperature-unit").textContent = `°${unitSymbol}`;
  $("#weather-symbol").textContent = weatherSymbol(weatherCode);
  $("#weather-description").textContent = weatherLabel(weatherCode);
  $("#feels-like").textContent = `${t("feels_like")} ${displayNumber(feels)}°${unitSymbol}`;
  $("#wind-value").textContent = `${displayNumber(wind, 1)} ${units.wind_speed_10m ?? (data.preferences.unit === "imperial" ? "mph" : "km/h")}`;
  $("#humidity-value").textContent = `${displayNumber(humidity)}%`;
  $("#local-time").textContent = localTimeLabel(weather.timezone);
  $("#pressure-value").textContent = `${displayNumber(current.pressure_msl)} ${units.pressure_msl ?? "hPa"}`;
  $("#rain-chance").textContent = `${displayNumber(rainChance)}%`;
  $("#precipitation").textContent = `${displayNumber(precipitation, 1)} ${precipitationUnit} ${t(current.snowfall > 0 ? "snow" : "rain").toLowerCase()}`;
  $("#dew-point").textContent = `${displayNumber(dewPoint, 1)}°${unitSymbol}`;
  $("#uv-index").textContent = displayNumber(uv, 1);
  $("#soil-moisture").textContent = soil !== null && soil !== undefined && Number.isFinite(Number(soil)) ? `${Math.round(Number(soil) * 100)}%` : "—";
  const uvNumber = uv === null || uv === undefined ? NaN : Number(uv);
  const uvKey = uvNumber < 3 ? "uv_low" : uvNumber < 6 ? "uv_moderate" : uvNumber < 8 ? "uv_high" : uvNumber < 11 ? "uv_very_high" : "uv_extreme";
  $("#uv-guidance").textContent = Number.isFinite(uvNumber) ? t(uvKey) : "—";
  $("#hydration-guidance").textContent = t(Number(temperature) >= (unitSymbol === "F" ? 80 : 27) ? "hydration_hot" : "hydration_normal");
  $("#updated-at").textContent = updatedAtLabel(state.conditionsFetchedAt);
  const currentAqi = air?.current?.us_aqi;
  $("#quick-aqi").textContent = currentAqi !== null && currentAqi !== undefined && Number.isFinite(Number(currentAqi)) ? `US AQI ${displayNumber(currentAqi)}` : t("unknown");
  $("#quick-rain").textContent = `${displayNumber(rainChance)}% ${t("rain").toLowerCase()}`;
  $("#quick-uv").textContent = `UV ${displayNumber(uv, 1)}`;
  $("#quick-wind").textContent = `${displayNumber(wind, 0)} ${units.wind_speed_10m ?? (data.preferences.unit === "imperial" ? "mph" : "km/h")}`;

  updateAQI(air);
  renderAdvice($("#advisor-content"), { weather, air, unit: data.preferences.unit });
  drawForecast($("#forecast-chart"), weather, state.chartRange, unitSymbol);
  renderDailyForecast($("#forecast-list"), weather, unitSymbol, getLanguage());
  $("#save-place").setAttribute("aria-label", `${t("saved")}: ${state.place.name}`);
  selectGlobalHub(state.place);
}

function selectGlobalHub(place) {
  document.querySelectorAll(".hub-button").forEach((button) => {
    const hub = globalHubs[button.dataset.city];
    const selected = Math.abs(hub.latitude - place.latitude) < 0.02 &&
      Math.abs(hub.longitude - place.longitude) < 0.02;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

function resetLiveCards() {
  state.conditionsFetchedAt = null;
  [
    "#temperature", "#weather-description", "#feels-like", "#wind-value", "#humidity-value",
    "#local-time", "#pressure-value", "#rain-chance", "#precipitation", "#dew-point",
    "#uv-index", "#uv-guidance", "#soil-moisture", "#quick-aqi", "#quick-rain", "#quick-uv",
    "#quick-wind", "#us-aqi", "#eu-aqi", "#pm25", "#pm10", "#ozone", "#hydration-guidance", "#updated-at"
  ].forEach((selector) => { $(selector).textContent = "—"; });
  $("#weather-symbol").textContent = "◌";
  $("#aqi-label").textContent = "—";
  $("#aqi-label").style.removeProperty("background");
  $("#aqi-label").style.removeProperty("color");
  $("#aqi-guidance").textContent = "";
  $("#aqi-ring").style.background = "conic-gradient(var(--line) 0deg, var(--line) 360deg)";
  $("#forecast-list").replaceChildren();
  const context = $("#forecast-chart").getContext("2d");
  if (context) context.clearRect(0, 0, $("#forecast-chart").width, $("#forecast-chart").height);
}

async function loadPlace(place, { retry = false } = {}) {
  const requestId = ++state.loadRequest;
  const samePlace = state.place &&
    Math.abs(state.place.latitude - place.latitude) < 0.0001 &&
    Math.abs(state.place.longitude - place.longitude) < 0.0001;
  const keepExisting = samePlace && state.conditions && state.loadedUnit === data.preferences.unit;
  state.place = place;
  selectGlobalHub(place);
  if (!keepExisting) {
    state.conditions = null;
    resetLiveCards();
    $("#place-name").textContent = place.name;
    $("#place-meta").textContent = placeDescription(place);
  }
  $("#weather-content").hidden = false;
  setStatus(t("loading_weather"));
  const saveOkay = saveLastPlace(place);
  if (navigator.onLine === false && !retry) {
    const cached = getCachedConditions(place, data.preferences.unit);
    if (cached) {
      state.conditions = cached.conditions;
      state.conditionsFetchedAt = cached.fetchedAt;
      state.loadedUnit = data.preferences.unit;
      setStatus(t("showing_saved"));
      renderConditions();
    } else {
      setStatus(t("weather_error"), "error");
    }
    return;
  }
  try {
    const conditions = await getConditions(place, data.preferences.unit);
    if (requestId !== state.loadRequest) return;
    state.conditions = conditions;
    state.conditionsFetchedAt = new Date().toISOString();
    state.loadedUnit = data.preferences.unit;
    saveCachedConditions(place, data.preferences.unit, conditions, state.conditionsFetchedAt);
    const message = !saveOkay ? t("storage_error") : conditions.airUnavailable ? t("air_service_unavailable") : "";
    setStatus(message, message ? "error" : "info");
    if (conditions.airUnavailable) console.warn("Air-quality data is unavailable for this request.");
    renderConditions();
  } catch (error) {
    if (error.name === "AbortError") return;
    if (requestId !== state.loadRequest) return;
    console.error("Could not load live conditions.", error);
    setStatus(t("weather_error"), "error");
  }
}

function updateOfflineBanner() {
  $("#offline-banner").hidden = navigator.onLine !== false;
}

function renderSuggestions(places) {
  const list = $("#search-results");
  state.searchMatches = places;
  list.replaceChildren();
  if (!places.length) {
    list.hidden = true;
    $("#city-search").setAttribute("aria-expanded", "false");
    return;
  }
  const fragment = document.createDocumentFragment();
  places.forEach((place, index) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "suggestion-option";
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", "false");
    option.dataset.index = String(index);
    const name = document.createElement("strong");
    name.textContent = place.name;
    const meta = document.createElement("small");
    meta.textContent = [place.admin, place.country].filter(Boolean).join(", ");
    option.append(name, meta);
    fragment.append(option);
  });
  list.append(fragment);
  list.hidden = false;
  $("#city-search").setAttribute("aria-expanded", "true");
}

async function findPlaces(query) {
  state.searchController?.abort();
  state.searchController = new AbortController();
  setStatus(t("searching"));
  try {
    const places = await searchPlaces(query, getLanguage(), state.searchController.signal);
    renderSuggestions(places);
    setStatus(places.length ? "" : t("no_results"));
  } catch (error) {
    if (error.name === "AbortError") return;
    console.error("Place search failed.", error);
    renderSuggestions([]);
    setStatus(t("search_error"), "error");
  }
}

function selectPlace(place) {
  $("#city-search").value = "";
  $("#clear-search").hidden = true;
  renderSuggestions([]);
  loadPlace(place);
}

function renderFavorites() {
  const list = $("#favorites-list");
  $("#favorite-count").textContent = String(data.favorites.length);
  if (!data.favorites.length) {
    list.innerHTML = `<p class="list-empty">${escapeHtml(t("no_favorites"))}</p>`;
    return;
  }
  const fragment = document.createDocumentFragment();
  data.favorites.forEach((place, index) => {
    const item = document.createElement("article");
    item.className = "saved-item";
    const open = document.createElement("button");
    open.type = "button";
    open.className = "saved-item-main";
    const name = document.createElement("strong");
    name.textContent = place.name;
    const meta = document.createElement("small");
    meta.textContent = placeDescription(place);
    open.append(name, meta);
    open.addEventListener("click", () => {
      showView("home");
      selectPlace(place);
    });
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "saved-item-action";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `${t("remove")} ${place.name}`);
    remove.addEventListener("click", () => {
      if (removeFavorite(index)) {
        renderFavorites();
        setStatus(t("favorite_removed"));
      } else setStatus(t("storage_error"), "error");
    });
    item.append(open, remove);
    fragment.append(item);
  });
  list.replaceChildren(fragment);
}

function renderLogs() {
  const list = $("#logs-list");
  if (!data.logs.length) {
    list.innerHTML = `<p class="list-empty">${escapeHtml(t("no_logs"))}</p>`;
    return;
  }
  const fragment = document.createDocumentFragment();
  data.logs.forEach((log, index) => {
    const item = document.createElement("article");
    item.className = "saved-item";
    const description = document.createElement("div");
    description.className = "saved-item-main";
    const name = document.createElement("strong");
    name.textContent = log.placeName || t("place");
    const details = document.createElement("small");
    const date = log.date ? new Date(`${log.date}T12:00:00`).toLocaleDateString(getLanguage(), { dateStyle: "medium" }) : "";
    details.textContent = [date, log.temperature, log.aqi === null ? "" : `AQI ${log.aqi}`].filter(Boolean).join(" · ");
    description.append(name, details);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "saved-item-action";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `${t("remove")} ${log.placeName || t("place")}`);
    remove.addEventListener("click", () => {
      if (removeLog(index)) renderLogs();
      else setStatus(t("storage_error"), "error");
    });
    item.append(description, remove);
    fragment.append(item);
  });
  list.replaceChildren(fragment);
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function showView(name) {
  document.querySelectorAll(".view").forEach((view) => {
    const active = view.id === `view-${name}`;
    view.classList.toggle("active", active);
    view.hidden = !active;
  });
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    const active = tab.dataset.view === name;
    tab.classList.toggle("active", active);
    if (active) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  });
  if (name === "vault") {
    renderFavorites();
    renderLogs();
  }
  if (name === "home" && state.conditions) renderConditions();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function applyTheme(theme) {
  const selectedTheme = theme === "golden-silver" ? "golden-silver" : "golden-black";
  document.documentElement.dataset.theme = selectedTheme;
  document.querySelector('meta[name="theme-color"]').content = selectedTheme === "golden-silver" ? "#F4F6F9" : "#090A0F";
  $("#theme-select").value = theme;
}

function refreshText() {
  setLanguage(data.preferences.language);
  $("#language-select").value = data.preferences.language;
  $("#unit-select").value = data.preferences.unit;
  applyTheme(data.preferences.theme);
  if (state.conditions) renderConditions();
  renderFavorites();
  renderLogs();
}

async function useCurrentLocation() {
  if (!navigator.geolocation) {
    setStatus(t("location_error"), "error");
    return;
  }
  setStatus(t("location_loading"));
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => loadPlace({
      id: `gps:${coords.latitude.toFixed(4)}:${coords.longitude.toFixed(4)}`,
      name: t("my_location"),
      admin: "",
      country: "",
      latitude: coords.latitude,
      longitude: coords.longitude,
      timezone: "auto"
    }),
    (error) => {
      console.warn("Location request was not granted or failed.", error);
      setStatus(t("location_error"), "error");
    },
    { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 }
  );
}

async function shareApp() {
  const shareData = { title: "SBR BioForge", text: "Live air, water and weather insights for the places you care about.", url: "https://sbrbioforge.com" };
  try {
    if (navigator.share) await navigator.share(shareData);
    else if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(shareData.url);
    else throw new Error("Sharing and clipboard APIs are unavailable.");
    setStatus(t("shared"));
  } catch (error) {
    if (error.name === "AbortError") return;
    console.warn("Native sharing is unavailable.", error);
    setStatus(t("share_error"), "error");
  }
}

function exportBackup() {
  try {
    const blob = new Blob([exportData()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `sbr-bioforge-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Backup export failed.", error);
    setStatus(t("export_error"), "error");
  }
}

function recordToday() {
  if (!state.conditions || !state.place) {
    setStatus(t("choose_place"), "error");
    return;
  }
  const weather = state.conditions.weather;
  const aqi = state.conditions.air?.current?.us_aqi;
  const log = {
    date: new Intl.DateTimeFormat("en-CA", { timeZone: weather.timezone || "UTC" }).format(new Date()),
    placeId: state.place.id,
    placeName: state.place.name,
    temperature: `${displayNumber(weather.current?.temperature_2m)}°${weather.current_units?.temperature_2m?.includes("F") ? "F" : "C"}`,
    aqi: aqi === undefined || aqi === null ? null : displayNumber(aqi),
    savedAt: new Date().toISOString()
  };
  const result = addLog(log);
  if (!result.persisted) setStatus(t("storage_error"), "error");
  else setStatus(t(result.added ? "log_saved" : "log_exists"));
  renderLogs();
}

function saveCurrentPlace() {
  if (!state.place) return;
  const result = addFavorite(state.place);
  setStatus(result.persisted ? t(result.added ? "favorite_saved" : "favorite_exists") : t("storage_error"), result.persisted ? "info" : "error");
  if (result.persisted) renderFavorites();
}

$("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const query = $("#city-search").value.trim();
  if (!query) return;
  clearTimeout(state.searchTimer);
  if (state.searchMatches.length) {
    selectPlace(state.searchMatches[0]);
    return;
  }
  clearTimeout(state.searchTimer);
  findPlaces(query).then(() => {
    if (state.searchMatches.length) selectPlace(state.searchMatches[0]);
  });
});

$("#city-search").addEventListener("keydown", (event) => {
  if (!state.searchMatches.length) return;
  const selected = Number($("#search-results").querySelector('[aria-selected="true"]')?.dataset.index ?? -1);
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    const next = event.key === "ArrowDown"
      ? (selected + 1) % state.searchMatches.length
      : (selected <= 0 ? state.searchMatches.length - 1 : selected - 1);
    $("#search-results").querySelectorAll(".suggestion-option").forEach((option, index) => {
      option.setAttribute("aria-selected", String(index === next));
    });
  } else if (event.key === "Enter" && selected >= 0) {
    event.preventDefault();
    selectPlace(state.searchMatches[selected]);
  } else if (event.key === "Escape") {
    renderSuggestions([]);
  }
});

$("#city-search").addEventListener("input", () => {
  const query = $("#city-search").value.trim();
  $("#clear-search").hidden = !query;
  state.searchMatches = [];
  state.searchController?.abort();
  clearTimeout(state.searchTimer);
  if (query.length < 3) {
    renderSuggestions([]);
    setStatus(query ? t("search_minimum") : (state.conditions ? "" : t("choose_place")));
    return;
  }
  state.searchTimer = setTimeout(() => findPlaces(query), 700);
});

$("#search-results").addEventListener("click", (event) => {
  const option = event.target.closest(".suggestion-option");
  if (option) selectPlace(state.searchMatches[Number(option.dataset.index)]);
});

$("#clear-search").addEventListener("click", () => {
  $("#city-search").value = "";
  $("#clear-search").hidden = true;
  renderSuggestions([]);
  $("#city-search").focus();
});

$("#use-location").addEventListener("click", useCurrentLocation);
document.querySelectorAll(".hub-button").forEach((button) => {
  const place = globalHubs[button.dataset.city];
  button.setAttribute("aria-pressed", String(button.classList.contains("active")));
  button.addEventListener("click", () => loadPlace(place));
});
document.querySelectorAll(".quick-metric").forEach((button) => {
  button.addEventListener("click", () => document.getElementById(button.dataset.jump)?.scrollIntoView({ behavior: "smooth", block: "start" }));
});
document.querySelectorAll("[data-open-view]").forEach((button) => button.addEventListener("click", () => showView(button.dataset.openView)));
document.querySelectorAll("[data-module-action]").forEach((button) =>
  button.addEventListener("click", () => openModule(button.dataset.moduleAction)));
$("#module-dialog-close").addEventListener("click", () => $("#module-dialog").close());
$("#module-dialog").addEventListener("click", (event) => {
  if (event.target === $("#module-dialog")) $("#module-dialog").close();
});
$("#theme-quick").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "golden-black" ? "golden-silver" : "golden-black";
  if (!savePreferences({ theme: next })) setStatus(t("storage_error"), "error");
  applyTheme(next);
});
$("#save-place").addEventListener("click", () => {
  saveCurrentPlace();
});
$("#save-to-vault").addEventListener("click", saveCurrentPlace);
$("#log-today").addEventListener("click", recordToday);
$("#export-data").addEventListener("click", exportBackup);
$("#import-trigger").addEventListener("click", () => $("#import-file").click());
$("#import-file").addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  event.target.value = "";
  if (!file) return;
  if (file.size > 1_000_000) {
    setStatus(t("import_error"), "error");
    return;
  }
  try {
    const backup = JSON.parse(await file.text());
    if (!window.confirm(t("imported_confirm"))) return;
    importData(backup);
    Object.assign(data, getData());
    refreshText();
    if (data.lastPlace) loadPlace(data.lastPlace);
    setStatus(t("import_success"));
  } catch (error) {
    console.error("Backup import failed.", error);
    setStatus(t("import_error"), "error");
  }
});
$("#share-app").addEventListener("click", shareApp);
$("#ai-api-key").value = data.preferences.aiApiKey;
$("#save-ai-key").addEventListener("click", () => {
  const aiApiKey = $("#ai-api-key").value.trim();
  if (!savePreferences({ aiApiKey })) {
    setStatus(t("storage_error"), "error");
    return;
  }
  setStatus("AI key saved on this device. The local assistant does not send it to any service.");
});

$("#theme-select").addEventListener("change", (event) => {
  if (!savePreferences({ theme: event.target.value })) setStatus(t("storage_error"), "error");
  applyTheme(event.target.value);
});
$("#language-select").addEventListener("change", (event) => {
  if (!savePreferences({ language: event.target.value })) setStatus(t("storage_error"), "error");
  refreshText();
});
$("#unit-select").addEventListener("change", async (event) => {
  if (!savePreferences({ unit: event.target.value })) setStatus(t("storage_error"), "error");
  if (state.place) await loadPlace(state.place);
});
document.querySelectorAll(".nav-tab").forEach((tab) => tab.addEventListener("click", () => showView(tab.dataset.view)));
document.querySelectorAll(".chart-tab").forEach((tab) => tab.addEventListener("click", () => {
  state.chartRange = tab.dataset.chart;
  document.querySelectorAll(".chart-tab").forEach((button) => {
    button.classList.toggle("active", button === tab);
    button.setAttribute("aria-pressed", String(button === tab));
  });
  if (state.conditions) drawForecast($("#forecast-chart"), state.conditions.weather, state.chartRange, state.conditions.weather.current_units?.temperature_2m?.includes("F") ? "F" : "C");
}));
document.querySelectorAll(".go-home").forEach((button) => button.addEventListener("click", () => showView("home")));
window.addEventListener("resize", () => {
  if (state.conditions) drawForecast($("#forecast-chart"), state.conditions.weather, state.chartRange, state.conditions.weather.current_units?.temperature_2m?.includes("F") ? "F" : "C");
});
window.addEventListener("offline", () => {
  updateOfflineBanner();
  if (state.place) loadPlace(state.place);
});
window.addEventListener("online", () => {
  updateOfflineBanner();
  if (state.place) loadPlace(state.place);
});
$("#retry-weather").addEventListener("click", () => {
  if (state.place) loadPlace(state.place, { retry: true });
});
updateOfflineBanner();
window.setInterval(() => {
  if (state.conditions) {
    $("#local-time").textContent = localTimeLabel(state.conditions.weather.timezone);
    $("#updated-at").textContent = updatedAtLabel(state.conditionsFetchedAt);
  }
}, 60_000);
window.setInterval(() => {
  if (state.place && document.visibilityState === "visible") loadPlace(state.place);
}, 15 * 60_000);

setLanguage(data.preferences.language);
$("#theme-select").value = data.preferences.theme;
$("#unit-select").value = data.preferences.unit;
$("#language-select").value = data.preferences.language;
$("#city-search").placeholder = t("search_placeholder");
$("#clear-search").setAttribute("aria-label", t("clear_search"));
applyTheme(data.preferences.theme);
renderFavorites();
renderLogs();
loadPlace(data.lastPlace ?? globalHubs.delhi);
