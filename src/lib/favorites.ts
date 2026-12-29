import type { City } from "./locations";

export const FAVORITES_STORAGE_KEY = "weather-app:favorites";

export const favoriteId = (city: Pick<City, "latitude" | "longitude">): string =>
  `${city.latitude},${city.longitude}`;

export const parseFavorites = (raw: string | null): City[] => {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isCity);
  } catch {
    return [];
  }
};

export const serializeFavorites = (favorites: City[]): string =>
  JSON.stringify(favorites);

export const isFavorite = (
  favorites: City[],
  city: Pick<City, "latitude" | "longitude" | "name">,
): boolean => favorites.some((fav) => favoriteId(fav) === favoriteId(city));

export const toggleFavorite = (
  favorites: City[],
  city: City,
): City[] =>
  isFavorite(favorites, city)
    ? favorites.filter((fav) => favoriteId(fav) !== favoriteId(city))
    : [...favorites, city];

const isCity = (value: unknown): value is City => {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.name === "string" &&
    typeof candidate.country === "string" &&
    typeof candidate.latitude === "number" &&
    Number.isFinite(candidate.latitude) &&
    Math.abs(candidate.latitude) <= 90 &&
    typeof candidate.longitude === "number" &&
    Number.isFinite(candidate.longitude) &&
    Math.abs(candidate.longitude) <= 180
  );
};