import { roundTemperature } from "../utils/weather.js";

export default function ForecastCard({ day, index }) {
  const iconUrl = `https://openweathermap.org/img/wn/${day.icon}@2x.png`;

  return (
    <article className="forecast-card" style={{ animationDelay: `${index * 55}ms` }}>
      <span className="forecast-day">{day.label}</span>
      <img className="forecast-icon" src={iconUrl} alt="" loading="lazy" />
      <span className="forecast-description">
        {day.weather?.description || "—"}
      </span>
      <div className="forecast-temperatures">
        <span>{roundTemperature(day.high)}°</span>
        <span>{roundTemperature(day.low)}°</span>
      </div>
    </article>
  );
}
