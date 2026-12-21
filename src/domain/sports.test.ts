import { describe, expect, it } from "vitest";
import { SPORT_KEYS, hasLeague } from "./sports";

describe("hasLeague", () => {
  it("is true only for football", () => {
    expect(SPORT_KEYS.filter((key) => hasLeague(key))).toEqual(["football"]);
  });

  it("is false for sports that have finders but no league table", () => {
    // Padel (LTA) and motorsport (Motorsport UK) have finders, which used to
    // give them a football League tab and league settings.
    expect(hasLeague("padel")).toBe(false);
    expect(hasLeague("motorsport")).toBe(false);
    expect(hasLeague("golf")).toBe(false);
    expect(hasLeague("gym")).toBe(false);
  });

  it("is false for an unknown sport key", () => {
    expect(hasLeague("")).toBe(false);
    expect(hasLeague("tennis")).toBe(false);
  });
});
