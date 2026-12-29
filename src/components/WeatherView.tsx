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
import { themeForConditions } from "@/lib/weather";
import type { City } from "@/lib/locations";
import type { ForecastData } from "@/lib/weather";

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

  const today = forecast.daily[0];
  const isDaytime =
    today !== undefined &&
    forecast.currentTime.slice(11, 16) >= today.sunrise.slice(11, 16) &&
    forecast.currentTime.slice(11, 16) < today.sunset.slice(11, 16);
  const theme = themeForConditions(forecast.current.weatherCode, isDaytime);

  const handleSelect = useCallback(
    (next: City) => {
      const params = new URLSearchParams(searchParams);
      params.set("loc", `${next.latitude},${next.longitude},${next.name}`);
      router.push(`/?${params.toString()}`);
    },
    [router, searchParams],
  );

  return (
    <main
      className={`flex min-h-screen flex-col items-center gap-8 p-8 transition-colors ${theme}`}
    >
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