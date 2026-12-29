"use client";

import { useEffect, useRef, useState } from "react";
import {
  POPULAR_CITIES,
  findCityByName,
  isValidCityName,
  type City,
} from "@/lib/locations";
import { InvalidLocationError, searchLocations } from "@/lib/geocoding";

interface LocationPickerProps {
  current: City;
  onSelect: (city: City) => void;
}

export default function LocationPicker({
  current,
  onSelect,
}: LocationPickerProps) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<City[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setError(null);
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (!value.trim()) {
      setSuggestions([]);
      setSearching(false);
      return;
    }
    if (!isValidCityName(value)) {
      setSuggestions([]);
      return;
    }

    setSearching(true);
    debounceRef.current = setTimeout(async () => {
      try {
        const results = await searchLocations(value);
        setSuggestions(results);
        setError(
          results.length === 0
            ? "No locations found. Try a different name."
            : null,
        );
      } catch (err) {
        setError(
          err instanceof InvalidLocationError
            ? err.message
            : "Location search failed. Please try again.",
        );
        setSuggestions([]);
      } finally {
        setSearching(false);
      }
    }, 300);
  };

  const handleDropdownChange = (value: string) => {
    if (!value) return;
    const [lat, lon] = value.split("|").map(Number);
    const city = POPULAR_CITIES.find(
      (c) => c.latitude === lat && c.longitude === lon,
    );
    if (city) {
      onSelect(city);
      setQuery("");
      setSuggestions([]);
      setError(null);
    }
  };

  const handleSuggestionSelect = (city: City) => {
    onSelect(city);
    setQuery("");
    setSuggestions([]);
    setError(null);
  };

  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const city = findCityByName(query);
    if (city) {
      handleSuggestionSelect(city);
      return;
    }
    if (!isValidCityName(query)) {
      setError("Please enter a location name of at least 2 characters.");
      return;
    }
    if (suggestions.length > 0) {
      handleSuggestionSelect(suggestions[0]);
      return;
    }
    setError("No matching location. Pick a suggestion or a city from the list.");
  };

  const currentInList = POPULAR_CITIES.some(
    (city) =>
      city.latitude === current.latitude && city.longitude === current.longitude,
  );

  return (
    <div className="w-full max-w-md space-y-3">
      <label htmlFor="city-dropdown" className="block text-sm font-medium">
        Popular cities
      </label>
      <select
        id="city-dropdown"
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900"
        value={`${current.latitude}|${current.longitude}`}
        onChange={(event) => handleDropdownChange(event.target.value)}
      >
        {!currentInList && (
          <option value={`${current.latitude}|${current.longitude}`}>
            {current.name}
          </option>
        )}
        {POPULAR_CITIES.map((city) => (
          <option
            key={`${city.name}-${city.latitude}`}
            value={`${city.latitude}|${city.longitude}`}
          >
            {city.name}, {city.country}
          </option>
        ))}
      </select>

      <form onSubmit={handleSearchSubmit} className="space-y-2">
        <label htmlFor="city-search" className="block text-sm font-medium">
          Search any location
        </label>
        <div className="flex gap-2">
          <input
            id="city-search"
            type="text"
            value={query}
            onChange={(event) => handleQueryChange(event.target.value)}
            placeholder="Type a city name…"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400"
            autoComplete="off"
          />
          <button
            type="submit"
            className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-700"
          >
            Go
          </button>
        </div>
      </form>

      {searching && (
        <p className="text-sm text-slate-500" role="status">
          Searching…
        </p>
      )}

      {suggestions.length > 0 && (
        <ul className="divide-y divide-slate-200 rounded-lg border border-slate-300 bg-white">
          {suggestions.map((city) => (
            <li key={`${city.name}-${city.latitude}-${city.longitude}`}>
              <button
                type="button"
                onClick={() => handleSuggestionSelect(city)}
                className="w-full px-3 py-2 text-left hover:bg-slate-100"
              >
                {city.name}
                {city.country ? `, ${city.country}` : ""}
              </button>
            </li>
          ))}
        </ul>
      )}

      {error && (
        <p className="text-sm font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}