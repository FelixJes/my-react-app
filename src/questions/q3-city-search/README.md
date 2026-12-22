# Question 3: City Search

**Level:** Mid · **Suggested time:** 45–60 minutes

## Scenario

The weather app has a fixed list of cities. Product now wants users to search for **any** city
in the world. The results come from a live API as the user types.

In Question 1 you filtered a list that was already loaded. Here the **server** does the
searching, so every search is a network request.

## API (Open-Meteo, free, no API key)

```
GET https://geocoding-api.open-meteo.com/v1/search?name={query}&count=10
```

Example response (shortened):

```json
{
  "results": [
    { "id": 1264527, "name": "Chennai", "admin1": "Tamil Nadu", "country": "India", "population": 4681087 }
  ]
}
```

Try a search with no matches, such as `zzzzqqq`, in your browser and look closely at the response
before you write the code.

## Requirements

### Search
1. Show a controlled text input. Typing in it must always feel instant.
2. Search only when the trimmed text has **at least 2 characters**. Below that, send no request
   and show **"Type at least 2 characters"**.
3. **Debounce:** send the request only after the user has stopped typing for **500 ms**.
4. Text with spaces or special characters (`new york`, `a&b`) must be sent correctly.

### Results
5. Show each city's **name, region (`admin1`) and country**. Some cities have no region; don't
   show `undefined` or a stray comma.
6. Show loading, error and **"No cities found for "...""** states.
7. "No cities found" must never appear before a search has finished.
8. Results on screen must always belong to the latest search.

### Custom hooks
9. Write `useDebounce(value, delay)` in `useDebounce.js`. It returns the value after it has
   stopped changing for `delay` milliseconds.
10. Write `useCitySearch(query)` in `useCitySearch.js`. It returns `{ cities, loading, error }`.
11. `CitySearch.jsx` is the component you render. It contains **no** `fetch` and **no** `useEffect`.

### Bonus (only once everything above works)
- A **"Try again"** button in the error state that repeats the same search.

## Rules

- Only React's built-in hooks. No libraries such as lodash or React Query.
- Correct `key`s on the list.

## How to run

In `src/App.jsx`, import and render the new component:

```jsx
import CitySearch from './questions/q3-city-search/CitySearch'
```

## How to test

1. **Debounce:** open the Network tab and type `chennai` quickly. You should see **one** request,
   not seven.
2. **No matches:** search `zzzzqqq`. You should see the "No cities found" message, not a crash.
3. **Short text:** search `paris`, then delete down to `p`. The old results must disappear.
4. **Error:** temporarily change `count=10` to `count=500`. The API returns HTTP 400 with a `reason`.
5. **Stale results:** set the Network tab to "Slow 4G", search `london`, wait for the request to
   start, then search `tokyo`. You must end up with Tokyo's results.

## When you're done

Tell me. I'll review the code and ask follow-up questions.
