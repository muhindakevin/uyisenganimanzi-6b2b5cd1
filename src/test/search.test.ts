import { describe, expect, it } from "vitest";
import { matchesQuery } from "@/lib/search";

describe("matchesQuery", () => {
  it("finds every typed word in any field, ignoring capitals", () => {
    expect(matchesQuery("health gasabo", "Health4Life Progress", "Reflection in Gasabo and Huye")).toBe(true);
  });
  it("rejects items missing one of the words", () => {
    expect(matchesQuery("health kigali", "Health4Life Progress", null)).toBe(false);
  });
  it("matches nothing for an empty search", () => {
    expect(matchesQuery("  ", "Anything")).toBe(false);
  });
});
