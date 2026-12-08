# Task 3 — Atmos weather dashboard

Atmos is a responsive React and Vite weather dashboard. Search a global city to see current temperature and conditions, feels-like temperature, humidity, wind speed, pressure, visibility, and a five-day forecast. The page changes its weather theme for clear, cloudy, rainy, stormy, and nighttime conditions.

## Run locally

1. Open a terminal in `Task 3`.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Confirm `.env.local` contains your OpenWeatherMap API key:

   ```env
   VITE_OPENWEATHER_API_KEY=your_api_key
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

Open the Vite URL shown in the terminal. The app requests current conditions and the 5-day/3-hour forecast directly from OpenWeatherMap.

## Features

- Global city search with clear invalid-city, API-key, network, and rate-limit errors
- Loading spinner while weather data loads
- Current conditions with dynamic weather symbol and local city time
- Five daily forecast cards with high and low temperatures
- Background gradients that change with the weather and local day/night state
- Responsive layout and accessible form/error status labels

## Checks

```bash
npm run build
npm run lint
```

`.env.local` is excluded from Git. Keep API keys out of committed source files. A client-side key is still visible to users of the running site, so use an appropriately restricted key for deployments.
