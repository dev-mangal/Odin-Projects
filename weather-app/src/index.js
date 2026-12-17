// Entry point: webpack starts here.
// This file connects the user's actions to the other modules.

import "./style.css";
import { fetchWeather } from "./weatherApi.js";
import { processWeatherData } from "./weatherData.js";
import {
  renderWeather,
  showLoading,
  hideLoading,
  showError,
  clearError,
  updateUnitToggle,
} from "./display.js";

const searchForm = document.querySelector("#search-form");
const locationInput = document.querySelector("#location-input");
const unitToggleButton = document.querySelector("#unit-toggle");

// The app's state: the last weather we got, and which unit to show.
let currentWeather = null;
let currentUnit = "fahrenheit";

// Written with a Promise chain (.then / .catch / .finally)
// so you can compare it with the async/await in weatherApi.js.
function loadWeather(location) {
  clearError();
  showLoading();

  return fetchWeather(location)
    .then((weatherJson) => {
      console.log("Raw API data:", weatherJson);

      const weather = processWeatherData(weatherJson);
      console.log("Processed data:", weather);

      currentWeather = weather;
      renderWeather(currentWeather, currentUnit);
    })
    .catch((error) => {
      console.error(error);
      showError(error.message);
    })
    .finally(() => {
      hideLoading();
    });
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading
  const location = locationInput.value.trim();
  if (location === "") {
    return;
  }
  loadWeather(location);
});

// Switching units doesn't call the API again:
// we already have the numbers, we just display them differently.
unitToggleButton.addEventListener("click", () => {
  currentUnit = currentUnit === "fahrenheit" ? "celsius" : "fahrenheit";
  updateUnitToggle(currentUnit);

  if (currentWeather !== null) {
    renderWeather(currentWeather, currentUnit);
  }
});

// Show something on first load.
loadWeather("Delhi");
