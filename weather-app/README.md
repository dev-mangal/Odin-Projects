# Weather App

A weather forecast site for [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-weather-app).

- Search any city or place and see the current weather plus a 7-day forecast
- Toggle between °F and °C (no extra API call: the app converts the numbers it already has)
- The page colours change with the weather (sunny, rainy, cloudy, snowy, night...)
- A loading spinner shows while the request is in flight

Weather data by [Visual Crossing Weather](https://www.visualcrossing.com/).

## Files

| File | Job |
| --- | --- |
| `src/index.html` | Page skeleton: form, unit toggle, loading spinner, empty result area |
| `src/style.css` | Layout and the weather themes |
| `src/weatherApi.js` | Talks to the API (`fetch` + async/await) |
| `src/weatherData.js` | Turns the big API JSON into a small object with only what we show |
| `src/temperature.js` | °F → °C conversion and formatting |
| `src/display.js` | Everything that touches the DOM |
| `src/index.js` | Wires it together: form submit, toggle, loading (Promise `.then` chain) |

## Run it

```bash
npm install
npm run dev
```
