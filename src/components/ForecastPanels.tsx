import WeatherIcon from "./WeatherIcon";
import { useTemperatureUnit } from "./UnitProvider";
import { formatTemperature } from "@/lib/units";
import {
  formatDay,
  formatHour,
  formatSunTime,
  pickBestDay,
  selectDailyForecast,
  selectNextHours,
  weatherCodeToDescription,
  type ForecastData,
} from "@/lib/weather";

export default function ForecastPanels({ data }: { data: ForecastData }) {
  const { current, daily, hourly, currentTime } = data;
  const { unit } = useTemperatureUnit();
  const nextHours = selectNextHours(hourly, currentTime, 24);
  const forecastDays = selectDailyForecast(daily, 7);
  const bestDay = pickBestDay(forecastDays);
  const today = daily[0];

  return (
    <div className="w-full max-w-3xl space-y-8">
      <section
        aria-label="Current conditions"
        className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-4"
      >
        <div className="flex flex-col items-center gap-1">
          <span className="text-sm text-slate-500">Feels like</span>
          <span className="text-lg font-semibold">
            {formatTemperature(current.feelsLike, unit)}
          </span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="text-sm text-slate-500">Wind</span>
          <span className="text-lg font-semibold">
            {Math.round(current.windSpeed)} km/h
          </span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="text-sm text-slate-500">Humidity</span>
          <span className="text-lg font-semibold">{current.humidity}%</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="text-sm text-slate-500">Condition</span>
          <span className="text-lg font-semibold">
            {weatherCodeToDescription(current.weatherCode)}
          </span>
        </div>
      </section>

      {today ? (
        <section
          aria-label="Sun times"
          className="flex justify-center gap-8 rounded-xl border border-slate-200 bg-white p-4"
        >
          <div className="flex flex-col items-center gap-1">
            <span className="text-sm text-slate-500">🌅 Sunrise</span>
            <span className="text-lg font-semibold">
              {formatSunTime(today.sunrise)}
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-sm text-slate-500">🌇 Sunset</span>
            <span className="text-lg font-semibold">
              {formatSunTime(today.sunset)}
            </span>
          </div>
        </section>
      ) : null}

      <section aria-label="7-day forecast">
        <h2 className="mb-3 text-lg font-semibold">7-day forecast</h2>
        {bestDay ? (
          <p className="mb-3 text-sm text-slate-600">
            Best day: {formatDay(bestDay.date)} —{" "}
            {weatherCodeToDescription(bestDay.weatherCode)},{" "}
            {formatTemperature(bestDay.high, unit)}/
            {formatTemperature(bestDay.low, unit)}
          </p>
        ) : null}
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {forecastDays.map((day) => (
            <li
              key={day.date}
              className={`flex flex-col items-center gap-1 rounded-xl border bg-white p-3 ${
                bestDay && day.date === bestDay.date
                  ? "border-amber-400 ring-2 ring-amber-400"
                  : "border-slate-200"
              }`}
            >
              <span className="text-sm font-medium">{formatDay(day.date)}</span>
              {bestDay && day.date === bestDay.date ? (
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                  Best day
                </span>
              ) : null}
              <WeatherIcon code={day.weatherCode} className="text-2xl" />
              <span className="text-sm">
                <span className="font-semibold">
                  {formatTemperature(day.high, unit)}
                </span>{" "}
                <span className="text-slate-500">
                  {formatTemperature(day.low, unit)}
                </span>
              </span>
              {day.precipitationProbability > 0 ? (
                <span className="text-xs text-sky-600">
                  💧 {day.precipitationProbability}%
                </span>
              ) : null}
              <span className="text-center text-xs text-slate-500">
                {weatherCodeToDescription(day.weatherCode)}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Hourly forecast">
        <h2 className="mb-3 text-lg font-semibold">Next 24 hours</h2>
        <ul className="flex gap-2 overflow-x-auto pb-2">
          {nextHours.map((hour) => (
            <li
              key={hour.time}
              className="flex min-w-16 flex-col items-center gap-1 rounded-xl border border-slate-200 bg-white p-2"
            >
              <span className="text-xs text-slate-500">
                {formatHour(hour.time)}
              </span>
              <WeatherIcon code={hour.weatherCode} className="text-xl" />
              <span className="text-sm font-semibold">
                {formatTemperature(hour.temperature, unit)}
              </span>
              {hour.precipitationProbability > 0 ? (
                <span className="text-xs text-sky-600">
                  💧 {hour.precipitationProbability}%
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}