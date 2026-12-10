import { describe, expect, it } from "vitest";
import { pickLastMeaningful, type ActivityRow } from "@/lib/activity";

const row = (type: ActivityRow["type"], id: string): ActivityRow => ({
  id, type, description: null, created_at: "2026-01-01T00:00:00Z",
});

describe("pickLastMeaningful", () => {
  it("skips sign-ins and returns the newest real activity", () => {
    const rows = [row("signed_in", "1"), row("resume_analyzed", "2"), row("jobs_searched", "3")];
    expect(pickLastMeaningful(rows)?.id).toBe("2");
  });
  it("returns null when the user only signed in", () => {
    expect(pickLastMeaningful([row("signed_in", "1")])).toBeNull();
  });
});
