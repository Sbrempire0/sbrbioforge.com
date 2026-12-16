import { registerModule } from "./registry.js";
import { drawForecast } from "./charts.js";

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function metric(label, value) {
  const item = element("div", "tool-metric");
  item.append(element("small", "", label), element("strong", "", value));
  return item;
}

function current(context) {
  return context.conditions?.weather?.current ?? {};
}

function numeric(value) {
  const parsed = value === null || value === undefined ? NaN : Number(value);
  return Number.isFinite(parsed) ? parsed : NaN;
}

function temperatureC(context) {
  const value = numeric(current(context).temperature_2m);
  return Number.isFinite(value) ? (context.unit === "imperial" ? (value - 32) * 5 / 9 : value) : null;
}

function healthTool(container, context) {
  const weather = current(context);
  const aqi = numeric(context.conditions?.air?.current?.us_aqi);
  const temp = temperatureC(context);
  const humidity = numeric(weather.relative_humidity_2m);
  const form = element("form", "tool-form");
  const sensitivityLabel = element("label", "tool-field");
  sensitivityLabel.append(element("span", "", "Sensitivity"));
  const sensitivity = element("select");
  sensitivity.innerHTML = '<option value="0">Typical</option><option value="12">Sensitive to air or heat</option>';
  sensitivityLabel.append(sensitivity);
  const outdoorLabel = element("label", "tool-field");
  outdoorLabel.append(element("span", "", "Planned time outdoors"));
  const outdoor = element("input");
  outdoor.type = "number";
  outdoor.min = "0";
  outdoor.max = "16";
  outdoor.step = "0.5";
  outdoor.value = "1";
  outdoorLabel.append(outdoor);
  const output = element("section", "tool-result panel");
  const update = () => {
    if (![aqi, temp, humidity].some(Number.isFinite)) {
      output.replaceChildren(
        element("span", "tool-score", "—"),
        element("strong", "", "Live-condition score unavailable"),
        element("p", "muted", "Choose a location on Home to calculate a score from current conditions.")
      );
      return;
    }
    let score = 100;
    if (Number.isFinite(aqi)) score -= Math.min(42, Math.max(0, aqi - 25) * 0.22);
    if (Number.isFinite(temp)) score -= Math.min(30, Math.max(0, Math.abs(temp - 21) - 5) * 1.7);
    if (Number.isFinite(humidity)) score -= Math.min(15, Math.abs(humidity - 50) * 0.22);
    score -= Number(sensitivity.value);
    score -= Math.min(15, Math.max(0, Number(outdoor.value) - 2) * (Number.isFinite(aqi) && aqi > 100 ? 4 : 1));
    output.replaceChildren(
      element("span", "tool-score", `${Math.round(Math.max(0, Math.min(100, score)))}/100`),
      element("strong", "", "Environmental wellness score"),
      element("p", "muted", score < 55
        ? "Conditions suggest limiting strenuous outdoor activity and taking extra breaks."
        : score < 78
          ? "Consider pacing outdoor activity and checking conditions again later."
          : "Current conditions look broadly supportive for your planned day.")
    );
  };
  form.append(sensitivityLabel, outdoorLabel);
  form.addEventListener("submit", (event) => event.preventDefault());
  container.append(element("p", "tool-copy", "A practical, non-medical estimate using current air quality, temperature, humidity, and your plans."), form, output);
  form.addEventListener("input", update);
  update();
}

