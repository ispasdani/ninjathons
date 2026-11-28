Time to build something with live data: a weather app. Users type a place and see the forecast, with a toggle between Celsius and Fahrenheit.

## Choosing an API

Pick a free weather API that allows browser requests. Open-Meteo needs no key at all; others (Visual Crossing, WeatherAPI) give free keys tied to your account. Read the documentation first and try a request in the browser's address bar to see the shape of the JSON.

## Part 1: processing the data (checked)

APIs return far more than you need, in a shape that suits the API, not your page. The first job is always to **turn the response into exactly what your UI shows**. The exercise checks that step: given hourly data, produce one summary per day with the low and high temperatures, when rain starts and whether it's windy.

Keep this processing in plain functions, separate from both the fetching and the DOM. That separation is what lets the exercise test it, and it lets you change API later by rewriting only one small module.

## Part 2: the app

1. A form with a text field for the place. On submit, `preventDefault()` and call your `getForecast(place)`.
2. `getForecast` builds the URL with `URL` and `searchParams`, fetches it, checks `response.ok`, and returns the processed summary.
3. Show a loading indicator while waiting, the results when they arrive, and a friendly message for errors ("We couldn't find that place").
4. The units toggle re-renders from the data you already have; no need to fetch again.

## Tips

- `console.log` the raw JSON first, and write the processing function against a saved copy, so you're not calling the API on every reload.
- Debounce or disable the button while a request is in flight, so impatient double-clicks don't fire two requests.
- If you use a key, remember it's visible to anyone; that's acceptable for a free key restricted to your project, never for one that costs money.

## Stretch goals

- Change the page's colours or background with the weather.
- Use the browser's location (`navigator.geolocation`) as a default.
- Remember the last searched place in `localStorage`.
