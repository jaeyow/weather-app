export type TemperatureUnit = "C" | "F";

export const STORAGE_KEY = "weather-app:unit";

export const formatTemperature = (
  celsius: number,
  unit: TemperatureUnit,
): string => {
  const value = unit === "C" ? celsius : celsius * (9 / 5) + 32;
  return `${Math.round(value)}°${unit}`;
};

export const isValidTemperatureUnit = (value: string): value is TemperatureUnit =>
  value === "C" || value === "F";