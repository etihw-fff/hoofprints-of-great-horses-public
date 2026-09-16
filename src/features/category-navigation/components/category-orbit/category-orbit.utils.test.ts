import { damp, wrapIndex } from "./category-orbit.utils";

describe("damp", () => {
  it("applies the configured smoothing at the 60 fps reference frame", () => {
    expect(damp(0, 100, 0.05, 1000 / 60)).toBeCloseTo(5);
  });

  it("keeps smoothing consistent across multiple reference frames", () => {
    expect(damp(0, 100, 0.05, (1000 / 60) * 2)).toBeCloseTo(9.75);
  });
});

describe("wrapIndex", () => {
  it("wraps indexes in both directions", () => {
    expect(wrapIndex(17, 17)).toBe(0);
    expect(wrapIndex(-1, 17)).toBe(16);
    expect(wrapIndex(5, 17)).toBe(5);
  });

  it("returns zero when the collection is empty", () => {
    expect(wrapIndex(1, 0)).toBe(0);
  });
});
