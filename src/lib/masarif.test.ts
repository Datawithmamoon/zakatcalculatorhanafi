import { describe, expect, it } from "vitest";
import { CATEGORIES, evaluate } from "@/routes/masarif-e-zakat";

describe("masarif", () => {
  it("eligible when all ok", () => expect(evaluate([true, false, false, false, true])).toBeNull());
  it("Sayyid not eligible", () => expect(evaluate([true, true])).toBe(1));
  it("spouse/child not eligible", () => expect(evaluate([true, false, true])).toBe(2));
  it("non-Muslim not eligible for obligatory Zakat", () => expect(evaluate([false])).toBe(0));
  it("owner of Nisab not eligible", () =>
    expect(evaluate([true, false, false, true])).toBe(3));
  it("no tamleek not eligible", () =>
    expect(evaluate([true, false, false, false, false])).toBe(4));
  it("covers faqir, miskin, debtor and stranded traveller categories", () => {
    expect(CATEGORIES.map((c) => c.id)).toEqual([
      "faqir",
      "miskin",
      "gharim",
      "ibn-sabil",
      "other",
    ]);
  });
});