function waterTool(container, context) {
  const weather = current(context);
  const temp = temperatureC(context);
  const humidity = numeric(weather.relative_humidity_2m);
  const rainfall = numeric(weather.precipitation);
  const form = element("form", "tool-form");
  const weightLabel = element("label", "tool-field");
  weightLabel.append(element("span", "", "Body weight (kg)"));
  const weight = element("input");
  weight.type = "number";
  weight.min = "25";
  weight.max = "250";
  weight.step = "1";
  weight.value = "70";
  weightLabel.append(weight);
  const activityLabel = element("label", "tool-field");
  activityLabel.append(element("span", "", "Exercise today (minutes)"));
  const activity = element("input");
  activity.type = "number";
  activity.min = "0";
  activity.max = "600";
  activity.step = "10";
  activity.value = "30";
  activityLabel.append(activity);
  const output = element("section", "tool-result panel");
  const update = () => {
    const mass = Math.max(25, Math.min(250, Number(weight.value) || 70));
    const minutes = Math.max(0, Math.min(600, Number(activity.value) || 0));
    let liters = mass * 0.035 + minutes * 0.007;
    if (Number.isFinite(temp) && temp > 27) liters += 0.35;
    if (Number.isFinite(humidity) && humidity > 75) liters += 0.2;
    const risk = (Number.isFinite(temp) && temp >= 32 ? 2 : Number.isFinite(temp) && temp >= 27 ? 1 : 0) +
      (Number.isFinite(humidity) && humidity >= 75 ? 1 : 0) + (minutes >= 90 ? 1 : 0);
    const hasWeatherSignal = Number.isFinite(temp) || Number.isFinite(humidity);
    const riskLabel = !hasWeatherSignal ? "Unknown without local conditions" : risk >= 3 ? "Elevated" : risk >= 1 ? "Increased" : "Lower";
    const riskAdvice = !hasWeatherSignal
      ? "Load a location to estimate heat and humidity context. This is not medical advice."
      : risk >= 3
        ? "Elevated heat-and-activity context: drink regularly, take cooling breaks, and follow personal medical guidance."
        : risk >= 1
          ? "Warm or active conditions may increase fluid needs. Sip regularly and respond to thirst."
          : "Use thirst and your personal health needs as your guide; this estimate is not medical advice.";
    output.replaceChildren(
      element("span", "tool-score", `${liters.toFixed(1)} L`),
      element("strong", "", "Estimated daily hydration guide"),
      element("strong", "", `Environmental dehydration-risk context: ${riskLabel}`),
      element("p", "muted", riskAdvice)
    );
  };
  form.append(weightLabel, activityLabel);
  form.addEventListener("submit", (event) => event.preventDefault());
  container.append(element("p", "tool-copy", "A general hydration estimate from body weight and activity, adjusted for live local heat and humidity. Rainfall is shown separately; it is not a drinking-water purity test."), form, output);
  if (Number.isFinite(rainfall)) {
    const units = context.conditions.weather.current_units?.precipitation ?? "mm";
    container.append(element("p", "tool-footnote", `Local precipitation now: ${rainfall.toLocaleString(undefined, { maximumFractionDigits: 1 })} ${units}. Water quality data is not provided by this app.`));
  }
  form.addEventListener("input", update);
  update();
}

function assistantTool(container, context) {
  const conversation = element("div", "chat-history");
  const form = element("form", "chat-form");
  const input = element("input");
  input.type = "text";
  input.maxLength = 400;
  input.placeholder = "Ask about local air, weather, or hydration…";
  input.setAttribute("aria-label", "Ask BioForge Assistant");
  const send = element("button", "primary-button", "Ask");
  send.type = "submit";
  const replyTo = (question) => {
    const q = question.toLowerCase();
    const conditions = current(context);
    const air = context.conditions?.air?.current ?? {};
    const aqi = numeric(air.us_aqi);
    const temp = numeric(conditions.temperature_2m);
    const humidity = numeric(conditions.relative_humidity_2m);
    if (/air|aqi|pollut|breathe/.test(q)) {
      return Number.isFinite(aqi)
        ? `The latest local US AQI is ${Math.round(aqi)}. ${aqi > 100 ? "Consider reducing prolonged or strenuous outdoor activity, especially if sensitive." : "Check the AQI again before extended outdoor activity."}`
        : "Live air-quality data is not available for this location right now.";
    }
    if (/water|drink|hydrat/.test(q)) {
      return "Hydration needs vary with body size, activity, and health. Open the Water & Hydration tool for a personal estimate adjusted to local heat and humidity.";
    }
    if (/heat|hot|temperature|weather|cold/.test(q)) {
      return Number.isFinite(Number(temp))
        ? `It is ${temp}${context.unit === "imperial" ? "°F" : "°C"} locally with ${Number.isFinite(Number(humidity)) ? `${humidity}% humidity` : "humidity unavailable"}. Pace activity in heat and use local forecasts for changing conditions.`
        : "Live weather is not loaded yet. Choose a location on Home and ask me again.";
    }
    if (/uv|sun/.test(q)) {
      const uv = numeric(context.conditions?.weather?.hourly?.uv_index?.[0]);
      return Number.isFinite(uv) ? `The available UV reading is ${uv.toFixed(1)}. Use shade, clothing, and sun protection when UV is elevated.` : "A current UV reading is not available. Check the UV panel on Home.";
    }
    return "I can help with local air quality, heat and weather, UV, and general hydration context. Try asking about one of those topics.";
  };
  const addMessage = (who, message) => {
    const bubble = element("p", `chat-message ${who}`, message);
    bubble.setAttribute("aria-label", `${who === "user" ? "You" : "BioForge"}: ${message}`);
    conversation.append(bubble);
    conversation.scrollTop = conversation.scrollHeight;
  };
  form.append(input, send);
  container.append(
    element("p", "tool-copy", "Ask about this location's environmental conditions. Replies are generated locally in your browser and are general information, not medical advice."),
    conversation,
    form
  );
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    addMessage("user", question);
    addMessage("assistant", replyTo(question));
    input.value = "";
    input.focus();
  });
  input.focus();
}

