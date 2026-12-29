"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { STORAGE_KEY, isValidTemperatureUnit, type TemperatureUnit } from "@/lib/units";

const readStoredUnit = (): TemperatureUnit => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && isValidTemperatureUnit(stored)) {
      return stored;
    }
  } catch {
    // localStorage unavailable (e.g. private mode); keep default
  }
  return "C";
};

interface UnitContextValue {
  unit: TemperatureUnit;
  setUnit: (unit: TemperatureUnit) => void;
}

const UnitContext = createContext<UnitContextValue | null>(null);

export function UnitProvider({ children }: { children: ReactNode }) {
  const [unit, setUnitState] = useState<TemperatureUnit>(readStoredUnit);

  const setUnit = useCallback((next: TemperatureUnit) => {
    setUnitState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // persistence is best-effort
    }
  }, []);

  return (
    <UnitContext.Provider value={{ unit, setUnit }}>{children}</UnitContext.Provider>
  );
}

export function useTemperatureUnit(): UnitContextValue {
  const context = useContext(UnitContext);
  if (!context) {
    throw new Error("useTemperatureUnit must be used within UnitProvider");
  }
  return context;
}