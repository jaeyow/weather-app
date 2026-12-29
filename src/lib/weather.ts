export const celsiusToFahrenheit = (celsius: number): number =>
  celsius * (9 / 5) + 32;

export const fahrenheitToCelsius = (fahrenheit: number): number =>
  (fahrenheit - 32) * (5 / 9);

const WEATHER_CODE_DESCRIPTIONS: Record<number, string> = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  56: "Light freezing drizzle",
  57: "Dense freezing drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  66: "Light freezing rain",
  67: "Heavy freezing rain",
  71: "Slight snow fall",
  73: "Moderate snow fall",
  75: "Heavy snow fall",
  77: "Snow grains",
  80: "Slight rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  85: "Slight snow showers",
  86: "Heavy snow showers",
  95: "Thunderstorm",
  96: "Thunderstorm with slight hail",
  99: "Thunderstorm with heavy hail",
};

export const weatherCodeToDescription = (code: number): string =>
  WEATHER_CODE_DESCRIPTIONS[code] ?? "Unknown";

export interface CurrentConditions {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
}

export interface DailyForecast {
  date: string;
  high: number;
  low: number;
  weatherCode: number;
  precipitationProbability: number;
  sunrise: string;
  sunset: string;
}

export interface HourlyForecast {
  time: string;
  temperature: number;
  weatherCode: number;
  precipitationProbability: number;
}

export interface ForecastData {
  current: CurrentConditions;
  daily: DailyForecast[];
  hourly: HourlyForecast[];
  currentTime: string;
}

export const selectNextHours = (
  hourly: HourlyForecast[],
  currentTime: string,
  count = 24,
): HourlyForecast[] => {
  const currentHour = currentTime.slice(0, 13);
  const startIndex = hourly.findIndex((hour) => hour.time >= currentHour);
  if (startIndex === -1) return hourly.slice(0, count);
  return hourly.slice(startIndex, startIndex + count);
};

export const selectDailyForecast = (
  daily: DailyForecast[],
  count = 7,
): DailyForecast[] => daily.slice(0, count);

export const formatHour = (isoTime: string): string => {
  const hour = Number(isoTime.slice(11, 13));
  return `${hour}:00`;
};

export const formatDay = (isoDate: string): string => {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return date.toLocaleDateString("en-GB", {
    weekday: "short",
    timeZone: "UTC",
  });
};

export const formatSunTime = (isoDatetime: string): string => {
  const hour24 = Number(isoDatetime.slice(11, 13));
  const minutes = isoDatetime.slice(14, 16);
  const suffix = hour24 < 12 ? "am" : "pm";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${minutes} ${suffix}`;
};

const WEATHER_CODE_SEVERITY = (code: number): number => {
  if (code <= 3) return 0;
  if (code === 45 || code === 48) return 1;
  if (
    (code >= 51 && code <= 67) ||
    (code >= 80 && code <= 82)
  ) {
    return 2;
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 3;
  if (code >= 95) return 4;
  return 2;
};

export const pickBestDay = (
  daily: DailyForecast[],
): DailyForecast | undefined => {
  if (daily.length === 0) return undefined;
  return daily.reduce((best, day) => {
    const bestSeverity = WEATHER_CODE_SEVERITY(best.weatherCode);
    const daySeverity = WEATHER_CODE_SEVERITY(day.weatherCode);
    if (daySeverity !== bestSeverity) {
      return daySeverity < bestSeverity ? day : best;
    }
    const bestSpread = best.high - best.low;
    const daySpread = day.high - day.low;
    if (daySpread !== bestSpread) {
      return daySpread < bestSpread ? day : best;
    }
    return day.date < best.date ? day : best;
  });
};

export const themeForConditions = (
  weatherCode: number,
  isDaytime: boolean,
): string => {
  if (weatherCode >= 95) return "bg-slate-300";
  if (
    (weatherCode >= 51 && weatherCode <= 67) ||
    (weatherCode >= 80 && weatherCode <= 82)
  ) {
    return "bg-slate-200";
  }
  if (
    (weatherCode >= 71 && weatherCode <= 77) ||
    weatherCode === 85 ||
    weatherCode === 86
  ) {
    return "bg-slate-100";
  }
  return isDaytime ? "bg-sky-50" : "bg-slate-100";
};