function climateTool(container, context) {
  const weather = context.conditions?.weather;
  if (!weather) {
    container.append(element("p", "tool-copy", "Choose a location on Home to load the local seven-day outlook."));
    return;
  }
  const daily = weather.daily ?? {};
  const grid = element("div", "tool-metrics");
  const unit = weather.daily_units?.temperature_2m_max ?? (context.unit === "imperial" ? "°F" : "°C");
  const max = daily.temperature_2m_max?.[0];
  const min = daily.temperature_2m_min?.[0];
  grid.append(
    metric("Today's high", Number.isFinite(numeric(max)) ? `${Math.round(max)}${unit}` : "—"),
    metric("Today's low", Number.isFinite(numeric(min)) ? `${Math.round(min)}${unit}` : "—"),
    metric("Rain outlook", Number.isFinite(numeric(daily.precipitation_sum?.[0])) ? `${daily.precipitation_sum[0]} ${weather.daily_units?.precipitation_sum ?? "mm"}` : "—"),
    metric("Peak UV", Number.isFinite(numeric(daily.uv_index_max?.[0])) ? `${daily.uv_index_max[0]}` : "—")
  );
  const canvas = element("canvas", "tool-chart");
  canvas.setAttribute("aria-label", "Seven day local temperature and precipitation forecast");
  container.append(element("p", "tool-copy", `Seven-day forecast for ${context.place?.name ?? "your selected location"}.`), grid, canvas);
  requestAnimationFrame(() => drawForecast(canvas, weather, "daily", unit.includes("F") ? "F" : "C"));
}

function trackerTool(container, context) {
  const logs = context.getLogs();
  const summary = element("div", "tool-metrics");
  summary.append(
    metric("Saved observations", String(logs.length)),
    metric("Places in your vault", String(context.favoriteCount))
  );
  const action = element("button", "primary-button", "Save today's conditions");
  action.type = "button";
  const feedback = element("p", "tool-footnote");
  action.addEventListener("click", () => {
    context.onLogToday();
    feedback.textContent = "Today's local conditions have been added to your field notes.";
    summary.replaceChildren(
      metric("Saved observations", String(context.getLogs().length)),
      metric("Places in your vault", String(context.favoriteCount))
    );
  });
  container.append(element("p", "tool-copy", "Your personal tracker uses field notes stored only in this browser. Add today's environmental snapshot to begin tracking."), summary, action, feedback);
}

registerModule({ id: "earth", title: "Live Earth Monitor", render: (container, context) => {
  const weather = context.conditions?.weather;
  const air = context.conditions?.air?.current;
  if (!weather) {
    container.append(element("p", "tool-copy", "Choose a location on Home to load planetary telemetry."));
    return;
  }
  const currentWeather = weather.current ?? {};
  const grid = element("div", "tool-metrics");
  const units = weather.current_units ?? {};
  grid.append(
    metric("Temperature", `${currentWeather.temperature_2m ?? "—"} ${units.temperature_2m ?? ""}`.trim()),
    metric("Wind", `${currentWeather.wind_speed_10m ?? "—"} ${units.wind_speed_10m ?? ""}`.trim()),
    metric("Pressure", `${currentWeather.pressure_msl ?? "—"} ${units.pressure_msl ?? "hPa"}`.trim()),
    metric("Humidity", `${currentWeather.relative_humidity_2m ?? "—"}%`),
    metric("UV index", `${weather.daily?.uv_index_max?.[0] ?? "—"}`),
    metric("US AQI", `${air?.us_aqi ?? "—"}`)
  );
  const canvas = element("canvas", "tool-chart");
  canvas.setAttribute("aria-label", "Seven day temperature and precipitation forecast");
  container.append(element("p", "tool-copy", `Live planetary telemetry for ${context.place?.name ?? "your selected location"}.`), grid, canvas);
  requestAnimationFrame(() => drawForecast(canvas, weather, "daily", units.temperature_2m?.includes("F") ? "F" : "C"));
} });
registerModule({ id: "advisor", title: "Bio-Health & Survival Advisor", render: healthTool });
registerModule({ id: "water", title: "Water & Hydration Calculator", render: waterTool });
registerModule({ id: "assistant", title: "BioForge AI Smart Assistant", render: assistantTool });
registerModule({ id: "climate", title: "Climate & Agri-Intelligence", render: climateTool });
registerModule({ id: "tracker", title: "Personal Bio-Tracker", render: trackerTool });
