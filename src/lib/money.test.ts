import { describe, expect, it } from "vitest";
import { formatMoney } from "./money";

describe("formatMoney", () => {
  it("formats cents as dollars", () => {
    expect(formatMoney(1999, "USD")).toBe("$19.99");
  });

  it("handles zero-decimal currencies", () => {
    expect(formatMoney(500, "JPY", "en-US")).toBe("¥500");
  });

  it("rejects fractional cents", () => {
    expect(() => formatMoney(10.5, "USD")).toThrow(RangeError);
  });

  it("rejects unknown currencies", () => {
    expect(() => formatMoney(100, "XYZ")).toThrow(RangeError);
  });
});
