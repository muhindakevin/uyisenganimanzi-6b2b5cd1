import { describe, expect, it } from "vitest";
import { groupImpactByProgram, normalizeImpactItems } from "@/lib/impact";

const programs = [{ id: 1, title: "Education" }, { id: 2, title: "Health" }, { id: 3, title: "Youth" }];

describe("groupImpactByProgram", () => {
  it("puts each number under its own program, in program order", () => {
    const items = normalizeImpactItems([
      { programId: 2, value: "594,334", description: "Young people reached" },
      { programId: 1, value: "185,997", description: "Children enrolled" },
      { programId: "2", value: "105", description: "Health facilities" },
    ]);
    const sections = groupImpactByProgram(programs, items);
    expect(sections.map((s) => s.program.title)).toEqual(["Education", "Health"]);
    expect(sections[1]?.items.map((i) => i.value)).toEqual(["594,334", "105"]);
  });
  it("leaves out programs without numbers, empty numbers and deleted programs", () => {
    const items = normalizeImpactItems([{ programId: 3, value: "  ", description: "x" }, { programId: 9, value: "5", description: "y" }]);
    expect(groupImpactByProgram(programs, items)).toEqual([]);
  });
});
