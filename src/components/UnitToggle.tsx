"use client";

import { useTemperatureUnit } from "./UnitProvider";

export default function UnitToggle() {
  const { unit, setUnit } = useTemperatureUnit();

  return (
    <div
      role="group"
      aria-label="Temperature unit"
      className="inline-flex overflow-hidden rounded-lg border border-slate-300"
    >
      {(["C", "F"] as const).map((value) => (
        <button
          key={value}
          type="button"
          aria-pressed={unit === value}
          onClick={() => setUnit(value)}
          className={`px-4 py-1.5 text-sm font-medium ${
            unit === value
              ? "bg-slate-900 text-white"
              : "bg-white text-slate-700 hover:bg-slate-100"
          }`}
        >
          °{value}
        </button>
      ))}
    </div>
  );
}