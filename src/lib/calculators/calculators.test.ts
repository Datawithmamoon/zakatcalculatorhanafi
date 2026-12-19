import { describe, expect, it } from "vitest";
import { calculateFitrana } from "./fitrana";
import { calculateUshr } from "./ushr";

describe("ushr rate bounds", () => {
  it("falls back to one tenth when the rate is typed as 10", () => {
    const r = calculateUshr({ quantity: 100, pricePerUnit: 50, irrigation: "rain", rateRain: 10, rateIrrigated: 5 });
    expect(r.rate).toBeCloseTo(0.1);
    expect(r.produceDue).toBeCloseTo(10);
    expect(r.ushrValue).toBeCloseTo(500);
  });

  it("falls back to one twentieth for irrigated land", () => {
    const r = calculateUshr({ quantity: 100, pricePerUnit: 50, irrigation: "irrigated", rateRain: 0.1, rateIrrigated: 5 });
    expect(r.rate).toBeCloseTo(0.05);
    expect(r.ushrValue).toBeCloseTo(250);
  });
});

describe("fitrana wheat weight bounds", () => {
  it("falls back to 2.045 kg when the weight is implausible", () => {
    const r = calculateFitrana({ people: 2, wheatKgPerPerson: 2045, wheatPricePerKg: 100, useFixed: false });
    expect(r.totalWheatKg).toBeCloseTo(4.09);
    expect(r.total).toBeCloseTo(409);
  });
});
