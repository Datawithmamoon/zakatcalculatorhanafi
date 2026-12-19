import { describe, expect, it } from "vitest";
import {
  calculateZakat,
  defaultInput,
  metalValue,
  toGrams,
  TOLA_IN_GRAMS,
  zakatableReceivables,
} from "./engine";

describe("unit conversion", () => {
  it("converts tola to grams", () => {
    expect(toGrams(1, "tola")).toBeCloseTo(TOLA_IN_GRAMS);
    expect(toGrams(10, "gram")).toBe(10);
  });

  it("applies karat purity", () => {
    const v = metalValue({ owns: true, weight: 24, unit: "gram", purity: "22K", pricePerGram: 100 });
    expect(v).toBeCloseTo(2200);
  });

  it("converts kilograms", () => {
    expect(toGrams(1.5, "kilogram")).toBe(1500);
  });

  it("applies silver millesimal fineness, not karat", () => {
    const v = metalValue({ owns: true, weight: 100, unit: "gram", purity: "925", pricePerGram: 10 });
    expect(v).toBeCloseTo(925);
  });

  it("applies 14K purity", () => {
    const v = metalValue({ owns: true, weight: 24, unit: "gram", purity: "14K", pricePerGram: 100 });
    expect(v).toBeCloseTo(1400);
  });

  it("returns 0 when not owned", () => {
    expect(
      metalValue({ owns: false, weight: 24, unit: "gram", purity: "24K", pricePerGram: 100 }),
    ).toBe(0);
  });
});

describe("receivables (Hanafi)", () => {
  it("counts only likely-recoverable debt", () => {
    expect(zakatableReceivables({ likely: 1000, uncertain: 500, bad: 900 })).toBe(1000);
  });
});

describe("zakat calculation", () => {
  it("is not due before hawl completes", () => {
    const r = calculateZakat({ ...defaultInput(), hawlCompleted: false, cash: { bank: 1_000_000 } });
    expect(r.zakatDue).toBe(0);
  });

  it("is not due below nisab", () => {
    const i = defaultInput();
    i.silver.pricePerGram = 360; // silver nisab ≈ 220,449
    i.cash = { home: 10_000 };
    expect(calculateZakat(i).aboveNisab).toBe(false);
  });

  it("computes 2.5% above nisab and deducts liabilities", () => {
    const i = defaultInput();
    i.silver.pricePerGram = 360;
    i.cash = { bank: 1_000_000 };
    i.liabilities = { loan: 200_000 };
    const r = calculateZakat(i);
    expect(r.netWealth).toBe(800_000);
    expect(r.zakatDue).toBe(20_000);
  });

  it("uses gold nisab when selected", () => {
    const i = defaultInput();
    i.gold.pricePerGram = 30_000;
    i.nisabBasis = "gold";
    expect(calculateZakat(i).nisab).toBeCloseTo(87.48 * 30_000);
  });
});

describe("admin config bounds", () => {
  it("falls back when the rate is typed as a whole percent", () => {
    const i = defaultInput();
    i.cash = { bank: 1_000_000 };
    const r = calculateZakat(i, { zakatRate: 2.5 });
    expect(r.config.zakatRate).toBeCloseTo(0.025);
    expect(r.zakatDue).toBe(25_000);
  });

  it("falls back when Nisab weights are implausible", () => {
    const r = calculateZakat(defaultInput(), { nisabGoldGrams: 8750, nisabSilverGrams: 6 });
    expect(r.config.nisabGoldGrams).toBeCloseTo(87.48);
    expect(r.config.nisabSilverGrams).toBeCloseTo(612.36);
  });

  it("manual Nisab of zero never makes Zakat due", () => {
    const i = defaultInput();
    i.nisabBasis = "manual";
    i.manualNisab = 0;
    i.cash = { bank: 10_000_000 };
    expect(calculateZakat(i).zakatDue).toBe(0);
  });
});
