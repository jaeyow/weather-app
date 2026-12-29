"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useFavorites } from "./FavoritesProvider";
import type { City } from "@/lib/locations";

export default function FavoritesList() {
  const { favorites } = useFavorites();
  const router = useRouter();
  const searchParams = useSearchParams();

  if (favorites.length === 0) return null;

  const openFavorite = (city: City) => {
    const params = new URLSearchParams(searchParams);
    params.set("loc", `${city.latitude},${city.longitude},${city.name}`);
    router.push(`/?${params.toString()}`);
  };

  return (
    <section aria-label="Favorites" className="w-full max-w-md">
      <h2 className="mb-2 text-sm font-medium">Favorites</h2>
      <ul className="flex flex-wrap gap-2">
        {favorites.map((city) => (
          <li key={`${city.latitude},${city.longitude}`}>
            <button
              type="button"
              onClick={() => openFavorite(city)}
              className="rounded-full border border-slate-300 bg-white px-3 py-1 text-sm hover:bg-slate-100"
            >
              ★ {city.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}