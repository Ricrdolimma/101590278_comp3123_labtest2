# Weather Now — 101590278 COMP3123 Lab Test 2

A responsive React weather app with city search, Celsius temperatures, weather descriptions and icons, feels-like temperature, humidity, wind speed, and pressure.

Live app: [Weather Now](https://101590278-comp3123-labtest2.vercel.app)

## API and React features

Uses the [OpenWeatherMap Current Weather API](https://openweathermap.org/current) and OpenWeatherMap icons. A server endpoint adds the API key, keeping it out of the browser bundle and Git repository.

- `useState` manages input, results, loading, and errors.
- `useEffect` loads Toronto initially and fetches after a search.
- RxJS `fromFetch` provides an Observable. Subscriptions are cleaned up when requests change or the component unmounts.
- `WeatherCard` receives the response through props.
- Weather is fetched on load and search. Qualify ambiguous city names with a country code, such as `London,GB`.
- Metric API wind speed is converted from metres per second to kilometres per hour.

## Local setup

1. Install Node.js 24 and run `npm install`.
2. Copy `.env.example` to `.env.local` and set `OPENWEATHER_API_KEY` to an active OpenWeatherMap key.
3. Run `npm run dev` and open the URL Vite prints.
4. Search for `Toronto`, `London,GB`, or another city.

Restart Vite after changing `.env.local`. Keep that file out of Git and submission archives. The Vite configuration supplies the local API route during development and preview.

```bash
npm run lint
npm run build
npm run preview
```

## API endpoint and Postman

`GET /api/weather?city=Toronto` returns OpenWeatherMap JSON with `name`, `sys`, `main`, `weather`, and `wind`. The browser needs no authentication; the server reads `OPENWEATHER_API_KEY`.

Errors return JSON with a `message`: 400 for missing/invalid city input, 404 for an unknown city, 405 for an unsupported method, 429 for rate limiting, 500 for missing server configuration, 502 for upstream authentication/service or malformed-response failures, and 504 for a timeout.

In Postman, use GET with `http://localhost:5173/api/weather?city=Toronto` and No Auth while Vite is running. Use the printed port if different. Save screenshots showing the URL, response status, and JSON body.

Saved requests and assertions are under `postman/collections/app`. Set `BASE_URL` to the local or deployed app URL. With a working Postman CLI:

```bash
postman collection run postman/collections/app --no-report-events
```

`postman/collections/weather` tests OpenWeatherMap directly. Set its private Postman environment variable `OPENWEATHER_API_KEY` before use. Do not include resolved credentials in screenshots or committed files.

## Vercel deployment

Import the GitHub repository using the Vite preset, build command `npm run build`, and output directory `dist`. Add `OPENWEATHER_API_KEY` in Vercel Environment Variables for Production and Preview, then deploy. The root `api/weather.js` file runs as a Node.js function. Redeploy after changing environment variables.

GitHub: https://github.com/Ricrdolimma/101590278_comp3123_labtest2

## App screenshots

Toronto current weather

![Toronto current weather](screenshots/Screenshot%202026-12-03%20at%206.16.38%E2%80%AFPM.png)

London city search

![London city search](screenshots/Screenshot%202026-12-03%20at%206.24.20%E2%80%AFPM.png)

Invalid-city error

![Invalid-city error](screenshots/Screenshot%202026-12-03%20at%206.24.33%E2%80%AFPM.png)

## Submission document

The [screenshot report](101590278_comp3123_labtest2_screenshots.docx) includes the app outputs, Postman success and error responses, Vercel deployment confirmation, and GitHub and deployment links.

Submit `101590278_comp3123_labtest2.zip`, the screenshot report, and the GitHub link to D2L. The ZIP excludes `node_modules`, `.git`, `dist`, `.env.local`, and IDE files. Include the GitHub link in the submission comment as well.
