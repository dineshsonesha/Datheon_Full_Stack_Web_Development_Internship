import { useEffect, useRef, useState } from "react";
import ForecastCard from "./components/ForecastCard.jsx";
import WeatherIcon from "./components/WeatherIcon.jsx";
import WeatherMetric from "./components/WeatherMetric.jsx";
import { getWeatherForCity } from "./services/weatherApi.js";
import {
  getDailyForecast,
  getLocalDate,
  getTodayHighLow,
  getWeatherBackground,
  roundTemperature,
} from "./utils/weather.js";

function getErrorMessage(error) {
  if (error.name === "AbortError") return "";
  if (error.status === 404) {
    return "We couldn’t find that city. Check the spelling or add a country, such as “Paris, FR”.";
  }
  if (error.status === 401) {
    return "The weather service rejected the API key. Check that it is active and correct.";
  }
  if (error.status === 429) {
    return "The weather service is receiving too many requests. Please try again shortly.";
  }
  if (error.message.startsWith("Missing OpenWeatherMap API key")) {
    return error.message;
  }
  if (!navigator.onLine) {
    return "You appear to be offline. Reconnect and try your search again.";
  }
  return "Weather data is unavailable right now. Please try again in a moment.";
}

function formatCityTime(timestamp, timezoneOffset) {
  const cityTime = getLocalDate(timestamp, timezoneOffset);
  return new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(cityTime);
}

function CurrentWeather({ current, forecast }) {
  const weather = current.weather?.[0];
  const isNight = current.dt > current.sys.sunset || current.dt < current.sys.sunrise;
  const city = [current.name, current.sys.country].filter(Boolean).join(", ");
  const today = getTodayHighLow(current, forecast);

  return (
    <>
      <section className="current-card" aria-labelledby="cityName">
        <div className="current-main">
          <div className="city-line">
            <div>
              <p className="card-kicker">CURRENT CONDITIONS</p>
              <h2 id="cityName">{city}</h2>
              <p className="local-time">
                {formatCityTime(current.dt, current.timezone)}
              </p>
            </div>
            <WeatherIcon weather={weather} night={isNight} className="current-icon" />
          </div>

          <div className="temperature-line">
            <strong>{roundTemperature(current.main.temp)}</strong>
            <span className="degree">°</span>
            <div className="condition-text">
              <b>{weather?.description || weather?.main || "Current conditions"}</b>
              <span>Feels like {roundTemperature(current.main.feels_like)}°</span>
            </div>
          </div>

          <p className="high-low">
            Today’s high {roundTemperature(today.high)}°
            <span>·</span>
            low {roundTemperature(today.low)}°
          </p>
        </div>

        <div className="metrics" aria-label="Weather details">
          <WeatherMetric type="humidity" label="HUMIDITY" value={`${current.main.humidity}%`} />
          <WeatherMetric type="wind" label="WIND SPEED" value={`${Math.round(current.wind.speed * 3.6)} km/h`} />
          <WeatherMetric type="pressure" label="PRESSURE" value={`${current.main.pressure} hPa`} />
          <WeatherMetric type="visibility" label="VISIBILITY" value={`${((current.visibility || 0) / 1000).toFixed(1)} km`} />
        </div>
      </section>

      <section className="forecast-section" aria-labelledby="forecastHeading">
        <div className="section-heading">
          <div>
            <p className="kicker">PLAN AHEAD</p>
            <h2 id="forecastHeading">5-day forecast</h2>
          </div>
          <span className="unit-note">DAILY · °C</span>
        </div>
        <div className="forecast-grid" aria-live="polite">
          {getDailyForecast(forecast).map((day, index) => (
            <ForecastCard key={day.id} day={day} index={index} />
          ))}
        </div>
      </section>
    </>
  );
}

export default function App() {
  const [city, setCity] = useState("London");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const requestRef = useRef(null);

  async function searchCity(cityName) {
    const trimmedCity = cityName.trim();
    if (!trimmedCity) return;

    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;
    setCity(trimmedCity);
    setError("");
    setLoading(true);

    try {
      const data = await getWeatherForCity(trimmedCity, controller.signal);
      if (!controller.signal.aborted) setWeatherData(data);
    } catch (requestError) {
      if (!controller.signal.aborted) setError(getErrorMessage(requestError));
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    requestRef.current = controller;

    getWeatherForCity("London", controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setWeatherData(data);
      })
      .catch((requestError) => {
        if (!controller.signal.aborted) setError(getErrorMessage(requestError));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const background = weatherData
    ? getWeatherBackground(weatherData.current)
    : "clear";

  function handleSubmit(event) {
    event.preventDefault();
    searchCity(city);
  }

  return (
    <div className="weather-app" data-weather={background}>
      <header className="topbar">
        <a className="brand" href="#" aria-label="Atmos home">
          <span className="brand-mark" aria-hidden="true">◌</span>
          <span>atmos<span className="brand-dot">.</span></span>
        </a>
        <div className="live-status"><span /> LIVE WEATHER</div>
      </header>

      <main className="dashboard">
        <section className="welcome">
          <div>
            <p className="kicker">YOUR WORLD, RIGHT NOW</p>
            <h1>Weather, <em>wherever.</em></h1>
            <p className="welcome-copy">A little clarity for the day ahead.</p>
          </div>

          <form className="search" onSubmit={handleSubmit} role="search">
            <label className="sr-only" htmlFor="cityInput">Search for a city</label>
            <span aria-hidden="true" className="search-icon">⌕</span>
            <input
              id="cityInput"
              type="search"
              placeholder="Search any city..."
              value={city}
              onChange={(event) => setCity(event.target.value)}
              autoComplete="off"
              required
            />
            <button type="submit" disabled={loading} aria-busy={loading}>
              <span>{loading ? "Loading" : "Search"}</span>
              <b aria-hidden="true">→</b>
            </button>
          </form>
        </section>

        {error && <div className="error-message" role="alert">{error}</div>}

        {weatherData && (
          <CurrentWeather
            current={weatherData.current}
            forecast={weatherData.forecast}
          />
        )}

        {!weatherData && !loading && (
          <div className="empty-state">
            <span aria-hidden="true">☁</span>
            <p>Search for a city to see its live weather.</p>
          </div>
        )}

        <footer>
          <span>ATMOS <i>·</i> WEATHER TELEMETRY</span>
          <span>Weather data by OpenWeather</span>
        </footer>

        {loading && (
          <div className="loading-overlay" role="status">
            <span className="spinner" />
            <span>Gathering the latest conditions…</span>
          </div>
        )}
      </main>
    </div>
  );
}
