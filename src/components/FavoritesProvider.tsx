"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import {
  FAVORITES_STORAGE_KEY,
  isFavorite,
  parseFavorites,
  serializeFavorites,
  toggleFavorite,
} from "@/lib/favorites";
import type { City } from "@/lib/locations";

const readStoredFavorites = (): City[] => {
  try {
    return parseFavorites(localStorage.getItem(FAVORITES_STORAGE_KEY));
  } catch {
    return [];
  }
};

interface FavoritesContextValue {
  favorites: City[];
  isFavorite: (city: City) => boolean;
  toggleFavorite: (city: City) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<City[]>(readStoredFavorites);

  const toggle = useCallback((city: City) => {
    setFavorites((prev) => {
      const next = toggleFavorite(prev, city);
      try {
        localStorage.setItem(FAVORITES_STORAGE_KEY, serializeFavorites(next));
      } catch {
        // persistence is best-effort
      }
      return next;
    });
  }, []);

  const checkFavorite = useCallback(
    (city: City) => isFavorite(favorites, city),
    [favorites],
  );

  return (
    <FavoritesContext.Provider
      value={{ favorites, isFavorite: checkFavorite, toggleFavorite: toggle }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within FavoritesProvider");
  }
  return context;
}