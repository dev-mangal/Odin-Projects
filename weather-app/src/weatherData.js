// The API sends back a huge object. This module picks out
// only the pieces the app displays.

function processDay(day) {
  return {
    date: day.datetime, // "2026-12-17"
    maxTemperature: day.tempmax, // in °F
    minTemperature: day.tempmin, // in °F
    conditions: day.conditions,
    icon: day.icon,
  };
}

function processWeatherData(weatherJson) {
  const current = weatherJson.currentConditions;

  return {
    location: weatherJson.resolvedAddress,
    // not every response has a description, so fall back to an empty string
    summary: weatherJson.description || "",
    current: {
      temperature: current.temp, // in °F
      feelsLike: current.feelslike, // in °F
      humidity: current.humidity,
      windSpeed: current.windspeed, // mph
      conditions: current.conditions,
      icon: current.icon,
    },
    // the first 7 days only
    forecast: weatherJson.days.slice(0, 7).map(processDay),
  };
}

export { processWeatherData };
