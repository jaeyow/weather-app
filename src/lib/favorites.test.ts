import { describe, expect, it } from "vitest";
import {
  favoriteId,
  isFavorite,
  parseFavorites,
  serializeFavorites,
  toggleFavorite,
} from "./favorites";
import type { City } from "./locations";

const london: City = {
  name: "London",
  country: "United Kingdom",
  latitude: 51.5074,
  longitude: -0.1278,
};
const tokyo: City = {
  name: "Tokyo",
  country: "Japan",
  latitude: 35.6762,
  longitude: 139.6503,
};

describe("favoriteId", () => {
  it("is based on coordinates", () => {
    expect(favoriteId(london)).toBe("51.5074,-0.1278");
  });
});

describe("parseFavorites", () => {
  it("returns empty list for null or invalid JSON", () => {
    expect(parseFavorites(null)).toEqual([]);
    expect(parseFavorites("not json")).toEqual([]);
    expect(parseFavorites('{"a":1}')).toEqual([]);
  });

  it("parses valid cities and drops invalid entries", () => {
    const raw = JSON.stringify([london, { name: "Bad", latitude: 999 }, 42]);
    expect(parseFavorites(raw)).toEqual([london]);
  });

  it("round-trips with serializeFavorites", () => {
    expect(parseFavorites(serializeFavorites([london, tokyo]))).toEqual([
      london,
      tokyo,
    ]);
  });
});

describe("isFavorite", () => {
  it("matches by coordinates, ignoring name casing", () => {
    const favorites = [london];
    expect(isFavorite(favorites, london)).toBe(true);
    expect(
      isFavorite(favorites, { ...london, name: "london" }),
    ).toBe(true);
    expect(isFavorite(favorites, tokyo)).toBe(false);
  });
});

describe("toggleFavorite", () => {
  it("adds when missing and removes when present", () => {
    const added = toggleFavorite([], london);
    expect(added).toEqual([london]);
    const removed = toggleFavorite(added, london);
    expect(removed).toEqual([]);
  });

  it("does not mutate the original list", () => {
    const favorites = [tokyo];
    toggleFavorite(favorites, london);
    expect(favorites).toEqual([tokyo]);
  });
});