import { describe, expect, it } from "vitest";
import { profileCompletion } from "@/lib/profile";
import { countByStatus } from "@/lib/applications";

describe("profileCompletion", () => {
  it("is 0 for an empty profile", () => {
    expect(profileCompletion({ full_name: "", skills: [] })).toBe(0);
  });
  it("counts filled fields, including skills lists", () => {
    // 3 of 12 fields filled = 25%
    expect(profileCompletion({ full_name: "A", cgpa: 8.1, skills: ["React"], college: " " })).toBe(25);
  });
});

describe("countByStatus", () => {
  it("counts each status", () => {
    const c = countByStatus([{ status: "applied" }, { status: "applied" }, { status: "selected" }]);
    expect(c.applied).toBe(2);
    expect(c.selected).toBe(1);
    expect(c.rejected).toBe(0);
  });
});
