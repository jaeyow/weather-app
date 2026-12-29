import { describe, expect, it } from "vitest";
import {
  formatTemperature,
  isValidTemperatureUnit,
  type TemperatureUnit,
} from "./units";
import { celsiusToFahrenheit } from "./weather";

describe("formatTemperature", () => {
  it("formats Celsius with rounding", () => {
    expect(formatTemperature(8.6, "C")).toBe("9°C");
    expect(formatTemperature(-4.4, "C")).toBe("-4°C");
  });

  it("formats Fahrenheit with rounding", () => {
    expect(formatTemperature(0, "F")).toBe("32°F");
    expect(formatTemperature(100, "F")).toBe("212°F");
    expect(formatTemperature(8.6, "F")).toBe("47°F");
  });

  it("matches celsiusToFahrenheit for the same value", () => {
    for (const c of [-20, -5, 0, 12.3, 25, 40]) {
      const f = celsiusToFahrenheit(c);
      expect(formatTemperature(c, "F")).toBe(`${Math.round(f)}°F`);
    }
  });

  it("accepts both unit values", () => {
    const units: TemperatureUnit[] = ["C", "F"];
    for (const unit of units) {
      expect(formatTemperature(20, unit)).toMatch(/°[CF]$/);
    }
  });
});

describe("isValidTemperatureUnit", () => {
  it("accepts C and F", () => {
    expect(isValidTemperatureUnit("C")).toBe(true);
    expect(isValidTemperatureUnit("F")).toBe(true);
  });

  it("rejects anything else", () => {
    expect(isValidTemperatureUnit("K")).toBe(false);
    expect(isValidTemperatureUnit("c")).toBe(false);
    expect(isValidTemperatureUnit("")).toBe(false);
  });
});