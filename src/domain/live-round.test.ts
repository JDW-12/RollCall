import { describe, expect, it } from "vitest";
import { liveRoundAdvance } from "./live-round";

describe("liveRoundAdvance", () => {
  it("saves par and moves on when a mid-round hole has no score", () => {
    expect(liveRoundAdvance(null, 4, 18, 4)).toEqual({ kind: "save-par-next", label: "Par 4, next" });
  });

  it("moves on when a mid-round hole has a score", () => {
    expect(liveRoundAdvance(5, 4, 18, 4)).toEqual({ kind: "next", label: "Next hole" });
  });

  it("finishes from the last hole when a score is entered", () => {
    expect(liveRoundAdvance(4, 17, 18, 4)).toEqual({ kind: "finish", label: "Last hole done" });
  });

  it("saves par then finishes from the last hole with no score", () => {
    expect(liveRoundAdvance(null, 17, 18, 5)).toEqual({ kind: "save-par-finish", label: "Par 5, finish" });
  });

  it("treats a one-hole round as the last hole", () => {
    expect(liveRoundAdvance(null, 0, 1, 3).kind).toBe("save-par-finish");
    expect(liveRoundAdvance(3, 0, 1, 3).kind).toBe("finish");
  });
});
