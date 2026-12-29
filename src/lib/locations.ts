export interface City {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
}

export const POPULAR_CITIES: City[] = [
  { name: "London", country: "United Kingdom", latitude: 51.5074, longitude: -0.1278 },
  { name: "New York", country: "United States", latitude: 40.7128, longitude: -74.006 },
  { name: "Honolulu", country: "United States", latitude: 21.3069, longitude: -157.8583 },
  { name: "Tokyo", country: "Japan", latitude: 35.6762, longitude: 139.6503 },
  { name: "Paris", country: "France", latitude: 48.8566, longitude: 2.3522 },
  { name: "Berlin", country: "Germany", latitude: 52.52, longitude: 13.405 },
  { name: "Madrid", country: "Spain", latitude: 40.4168, longitude: -3.7038 },
  { name: "Rome", country: "Italy", latitude: 41.9028, longitude: 12.4964 },
  { name: "Sydney", country: "Australia", latitude: -33.8688, longitude: 151.2093 },
  { name: "Toronto", country: "Canada", latitude: 43.6532, longitude: -79.3832 },
  { name: "Singapore", country: "Singapore", latitude: 1.3521, longitude: 103.8198 },
  { name: "Dubai", country: "United Arab Emirates", latitude: 25.2048, longitude: 55.2708 },
  { name: "Mumbai", country: "India", latitude: 19.076, longitude: 72.8777 },
];

export const DEFAULT_CITY = POPULAR_CITIES[0];

export interface LocationParam {
  lat: number;
  lon: number;
  name?: string;
}

const LATITUDE_RANGE = 90;
const LONGITUDE_RANGE = 180;

export const isValidLatitude = (value: number): boolean =>
  Number.isFinite(value) && Math.abs(value) <= LATITUDE_RANGE;

export const isValidLongitude = (value: number): boolean =>
  Number.isFinite(value) && Math.abs(value) <= LONGITUDE_RANGE;

export const isValidCoordinates = (
  latitude: number,
  longitude: number,
): boolean => isValidLatitude(latitude) && isValidLongitude(longitude);

export const parseLocationParam = (
  raw: string | undefined,
): LocationParam | null => {
  if (!raw) return null;
  const parts = raw.split(",");
  if (parts.length < 2) return null;
  const lat = Number(parts[0]);
  const lon = Number(parts[1]);
  if (!isValidCoordinates(lat, lon)) return null;
  const name = parts.slice(2).join(",").trim();
  return { lat, lon, name: name || undefined };
};

export const isValidCityName = (input: string): boolean => {
  const trimmed = input.trim();
  return trimmed.length >= 2 && trimmed.length <= 100;
};

export const findCityByName = (
  input: string,
  cities: City[] = POPULAR_CITIES,
): City | null => {
  const trimmed = input.trim().toLowerCase();
  if (!trimmed) return null;
  return (
    cities.find(
      (city) =>
        city.name.toLowerCase() === trimmed ||
        `${city.name}, ${city.country}`.toLowerCase() === trimmed,
    ) ?? null
  );
};