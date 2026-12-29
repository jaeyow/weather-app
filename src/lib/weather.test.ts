import { describe, expect, it } from "vitest";
import {
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  formatDay,
  formatHour,
  formatSunTime,
  pickBestDay,
  selectDailyForecast,
  selectNextHours,
  themeForConditions,
  weatherCodeToDescription,
  type DailyForecast,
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
      precipitationProbability: 0,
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
    precipitationProbability: 0,
    sunrise: "2026-12-28T07:00",
    sunset: "2026-12-28T16:00",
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

describe("formatSunTime", () => {
  it("formats a morning time as 12-hour am", () => {
    expect(formatSunTime("2026-12-28T07:15")).toBe("7:15 am");
  });

  it("formats midday as 12 pm", () => {
    expect(formatSunTime("2026-12-28T12:00")).toBe("12:00 pm");
  });

  it("formats an afternoon time as pm", () => {
    expect(formatSunTime("2026-12-28T16:45")).toBe("4:45 pm");
  });

  it("formats midnight-adjacent times correctly", () => {
    expect(formatSunTime("2026-12-28T00:05")).toBe("12:05 am");
    expect(formatSunTime("2026-12-28T23:30")).toBe("11:30 pm");
  });
});

const makeDay = (overrides: Partial<DailyForecast>): DailyForecast => ({
  date: "2026-12-28",
  high: 10,
  low: 4,
  weatherCode: 0,
  precipitationProbability: 0,
  sunrise: "2026-12-28T07:00",
  sunset: "2026-12-28T16:00",
  ...overrides,
});

describe("pickBestDay", () => {
  it("prefers a clear day over a rainy day", () => {
    const rainy = makeDay({ date: "2026-12-28", weatherCode: 63 });
    const clear = makeDay({ date: "2026-12-29", weatherCode: 0 });
    expect(pickBestDay([rainy, clear])).toBe(clear);
  });

  it("prefers clear over fog over drizzle over snow over thunderstorm", () => {
    const days = [
      makeDay({ date: "2026-12-28", weatherCode: 95 }),
      makeDay({ date: "2026-12-29", weatherCode: 71 }),
      makeDay({ date: "2026-12-30", weatherCode: 51 }),
      makeDay({ date: "2026-12-31", weatherCode: 45 }),
      makeDay({ date: "2027-01-01", weatherCode: 0 }),
    ];
    expect(pickBestDay(days)?.date).toBe("2027-01-01");
  });

  it("breaks severity ties by smaller temperature spread", () => {
    const wide = makeDay({ date: "2026-12-28", high: 20, low: 0 });
    const narrow = makeDay({ date: "2026-12-29", high: 12, low: 8 });
    expect(pickBestDay([wide, narrow])).toBe(narrow);
  });

  it("breaks full ties by earliest date", () => {
    const later = makeDay({ date: "2026-12-29" });
    const earlier = makeDay({ date: "2026-12-28" });
    expect(pickBestDay([later, earlier])).toBe(earlier);
  });

  it("returns the single day for a one-day list", () => {
    const only = makeDay({});
    expect(pickBestDay([only])).toBe(only);
  });

  it("returns undefined for an empty list", () => {
    expect(pickBestDay([])).toBeUndefined();
  });
});

describe("themeForConditions", () => {
  it("returns distinct light themes for clear day and clear night", () => {
    expect(themeForConditions(0, true)).toBe("bg-sky-50");
    expect(themeForConditions(0, false)).toBe("bg-slate-100");
  });

  it("returns a rain theme", () => {
    expect(themeForConditions(61, true)).toBe("bg-slate-200");
  });

  it("returns a snow theme", () => {
    expect(themeForConditions(73, false)).toBe("bg-slate-100");
  });

  it("returns a thunderstorm theme", () => {
    expect(themeForConditions(95, true)).toBe("bg-slate-300");
  });

  it("falls back to the clear theme for unknown codes", () => {
    expect(themeForConditions(42, true)).toBe(themeForConditions(0, true));
  });
});