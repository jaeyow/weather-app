import WeatherIcon from "./WeatherIcon";
import { useTemperatureUnit } from "./UnitProvider";
import { formatTemperature } from "@/lib/units";
import {
  formatDay,
  formatHour,
  selectDailyForecast,
  selectNextHours,
  weatherCodeToDescription,
  type CurrentConditions,
  type DailyForecast,
  type HourlyForecast,
} from "@/lib/weather";

interface ForecastData {
  current: CurrentConditions;
  daily: DailyForecast[];
  hourly: HourlyForecast[];
  currentTime: string;
}

export default function ForecastPanels({ data }: { data: ForecastData }) {
  const { current, daily, hourly, currentTime } = data;
  const { unit } = useTemperatureUnit();
  const nextHours = selectNextHours(hourly, currentTime, 24);
  const forecastDays = selectDailyForecast(daily, 7);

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

      <section aria-label="7-day forecast">
        <h2 className="mb-3 text-lg font-semibold">7-day forecast</h2>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {forecastDays.map((day) => (
            <li
              key={day.date}
              className="flex flex-col items-center gap-1 rounded-xl border border-slate-200 bg-white p-3"
            >
              <span className="text-sm font-medium">{formatDay(day.date)}</span>
              <WeatherIcon code={day.weatherCode} className="text-2xl" />
              <span className="text-sm">
                <span className="font-semibold">
                  {formatTemperature(day.high, unit)}
                </span>{" "}
                <span className="text-slate-500">
                  {formatTemperature(day.low, unit)}
                </span>
              </span>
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
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}