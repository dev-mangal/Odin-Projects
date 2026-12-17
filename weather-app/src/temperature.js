// All temperatures in the app are stored in Fahrenheit
// (that's what we ask the API for). These helpers turn them
// into text for whichever unit the user picked.

function fahrenheitToCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}

function formatTemperature(fahrenheit, unit) {
  if (unit === "celsius") {
    return `${Math.round(fahrenheitToCelsius(fahrenheit))}°C`;
  }
  return `${Math.round(fahrenheit)}°F`;
}

export { formatTemperature };
