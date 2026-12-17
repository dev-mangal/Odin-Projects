// Everything that reads from or writes to the page lives here.
// The other modules never touch the DOM.

import { formatTemperature } from "./temperature.js";

// Visual Crossing sends an "icon" name with each reading.
// We turn that name into an emoji and a page theme.
const iconEmojis = {
  "clear-day": "☀️",
  "clear-night": "🌙",
  "partly-cloudy-day": "⛅",
  "partly-cloudy-night": "☁️",
  cloudy: "☁️",
  rain: "🌧️",
  snow: "❄️",
  fog: "🌫️",
  wind: "💨",
};

const iconThemes = {
  "clear-day": "theme-sunny",
  "clear-night": "theme-night",
  "partly-cloudy-day": "theme-cloudy",
  "partly-cloudy-night": "theme-night",
  cloudy: "theme-cloudy",
  rain: "theme-rainy",
  snow: "theme-snowy",
  fog: "theme-foggy",
  wind: "theme-cloudy",
};

const currentWeatherSection = document.querySelector("#current-weather");
const forecastSection = document.querySelector("#forecast");
const loadingIndicator = document.querySelector("#loading");
const errorMessage = document.querySelector("#error-message");
const unitToggleButton = document.querySelector("#unit-toggle");

// Small helper so we don't repeat these three lines everywhere.
function createElementWithText(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

function getEmoji(icon) {
  return iconEmojis[icon] || "🌡️";
}

// "2026-12-17" -> "Thu"
function getDayName(dateText) {
  const date = new Date(`${dateText}T00:00:00`);
  return date.toLocaleDateString("en-US", { weekday: "short" });
}

function setTheme(icon) {
  const themeName = iconThemes[icon] || "theme-default";
  document.body.className = themeName;
}

function renderCurrentWeather(weather, unit) {
  const current = weather.current;
  currentWeatherSection.textContent = ""; // clear the old result

  const locationHeading = createElementWithText(
    "h2",
    "location-name",
    weather.location,
  );
  const emoji = createElementWithText("p", "current-emoji", getEmoji(current.icon));
  const temperature = createElementWithText(
    "p",
    "current-temperature",
    formatTemperature(current.temperature, unit),
  );
  const conditions = createElementWithText(
    "p",
    "current-conditions",
    current.conditions,
  );

  const details = document.createElement("ul");
  details.className = "current-details";
  details.append(
    createElementWithText(
      "li",
      "detail",
      `Feels like ${formatTemperature(current.feelsLike, unit)}`,
    ),
    createElementWithText("li", "detail", `Humidity ${Math.round(current.humidity)}%`),
    createElementWithText("li", "detail", `Wind ${Math.round(current.windSpeed)} mph`),
  );

  currentWeatherSection.append(
    locationHeading,
    emoji,
    temperature,
    conditions,
    details,
  );

  if (weather.summary !== "") {
    const summary = createElementWithText("p", "summary", weather.summary);
    currentWeatherSection.append(summary);
  }
  currentWeatherSection.hidden = false;
}

function createForecastCard(day, unit) {
  const card = document.createElement("article");
  card.className = "forecast-card";

  card.append(
    createElementWithText("h3", "forecast-day", getDayName(day.date)),
    createElementWithText("p", "forecast-emoji", getEmoji(day.icon)),
    createElementWithText(
      "p",
      "forecast-temperatures",
      `${formatTemperature(day.maxTemperature, unit)} / ${formatTemperature(day.minTemperature, unit)}`,
    ),
    createElementWithText("p", "forecast-conditions", day.conditions),
  );

  return card;
}

function renderForecast(forecast, unit) {
  forecastSection.textContent = "";
  forecast.forEach((day) => {
    forecastSection.append(createForecastCard(day, unit));
  });
  forecastSection.hidden = false;
}

function renderWeather(weather, unit) {
  setTheme(weather.current.icon);
  renderCurrentWeather(weather, unit);
  renderForecast(weather.forecast, unit);
}

function showLoading() {
  loadingIndicator.hidden = false;
}

function hideLoading() {
  loadingIndicator.hidden = true;
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  currentWeatherSection.hidden = true;
  forecastSection.hidden = true;
  document.body.className = "theme-default";
}

function clearError() {
  errorMessage.hidden = true;
}

// The button shows the unit you can switch TO.
function updateUnitToggle(unit) {
  unitToggleButton.textContent = unit === "fahrenheit" ? "Show °C" : "Show °F";
}

export {
  renderWeather,
  showLoading,
  hideLoading,
  showError,
  clearError,
  updateUnitToggle,
};
