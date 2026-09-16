import {
  getLightingDurationMs,
  getLoopToEndDurationMs,
  getOverlayOpacity,
  getWorkMediaSize,
} from "./work-media.utils";

describe("getLightingDurationMs", () => {
  it("matches the specified 741ms sequence", () => {
    expect(getLightingDurationMs()).toBe(741);
  });
});

describe("getLoopToEndDurationMs", () => {
  it("matches the specified 5.5 second exit transition", () => {
    expect(getLoopToEndDurationMs()).toBe(5500);
  });
});

describe("getOverlayOpacity", () => {
  it("uses full black at zero percent lighting", () => {
    expect(getOverlayOpacity(0)).toBe(1);
  });

  it("uses no overlay at one hundred percent lighting", () => {
    expect(getOverlayOpacity(100)).toBe(0);
  });

  it("converts intermediate levels", () => {
    expect(getOverlayOpacity(80)).toBeCloseTo(0.2);

    expect(getOverlayOpacity(30)).toBeCloseTo(0.7);
  });
});

describe("getWorkMediaSize", () => {
  it("uses the desktop width limit while preserving aspect ratio", () => {
    const size = getWorkMediaSize(1920, 1080, 1920, 1080);

    expect(size.width).toBe(900);

    expect(size.height).toBeCloseTo(506.25);
  });

  it("uses the mobile horizontal margin while preserving aspect ratio", () => {
    const size = getWorkMediaSize(1920, 1080, 390, 844);

    expect(size.width).toBe(350);

    expect(size.height).toBeCloseTo(196.875);
  });

  it("uses the mobile height limit for tall media", () => {
    const size = getWorkMediaSize(1080, 1920, 390, 844);

    expect(size.height).toBeCloseTo(506.4);

    expect(size.width).toBeCloseTo(284.85);
  });

  it("returns zero for invalid dimensions", () => {
    expect(getWorkMediaSize(0, 0, 1920, 1080)).toEqual({
      width: 0,
      height: 0,
    });
  });
});
