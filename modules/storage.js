const STORAGE_KEY = "sbr-bioforge-data-v1";
const CONDITIONS_CACHE_KEY = "sbr-bioforge-conditions-v1";

const defaults = {
  version: 1,
  preferences: { language: "en", unit: "metric", theme: "golden-black", aiApiKey: "" },
  lastPlace: null,
  favorites: [],
  logs: []
};

function isPlace(place) {
  return place && typeof place.name === "string" &&
    place.name.length > 0 && place.name.length <= 160 &&
    Number.isFinite(Number(place.latitude)) && Number(place.latitude) >= -90 && Number(place.latitude) <= 90 &&
    Number.isFinite(Number(place.longitude)) && Number(place.longitude) >= -180 && Number(place.longitude) <= 180;
}

function readData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaults);
    const parsed = JSON.parse(raw);
    const preferences = { ...defaults.preferences, ...(parsed.preferences ?? {}) };
    preferences.theme = normalizeTheme(preferences.theme);
    preferences.aiApiKey = typeof preferences.aiApiKey === "string" ? preferences.aiApiKey.slice(0, 500) : "";
    return {
      ...defaults,
      ...parsed,
      preferences,
      lastPlace: isPlace(parsed.lastPlace) ? parsed.lastPlace : null,
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites.filter(isPlace).slice(0, 30) : [],
      logs: Array.isArray(parsed.logs) ? parsed.logs.filter((log) => log && typeof log === "object").slice(0, 100) : []
    };
  } catch (error) {
    console.warn("Saved BioForge data could not be read.", error);
    return structuredClone(defaults);
  }
}

function normalizeTheme(theme) {
  if (theme === "golden-silver" || theme === "light") return "golden-silver";
  return "golden-black";
}

let data = readData();

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error("Could not save BioForge data to this browser.", error);
    return false;
  }
}

export function getData() {
  return data;
}

export function savePreferences(preferences) {
  data.preferences = { ...data.preferences, ...preferences };
  return persist();
}

export function saveLastPlace(place) {
  data.lastPlace = place;
  return persist();
}

export function getCachedConditions(place, unit) {
  try {
    const raw = localStorage.getItem(CONDITIONS_CACHE_KEY);
    if (!raw) return null;
    const cached = JSON.parse(raw);
    const fetchedAt = Date.parse(cached.fetchedAt);
    const samePlace = cached.place &&
      Math.abs(Number(cached.place.latitude) - place.latitude) < 0.0001 &&
      Math.abs(Number(cached.place.longitude) - place.longitude) < 0.0001;
    if (!samePlace || cached.unit !== unit || !cached.conditions?.weather || !Number.isFinite(fetchedAt)) return null;
    return { conditions: cached.conditions, fetchedAt: new Date(fetchedAt).toISOString() };
  } catch (error) {
    console.warn("Cached BioForge conditions could not be read.", error);
    return null;
  }
}

export function saveCachedConditions(place, unit, conditions, fetchedAt) {
  try {
    localStorage.setItem(CONDITIONS_CACHE_KEY, JSON.stringify({
      place: { latitude: place.latitude, longitude: place.longitude },
      unit,
      conditions,
      fetchedAt
    }));
    return true;
  } catch (error) {
    console.warn("Latest BioForge conditions could not be cached.", error);
    return false;
  }
}

export function addFavorite(place) {
  const exists = data.favorites.some((saved) =>
    Math.abs(saved.latitude - place.latitude) < 0.0001 &&
    Math.abs(saved.longitude - place.longitude) < 0.0001
  );
  if (exists) return { added: false, persisted: true };
  data.favorites.unshift(place);
  data.favorites = data.favorites.slice(0, 30);
  return { added: true, persisted: persist() };
}

export function removeFavorite(index) {
  if (!Number.isInteger(index) || index < 0 || index >= data.favorites.length) return false;
  data.favorites.splice(index, 1);
  return persist();
}

export function addLog(log) {
  if (data.logs.some((saved) => saved.date === log.date && saved.placeId === log.placeId)) {
    return { added: false, persisted: true };
  }
  data.logs.unshift(log);
  data.logs = data.logs.slice(0, 100);
  return { added: true, persisted: persist() };
}

export function removeLog(index) {
  if (!Number.isInteger(index) || index < 0 || index >= data.logs.length) return false;
  data.logs.splice(index, 1);
  return persist();
}

export function exportData() {
  return JSON.stringify({ ...data, exportedAt: new Date().toISOString() }, null, 2);
}

export function importData(value) {
  if (!value || value.version !== 1 || !value.preferences ||
      !Array.isArray(value.favorites) || !Array.isArray(value.logs) ||
      value.favorites.length > 30 || value.logs.length > 100 ||
      !value.favorites.every(isPlace)) {
    throw new Error("Invalid BioForge backup format.");
  }
  data = {
    version: 1,
    preferences: {
      language: ["en", "hi", "ar", "es"].includes(value.preferences.language) ? value.preferences.language : "en",
      unit: value.preferences.unit === "imperial" ? "imperial" : "metric",
      theme: normalizeTheme(value.preferences.theme),
      aiApiKey: typeof value.preferences.aiApiKey === "string" ? value.preferences.aiApiKey.slice(0, 500) : ""
    },
    lastPlace: isPlace(value.lastPlace) ? value.lastPlace : null,
    favorites: value.favorites,
    logs: value.logs.filter((log) => log && typeof log === "object")
  };
  if (!persist()) throw new Error("Browser storage is unavailable.");
  return data;
}
