import { describe, expect, it } from "vitest";
import { evaluate } from "@/routes/masarif-e-zakat";
describe("masarif", () => {
  it("eligible when all ok", () => expect(evaluate([true, false, false, false, true])).toBeNull());
  it("Sayyid not eligible", () => expect(evaluate([true, true])).toBe(1));
  it("spouse/child not eligible", () => expect(evaluate([true, false, true])).toBe(2));
});
