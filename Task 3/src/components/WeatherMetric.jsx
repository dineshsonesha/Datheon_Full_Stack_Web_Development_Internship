const METRIC_ICONS = {
  humidity: "◉",
  wind: "➤",
  pressure: "◉",
  visibility: "◎",
};

export default function WeatherMetric({ type, label, value }) {
  return (
    <article className={`metric metric-${type}`}>
      <span className="metric-icon" aria-hidden="true">
        {METRIC_ICONS[type]}
      </span>
      <div>
        <small>{label}</small>
        <strong>{value}</strong>
      </div>
    </article>
  );
}
