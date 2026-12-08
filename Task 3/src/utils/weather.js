export function roundTemperature(value) {
  return Math.round(value);
}

export function getLocalDate(timestamp, timezoneOffset = 0) {
  return new Date((timestamp + timezoneOffset) * 1000);
}

export function getWeatherBackground(current) {
  const condition = current.weather?.[0]?.main?.toLowerCase() || "clear";
  const isNight = current.dt > current.sys.sunset || current.dt < current.sys.sunrise;
  let background = "clear";

  if (condition.includes("thunder")) {
    background = "storm";
  } else if (condition.includes("rain") || condition.includes("drizzle")) {
    background = "rain";
  } else if (condition.includes("cloud") || !condition.includes("clear")) {
    background = "clouds";
  }

  return isNight ? `${background}-night` : background;
}

export function getWeatherSymbol(weather, isNight = false) {
  const condition = weather?.main?.toLowerCase() || "";

  if (condition.includes("thunder")) return "⚡";
  if (condition.includes("rain") || condition.includes("drizzle")) return "☂";
  if (condition.includes("snow")) return "❄";
  if (["mist", "fog", "haze", "smoke", "dust", "sand", "ash"].some((word) => condition.includes(word))) {
    return "≋";
  }
  if (condition.includes("cloud")) return "☁";

  return isNight ? "☾" : "☀";
}

export function getDailyForecast(forecast) {
  const days = new Map();
  const timezoneOffset = forecast.city.timezone;

  forecast.list.forEach((entry) => {
    const localDate = getLocalDate(entry.dt, timezoneOffset);
    const key = [
      localDate.getUTCFullYear(),
      localDate.getUTCMonth(),
      localDate.getUTCDate(),
    ].join("-");

    if (!days.has(key)) days.set(key, []);
    days.get(key).push(entry);
  });

  return [...days.values()].slice(0, 5).map((entries, index) => {
    const noonForecast = entries.reduce((closest, entry) => {
      const hour = getLocalDate(entry.dt, timezoneOffset).getUTCHours();
      const closestHour = getLocalDate(closest.dt, timezoneOffset).getUTCHours();
      return Math.abs(hour - 12) < Math.abs(closestHour - 12) ? entry : closest;
    }, entries[0]);
    const localDate = getLocalDate(noonForecast.dt, timezoneOffset);

    return {
      id: `${noonForecast.dt}-${index}`,
      label: index === 0
        ? "Today"
        : new Intl.DateTimeFormat(undefined, {
            weekday: "short",
            timeZone: "UTC",
          }).format(localDate),
      high: Math.max(...entries.map((entry) => entry.main.temp_max)),
      low: Math.min(...entries.map((entry) => entry.main.temp_min)),
      weather: noonForecast.weather?.[0],
      icon: noonForecast.weather?.[0]?.icon || "01d",
    };
  });
}

export function getTodayHighLow(current, forecast) {
  const offset = current.timezone;
  const currentDate = getLocalDate(current.dt, offset);
  const today = forecast.list.filter((entry) => {
    const forecastDate = getLocalDate(entry.dt, offset);
    return currentDate.getUTCFullYear() === forecastDate.getUTCFullYear()
      && currentDate.getUTCMonth() === forecastDate.getUTCMonth()
      && currentDate.getUTCDate() === forecastDate.getUTCDate();
  });

  if (!today.length) {
    return { high: current.main.temp_max, low: current.main.temp_min };
  }

  return {
    high: Math.max(...today.map((entry) => entry.main.temp_max)),
    low: Math.min(...today.map((entry) => entry.main.temp_min)),
  };
}
