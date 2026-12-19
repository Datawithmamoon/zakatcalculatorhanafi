import { describe, expect, it } from "vitest";
import { calculateInheritance, calculateMunasakha, emptyHeirs } from "./inheritance";

describe("inheritance grandmothers", () => {
  it("uses the main grandmother count when neither extra flag is selected", () => {
    const result = calculateInheritance({ ...emptyHeirs(), estate: 600, sons: 1, grandmothers: 1 });
    const grandmother = result.shares.find((share) => share.key === "grandmother");

    expect(grandmother?.count).toBe(1);
    expect(grandmother?.exact).toEqual({ n: 1, d: 6 });
    expect(grandmother?.amount).toBe(100);
  });

  it("shares one sixth between two grandmothers from the main count", () => {
    const result = calculateInheritance({ ...emptyHeirs(), estate: 600, sons: 1, grandmothers: 2 });
    const grandmother = result.shares.find((share) => share.key === "grandmother");

    expect(grandmother?.count).toBe(2);
    expect(grandmother?.exact).toEqual({ n: 1, d: 6 });
    expect(grandmother?.perPerson).toBe(50);
  });

  it("does not double count when an extra grandmother flag is selected", () => {
    const result = calculateInheritance({
      ...emptyHeirs(),
      estate: 600,
      sons: 1,
      grandmothers: 2,
      maternalGrandmother: true,
    });
    const grandmother = result.shares.find((share) => share.key === "grandmother");

    expect(grandmother?.count).toBe(1);
    expect(grandmother?.exact).toEqual({ n: 1, d: 6 });
    expect(grandmother?.amount).toBe(100);
  });

  it("excludes grandmothers from the main count while the mother is alive", () => {
    const result = calculateInheritance({
      ...emptyHeirs(),
      estate: 600,
      sons: 1,
      mother: true,
      grandmothers: 1,
    });

    expect(result.shares.some((share) => share.key === "grandmother")).toBe(false);
    expect(result.excluded).toContainEqual({
      key: "maternalGrandmother",
      count: 1,
      reason: "blockedByMother",
    });
  });
});

describe("inheritance known cases", () => {
  it("does not warn about excluded siblings when none were entered", () => {
    const result = calculateInheritance({ ...emptyHeirs(), estate: 600, sons: 1, father: true });
    expect(result.warnings).not.toContain("siblings-excluded");
  });

  it("warns about excluded siblings when they were entered", () => {
    const result = calculateInheritance({
      ...emptyHeirs(),
      estate: 600,
      father: true,
      fullBrothers: 1,
    });
    expect(result.warnings).toContain("siblings-excluded");
  });

  it("flags the unassigned remainder when only a spouse inherits", () => {
    const result = calculateInheritance({ ...emptyHeirs(), estate: 400, spouse: "husband" });
    expect(result.warnings).toContain("unassigned");
    expect(result.unassignedExact).toEqual({ n: 1, d: 2 });
  });

  it("applies radd to daughter and mother", () => {
    const result = calculateInheritance({
      ...emptyHeirs(),
      estate: 400,
      daughters: 1,
      mother: true,
    });
    expect(result.raddApplied).toBe(true);
    expect(result.unassignedExact).toEqual({ n: 0, d: 1 });
  });

  it("keeps an unassigned part visible in munasakha", () => {
    const result = calculateMunasakha(
      { ...emptyHeirs(), estate: 400, sons: 1 },
      [{ fromStage: 0, heirKey: "sons", heirs: { ...emptyHeirs(), spouse: "wife" } }],
    );
    const unassigned = result.consolidated.find((row) => row.key === "unassigned");
    expect(unassigned?.exact).toEqual({ n: 3, d: 4 });
    expect(result.total).toEqual({ n: 1, d: 1 });
  });
});
