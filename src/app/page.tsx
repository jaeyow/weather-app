import { Suspense } from "react";
import {
  DEFAULT_CITY,
  parseLocationParam,
  type City,
} from "@/lib/locations";
import {
  weatherCodeToDescription,
  type ForecastData,
} from "@/lib/weather";
import WeatherView from "@/components/WeatherView";

interface OpenMeteoResponse {
  current: {
    time: string;
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    weather_code: number;
  };
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weather_code: number[];
    precipitation_probability_max: (number | null)[];
    sunrise: string[];
    sunset: string[];
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    weather_code: number[];
    precipitation_probability: (number | null)[];
  };
}

async function fetchForecast(
  latitude: number,
  longitude: number,
): Promise<ForecastData> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
    "&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code" +
    "&daily=temperature_2m_max,temperature_2m_min,weather_code,precipitation_probability_max,sunrise,sunset" +
    "&hourly=temperature_2m,weather_code,precipitation_probability" +
    "&forecast_days=8&timezone=auto";
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Open-Meteo request failed: ${res.status}`);
  }
  const data = (await res.json()) as OpenMeteoResponse;
  return {
    current: {
      temperature: data.current.temperature_2m,
      feelsLike: data.current.apparent_temperature,
      humidity: data.current.relative_humidity_2m,
      windSpeed: data.current.wind_speed_10m,
      weatherCode: data.current.weather_code,
    },
    daily: data.daily.time.map((date, i) => ({
      date,
      high: data.daily.temperature_2m_max[i],
      low: data.daily.temperature_2m_min[i],
      weatherCode: data.daily.weather_code[i],
      precipitationProbability: data.daily.precipitation_probability_max[i] ?? 0,
      sunrise: data.daily.sunrise[i],
      sunset: data.daily.sunset[i],
    })),
    hourly: data.hourly.time.map((time, i) => ({
      time,
      temperature: data.hourly.temperature_2m[i],
      weatherCode: data.hourly.weather_code[i],
      precipitationProbability: data.hourly.precipitation_probability[i] ?? 0,
    })),
    currentTime: data.current.time,
  };
}

interface PageProps {
  searchParams: Promise<{ loc?: string }>;
}

export default async function Home({ searchParams }: PageProps) {
  const { loc } = await searchParams;
  const parsed = parseLocationParam(loc);
  const city: City = parsed
    ? {
        name: parsed.name ?? `${parsed.lat},${parsed.lon}`,
        country: "",
        latitude: parsed.lat,
        longitude: parsed.lon,
      }
    : DEFAULT_CITY;

  const forecast = await fetchForecast(city.latitude, city.longitude);

  return (
    <Suspense>
      <WeatherView
        city={city}
        forecast={forecast}
        description={weatherCodeToDescription(forecast.current.weatherCode)}
      />
    </Suspense>
  );
}
