// Impact figures entered in Admin → Impact, each attached to one program.
export type ImpactItem = { programId: number; value: string; description: string };
export type ImpactProgram = { id: number; title: string };
export type ImpactSection = { program: ImpactProgram; items: ImpactItem[] };

export function normalizeImpactItems(input: unknown): ImpactItem[] {
  if (!Array.isArray(input)) return [];
  return input.map((raw) => {
    const item = (raw ?? {}) as Record<string, unknown>;
    return {
      programId: Number(item["programId"]) || 0,
      value: String(item["value"] ?? "").trim(),
      description: String(item["description"] ?? "").trim(),
    };
  });
}

/** One section per program, in program order; programs without a number are left out. */
export function groupImpactByProgram(programs: ImpactProgram[], items: ImpactItem[]): ImpactSection[] {
  return programs
    .map((program) => ({ program, items: items.filter((item) => item.programId === program.id && item.value !== "") }))
    .filter((section) => section.items.length > 0);
}
