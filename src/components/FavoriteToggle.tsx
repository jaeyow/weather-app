"use client";

import { useFavorites } from "./FavoritesProvider";
import type { City } from "@/lib/locations";

export default function FavoriteToggle({ city }: { city: City }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(city);

  return (
    <button
      type="button"
      aria-pressed={favorite}
      aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
      onClick={() => toggleFavorite(city)}
      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-lg hover:bg-slate-100"
    >
      {favorite ? "★" : "☆"}
    </button>
  );
}