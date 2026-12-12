import { describe, expect, it } from "vitest";
import { matchSkills } from "@/lib/matching/skillMatch";

describe("matchSkills", () => {
  it("scores 100 when every skill is present", () => {
    expect(matchSkills(["JS", "React"], ["javascript", "react"]).score).toBe(100);
  });
  it("weights required skills double", () => {
    // required: a (have), b (missing) => 2 of 4 weight; optional: c (have) => +1 of 5
    const r = matchSkills(["a", "c"], ["a", "b"], ["c"]);
    expect(r.score).toBe(60);
    expect(r.missingRequired).toEqual(["b"]);
  });
  it("returns 0 with no job skills", () => {
    expect(matchSkills(["a"], []).score).toBe(0);
  });
});
