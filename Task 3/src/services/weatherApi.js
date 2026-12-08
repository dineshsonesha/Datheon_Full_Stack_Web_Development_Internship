const API_BASE = "https://api.openweathermap.org/data/2.5";

function getApiKey() {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
  if (!apiKey) {
    throw new Error("Missing OpenWeatherMap API key. Add it to Task 3/.env.local.");
  }
  return apiKey;
}

async function fetchJson(url, signal) {
  const response = await fetch(url, { signal });
  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(payload.message || "Weather data could not be loaded.");
    error.status = response.status;
    throw error;
  }

  return payload;
}

export async function getWeatherForCity(city, signal) {
  const query = new URLSearchParams({
    q: city.trim(),
    units: "metric",
    appid: getApiKey(),
  });
  const currentUrl = `${API_BASE}/weather?${query}`;
  const forecastUrl = `${API_BASE}/forecast?${query}`;

  const [current, forecast] = await Promise.all([
    fetchJson(currentUrl, signal),
    fetchJson(forecastUrl, signal),
  ]);

  return { current, forecast };
}
