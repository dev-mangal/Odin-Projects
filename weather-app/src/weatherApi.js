// This module is the only place that knows the API's URL.
// It hands back the raw JSON from Visual Crossing.

const BASE_URL =
  "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";

// Written with async/await.
// An async function always returns a Promise, so whoever calls
// fetchWeather(location) gets a Promise that resolves to the JSON.
async function fetchWeather(location) {
  // encodeURIComponent turns spaces and commas into URL-safe text,
  // e.g. "New York, US" -> "New%20York%2C%20US"
  const url =
    BASE_URL +
    encodeURIComponent(location) +
    "?unitGroup=us&include=current,days&contentType=json";

  const response = await fetch(url);

  // fetch only rejects on network failure. A 400 "location not found"
  // still resolves, so we check response.ok and throw ourselves.
  if (!response.ok) {
    throw new Error(`Couldn't find weather for "${location}".`);
  }

  const weatherJson = await response.json();
  return weatherJson;
}

export { fetchWeather };
