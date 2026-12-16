const API = {
  nominatim: "https://nominatim.openstreetmap.org/search",
  geocoding: "https://geocoding-api.open-meteo.com/v1/search",
  forecast: "https://api.open-meteo.com/v1/forecast",
  air: "https://air-quality-api.open-meteo.com/v1/air-quality"
};
let lastNominatimRequest = 0;

function waitForNominatimSlot(signal) {
  const delay = Math.max(0, 1000 - (Date.now() - lastNominatimRequest));
  if (!delay) {
    lastNominatimRequest = Date.now();
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", abort);
      lastNominatimRequest = Date.now();
      resolve();
    }, delay);
    const abort = () => {
      clearTimeout(timer);
      reject(new DOMException("Search was cancelled.", "AbortError"));
    };
    if (signal?.aborted) abort();
    else signal?.addEventListener("abort", abort, { once: true });
  });
}

async function getJson(url, signal) {
  const response = await fetch(url, { signal, headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(`Geocoding or weather request failed (${response.status})`);
  return response.json();
}

export async function searchPlaces(name, language, signal) {
  try {
    await waitForNominatimSlot(signal);
    const params = new URLSearchParams({
      q: name,
      format: "jsonv2",
      addressdetails: "1",
      limit: "7",
      "accept-language": language
    });
    const results = await getJson(`${API.nominatim}?${params}`, signal);
    const places = results.map((place) => {
      const address = place.address ?? {};
      const name = place.name || place.display_name?.split(",")[0] || "";
      const admin = address.suburb || address.neighbourhood || address.city_district ||
        address.city || address.town || address.village || address.county || "";
      const country = address.country || "";
      return {
        id: `osm:${place.osm_type ?? ""}:${place.osm_id ?? ""}:${Number(place.lat).toFixed(5)}:${Number(place.lon).toFixed(5)}`,
        name,
        admin: [admin, address.state].filter((value) => value && value !== admin).join(", "),
        country,
        latitude: Number(place.lat),
        longitude: Number(place.lon),
        timezone: "auto"
      };
    }).filter((place) => place.name && Number.isFinite(place.latitude) && Number.isFinite(place.longitude));
    if (places.length) return places;
  } catch (error) {
    if (error.name === "AbortError") throw error;
    console.warn("OpenStreetMap place search failed; trying Open-Meteo.", error);
  }

  const params = new URLSearchParams({ name, count: "7", language, format: "json" });
  const data = await getJson(`${API.geocoding}?${params}`, signal);
  return (data.results ?? []).map((place) => ({
    id: `${place.id ?? ""}:${Number(place.latitude).toFixed(4)}:${Number(place.longitude).toFixed(4)}`,
    name: place.name,
    admin: place.admin1 ?? "",
    country: place.country ?? "",
    latitude: Number(place.latitude),
    longitude: Number(place.longitude),
    timezone: place.timezone ?? "auto"
  })).filter((place) => place.name && Number.isFinite(place.latitude) && Number.isFinite(place.longitude));
}

export async function getConditions(place, unit, signal) {
  const imperial = unit === "imperial";
  const common = new URLSearchParams({
    latitude: String(place.latitude),
    longitude: String(place.longitude),
    timezone: "auto",
    forecast_days: "7",
    temperature_unit: imperial ? "fahrenheit" : "celsius",
    wind_speed_unit: imperial ? "mph" : "kmh",
    precipitation_unit: imperial ? "inch" : "mm"
  });
  common.set("current", [
    "temperature_2m", "relative_humidity_2m", "apparent_temperature", "is_day",
    "precipitation", "rain", "showers", "snowfall", "weather_code", "cloud_cover",
    "pressure_msl", "surface_pressure", "wind_speed_10m", "wind_direction_10m",
    "wind_gusts_10m"
  ].join(","));
  common.set("hourly", [
    "temperature_2m", "precipitation_probability", "precipitation", "rain", "showers",
    "snowfall", "relative_humidity_2m", "dew_point_2m", "uv_index",
    "soil_moisture_0_to_7cm", "weather_code"
  ].join(","));
  common.set("daily", [
    "weather_code", "temperature_2m_max", "temperature_2m_min",
    "precipitation_probability_max", "precipitation_sum", "rain_sum", "showers_sum",
    "snowfall_sum", "uv_index_max", "sunrise", "sunset"
  ].join(","));

  const airParams = new URLSearchParams({
    latitude: String(place.latitude),
    longitude: String(place.longitude),
    timezone: "auto",
    forecast_days: "5",
    current: "us_aqi,european_aqi,pm2_5,pm10,ozone",
    hourly: "us_aqi,european_aqi,pm2_5,pm10,ozone"
  });
  const [weatherResult, airResult] = await Promise.allSettled([
    getJson(`${API.forecast}?${common}`, signal),
    getJson(`${API.air}?${airParams}`, signal)
  ]);
  if (weatherResult.status === "rejected") throw weatherResult.reason;
  return {
    weather: weatherResult.value,
    air: airResult.status === "fulfilled" ? airResult.value : null,
    airUnavailable: airResult.status === "rejected"
  };
}
