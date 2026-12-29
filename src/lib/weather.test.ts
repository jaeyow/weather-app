import { describe, expect, it } from "vitest";
import {
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  formatDay,
  formatHour,
  selectDailyForecast,
  selectNextHours,
  weatherCodeToDescription,
} from "./weather";

describe("celsiusToFahrenheit", () => {
  it("converts the freezing point", () => {
    expect(celsiusToFahrenheit(0)).toBe(32);
  });

  it("converts the boiling point", () => {
    expect(celsiusToFahrenheit(100)).toBe(212);
  });

  it("converts negative temperatures", () => {
    expect(celsiusToFahrenheit(-40)).toBe(-40);
  });

  it("converts typical ambient temperatures", () => {
    expect(celsiusToFahrenheit(20)).toBe(68);
  });
});

describe("fahrenheitToCelsius", () => {
  it("converts the freezing point", () => {
    expect(fahrenheitToCelsius(32)).toBe(0);
  });

  it("converts the boiling point", () => {
    expect(fahrenheitToCelsius(212)).toBe(100);
  });

  it("converts negative temperatures", () => {
    expect(fahrenheitToCelsius(-40)).toBe(-40);
  });

  it("round-trips with celsiusToFahrenheit", () => {
    for (const c of [-30, -5, 0, 12.5, 37, 100]) {
      expect(fahrenheitToCelsius(celsiusToFahrenheit(c))).toBeCloseTo(c);
    }
  });
});

describe("weatherCodeToDescription", () => {
  it("describes clear sky", () => {
    expect(weatherCodeToDescription(0)).toBe("Clear sky");
  });

  it("describes overcast", () => {
    expect(weatherCodeToDescription(3)).toBe("Overcast");
  });

  it("describes rain", () => {
    expect(weatherCodeToDescription(63)).toBe("Moderate rain");
  });

  it("describes snow", () => {
    expect(weatherCodeToDescription(75)).toBe("Heavy snow fall");
  });

  it("describes thunderstorms", () => {
    expect(weatherCodeToDescription(95)).toBe("Thunderstorm");
  });

  it("falls back to Unknown for unrecognized codes", () => {
    expect(weatherCodeToDescription(42)).toBe("Unknown");
  });
});

describe("selectNextHours", () => {
  const hours = Array.from({ length: 48 }, (_, i) => {
    const day = i < 24 ? 28 : 29;
    const hour = i % 24;
    return {
      time: `2026-12-${day}T${String(hour).padStart(2, "0")}:00`,
      temperature: i,
      weatherCode: 0,
    };
  });

  it("starts at the current hour", () => {
    const result = selectNextHours(hours, "2026-12-28T14:30");
    expect(result).toHaveLength(24);
    expect(result[0].time).toBe("2026-12-28T14:00");
  });

  it("returns fewer hours when data runs out", () => {
    const result = selectNextHours(hours.slice(0, 24), "2026-12-28T23:00");
    expect(result).toHaveLength(1);
    expect(result[0].time).toBe("2026-12-28T23:00");
  });

  it("spans into the next day", () => {
    const result = selectNextHours(hours, "2026-12-28T20:00");
    expect(result).toHaveLength(24);
    expect(result[23].time).toBe("2026-12-29T19:00");
  });

  it("falls back to the first hours when current time is beyond data", () => {
    const result = selectNextHours(hours, "2027-01-01T00:00");
    expect(result[0].time).toBe("2026-12-28T00:00");
  });
});

describe("formatHour", () => {
  it("formats an ISO time as hour:00", () => {
    expect(formatHour("2026-12-28T09:00")).toBe("9:00");
    expect(formatHour("2026-12-28T21:00")).toBe("21:00");
  });
});

describe("selectDailyForecast", () => {
  const days = Array.from({ length: 8 }, (_, i) => ({
    date: new Date(Date.UTC(2026, 11, 28 + i)).toISOString().slice(0, 10),
    high: 10 + i,
    low: i,
    weatherCode: 0,
  }));

  it("returns the first 7 days by default", () => {
    const result = selectDailyForecast(days);
    expect(result).toHaveLength(7);
    expect(result[6].date).toBe("2027-01-03");
  });

  it("returns all days when fewer than the count are provided", () => {
    expect(selectDailyForecast(days.slice(0, 3))).toHaveLength(3);
  });
});

describe("formatDay", () => {
  it("formats an ISO date as a short weekday", () => {
    expect(formatDay("2026-12-28")).toBe("Mon");
  });
});