# Question 2: Weather Dashboard

**Level:** Mid · **Suggested time:** 45–60 minutes

## Scenario

Build a small weather app. It loads a list of available locations. When the user selects a
location, the app fetches and shows the current weather for it.

## APIs

### 1. Locations

```
GET /data/locations.json
```

This file is served by your Vite dev server (it lives in `public/data/locations.json`).
Fetch it like any other API: `fetch('/data/locations.json')`. Each location looks like:

```json
{ "id": "london", "name": "London", "country": "United Kingdom", "latitude": 51.5072, "longitude": -0.1276 }
```

### 2. Current weather (Open-Meteo, free, no API key)

```
GET https://api.open-meteo.com/v1/forecast
      ?latitude={latitude}
      &longitude={longitude}
      &current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code
```

Example response (shortened):

```json
{
  "current_units": { "temperature_2m": "°C", "relative_humidity_2m": "%", "wind_speed_10m": "km/h" },
  "current": {
    "time": "2026-12-16T03:30",
    "temperature_2m": 12.2,
    "relative_humidity_2m": 88,
    "wind_speed_10m": 17.3,
    "weather_code": 55
  }
}
```

Use `describeWeather(code)` from `weatherCodes.js` to turn `weather_code` into text
such as "Heavy drizzle".

## Requirements

### Components
1. Use at least **three components**, each in its own file in this folder:
   - `WeatherApp.jsx`: the parent, rendered from `App.jsx`.
   - `LocationList.jsx`: the list of locations.
   - `WeatherDetails.jsx`: the weather of the selected location.
2. Children get their data **through props**. Decide which component owns which state, and be
   ready to explain why.

### Locations
3. Load the locations on mount, with loading and error states.
4. Show each location's **name and country**.
5. Clicking a location **selects** it. The selected location must be **visibly highlighted**.

### Weather details
6. Before anything is selected, show **"Select a location to see the weather"**.
7. When a location is selected, fetch its weather and show:
   - location name as a heading, e.g. **"Weather in Tokyo"**
   - temperature, humidity and wind speed, **with units taken from the response**
     (`current_units`), not hard-coded
   - the weather description, using `describeWeather`
8. The weather has its **own** loading and error states. While the weather loads, the
   location list stays visible and clickable.
9. Selecting **Atlantis** must show an error in the weather area (the API returns HTTP 400),
   and the app must still work when you select another location afterwards.

### Race conditions
10. Use `slowFetch` from `slowFetch.js` (instead of `fetch`) for the **weather** request.
    It waits a random 0.3–2.5 seconds before fetching.
11. Click quickly between several locations. The weather on screen must **always belong to the
    location that is currently selected**, never to a location you clicked earlier.

### Bonus (only once everything above works)
- A **"Refresh"** button that fetches the weather again for the selected location.

## Rules

- Only `useState` and `useEffect` (plus `useMemo` if you can justify it). No libraries.
- Correct `key`s on every list.
- Keep the styling simple; the logic matters more.

## How to run

In `src/App.jsx`, import and render the new component:

```jsx
import WeatherApp from './questions/q2-weather/WeatherApp'
```

## How to test requirement 11

1. Click London, then immediately Tokyo, then Sydney.
2. Wait. The screen must end up showing **Sydney**'s weather, and stay that way.
3. Repeat several times. Because the delay is random, a broken solution only fails
   *sometimes*. That's what makes this bug dangerous in real apps.

## When you're done

Tell me. I'll review the code and ask follow-up questions.
