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
}

export interface HourlyForecast {
  time: string;
  temperature: number;
  weatherCode: number;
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