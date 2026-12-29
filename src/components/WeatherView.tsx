"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import LocationPicker from "./LocationPicker";
import ForecastPanels from "./ForecastPanels";
import WeatherIcon from "./WeatherIcon";
import UnitToggle from "./UnitToggle";
import FavoriteToggle from "./FavoriteToggle";
import FavoritesList from "./FavoritesList";
import Disclaimer from "./Disclaimer";
import { useTemperatureUnit } from "./UnitProvider";
import { formatTemperature } from "@/lib/units";
import type { City } from "@/lib/locations";
import type {
  CurrentConditions,
  DailyForecast,
  HourlyForecast,
} from "@/lib/weather";

interface ForecastData {
  current: CurrentConditions;
  daily: DailyForecast[];
  hourly: HourlyForecast[];
  currentTime: string;
}

interface WeatherViewProps {
  city: City;
  forecast: ForecastData;
  description: string;
}

export default function WeatherView({
  city,
  forecast,
  description,
}: WeatherViewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { unit } = useTemperatureUnit();

  const handleSelect = useCallback(
    (next: City) => {
      const params = new URLSearchParams(searchParams);
      params.set("loc", `${next.latitude},${next.longitude},${next.name}`);
      router.push(`/?${params.toString()}`);
    },
    [router, searchParams],
  );

  return (
    <main className="flex min-h-screen flex-col items-center gap-8 p-8">
      <section className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-3xl font-bold">
          {city.name}
          {city.country ? `, ${city.country}` : ""}
        </h1>
        <div className="flex items-center gap-3">
          <WeatherIcon
            code={forecast.current.weatherCode}
            className="text-5xl"
          />
          <p className="text-6xl font-semibold">
            {formatTemperature(forecast.current.temperature, unit)}
          </p>
        </div>
        <p className="text-xl text-slate-600">{description}</p>
        <div className="flex items-center gap-3">
          <UnitToggle />
          <FavoriteToggle city={city} />
        </div>
      </section>
      <FavoritesList />
      <ForecastPanels data={forecast} />
      <LocationPicker current={city} onSelect={handleSelect} />
      <Disclaimer />
    </main>
  );
}