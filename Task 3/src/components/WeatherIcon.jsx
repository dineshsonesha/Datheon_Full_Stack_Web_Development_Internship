import { getWeatherSymbol } from "../utils/weather.js";

export default function WeatherIcon({ weather, night = false, className = "" }) {
  return (
    <span className={`weather-icon ${className}`} aria-hidden="true">
      {getWeatherSymbol(weather, night)}
    </span>
  );
}
