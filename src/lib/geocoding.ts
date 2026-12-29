import { isValidCityName, type City } from "./locations";

interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
}

interface GeocodingResponse {
  results?: GeocodingResult[];
}

export class InvalidLocationError extends Error {
  constructor(message = "Please enter a location name of at least 2 characters.") {
    super(message);
    this.name = "InvalidLocationError";
  }
}

export async function searchLocations(query: string): Promise<City[]> {
  if (!isValidCityName(query)) {
    throw new InvalidLocationError();
  }
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    query.trim(),
  )}&count=8&language=en&format=json`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Geocoding request failed: ${res.status}`);
  }
  const data = (await res.json()) as GeocodingResponse;
  return (data.results ?? []).map((result) => ({
    name: result.name,
    country: result.country ?? result.admin1 ?? "",
    latitude: result.latitude,
    longitude: result.longitude,
  }));
}