import { describe, expect, it } from "vitest";
import {
  DEFAULT_CITY,
  POPULAR_CITIES,
  findCityByName,
  isValidCityName,
  isValidCoordinates,
  isValidLatitude,
  isValidLongitude,
  parseLocationParam,
} from "./locations";

describe("POPULAR_CITIES", () => {
  it("lists at least 12 cities with valid coordinates", () => {
    expect(POPULAR_CITIES.length).toBeGreaterThanOrEqual(12);
    for (const city of POPULAR_CITIES) {
      expect(isValidCoordinates(city.latitude, city.longitude)).toBe(true);
      expect(city.name.length).toBeGreaterThan(0);
    }
  });

  it("has London as the default city", () => {
    expect(DEFAULT_CITY.name).toBe("London");
  });
});

describe("isValidLatitude / isValidLongitude", () => {
  it("accepts values within range", () => {
    expect(isValidLatitude(0)).toBe(true);
    expect(isValidLatitude(90)).toBe(true);
    expect(isValidLatitude(-90)).toBe(true);
    expect(isValidLongitude(180)).toBe(true);
    expect(isValidLongitude(-180)).toBe(true);
  });

  it("rejects out-of-range values", () => {
    expect(isValidLatitude(90.1)).toBe(false);
    expect(isValidLatitude(-91)).toBe(false);
    expect(isValidLongitude(181)).toBe(false);
  });

  it("rejects non-finite values", () => {
    expect(isValidLatitude(NaN)).toBe(false);
    expect(isValidLongitude(Infinity)).toBe(false);
  });
});

describe("isValidCoordinates", () => {
  it("requires both coordinates to be valid", () => {
    expect(isValidCoordinates(51.5, -0.1)).toBe(true);
    expect(isValidCoordinates(51.5, 200)).toBe(false);
    expect(isValidCoordinates(95, -0.1)).toBe(false);
  });
});

describe("parseLocationParam", () => {
  it("parses coordinates only", () => {
    expect(parseLocationParam("51.5074,-0.1278")).toEqual({
      lat: 51.5074,
      lon: -0.1278,
      name: undefined,
    });
  });

  it("parses coordinates with a name", () => {
    expect(parseLocationParam("51.5074,-0.1278,London")).toEqual({
      lat: 51.5074,
      lon: -0.1278,
      name: "London",
    });
  });

  it("returns null for missing input", () => {
    expect(parseLocationParam(undefined)).toBeNull();
    expect(parseLocationParam("")).toBeNull();
  });

  it("returns null for malformed input", () => {
    expect(parseLocationParam("51.5074")).toBeNull();
    expect(parseLocationParam("abc,def")).toBeNull();
    expect(parseLocationParam("999,0")).toBeNull();
    expect(parseLocationParam("0,999")).toBeNull();
  });
});

describe("isValidCityName", () => {
  it("accepts reasonable names", () => {
    expect(isValidCityName("Paris")).toBe(true);
    expect(isValidCityName("  New York  ")).toBe(true);
  });

  it("rejects empty or too-short input", () => {
    expect(isValidCityName("")).toBe(false);
    expect(isValidCityName("   ")).toBe(false);
    expect(isValidCityName("P")).toBe(false);
  });

  it("rejects overly long input", () => {
    expect(isValidCityName("a".repeat(101))).toBe(false);
  });
});

describe("findCityByName", () => {
  it("finds a city by name, case-insensitively", () => {
    expect(findCityByName("london")?.name).toBe("London");
    expect(findCityByName("  TOKYO ")?.name).toBe("Tokyo");
  });

  it("finds a city by 'Name, Country'", () => {
    expect(findCityByName("Berlin, Germany")?.name).toBe("Berlin");
  });

  it("returns null for unknown or empty names", () => {
    expect(findCityByName("Atlantis")).toBeNull();
    expect(findCityByName("")).toBeNull();
  });
});