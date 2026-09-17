import {
  getNextWorkOrbitAngle,
  getWorkOrbitAngleIncrement,
  getWorkOrbitGeometry,
} from "./work-orbit.utils";

describe("getWorkOrbitAngleIncrement", () => {
  it("distributes items evenly around one full circle", () => {
    expect(getWorkOrbitAngleIncrement(12)).toBeCloseTo(Math.PI / 6);
  });

  it("returns zero when there are no items", () => {
    expect(getWorkOrbitAngleIncrement(0)).toBe(0);
  });
});

describe("getWorkOrbitGeometry", () => {
  it("uses the reference geometry at 1920x1080", () => {
    const geometry = getWorkOrbitGeometry(1920, 1080);

    expect(geometry).toEqual({
      viewportHeight: 1080,
      centerX: -480,
      centerY: 540,
      radius: 1100,
      itemWidth: 800,
      itemHeight: 80,
      fontSize: 42,
    });
  });

  it("scales the whole geometry uniformly on a narrow viewport", () => {
    const geometry = getWorkOrbitGeometry(390, 844);

    const scale = 390 / 620;

    expect(geometry.radius).toBeCloseTo(1100 * scale);

    expect(geometry.itemWidth).toBeCloseTo(800 * scale);

    expect(geometry.itemHeight).toBeCloseTo(80 * scale);

    expect(geometry.fontSize).toBeCloseTo(42 * scale);
  });

  it("keeps the visible text start position proportional on a narrow viewport", () => {
    const geometry = getWorkOrbitGeometry(390, 844);

    const textStartX = geometry.centerX + geometry.radius - geometry.itemWidth / 2;

    expect(textStartX).toBeCloseTo(390 * (220 / 1920));
  });

  it("uses viewport height as the limiting scale on a short landscape viewport", () => {
    const geometry = getWorkOrbitGeometry(1024, 768);

    const scale = 768 / 1080;

    expect(geometry.radius).toBeCloseTo(1100 * scale);

    expect(geometry.fontSize).toBeCloseTo(42 * scale);
  });

  it("does not grow beyond the reference geometry on a large viewport", () => {
    const geometry = getWorkOrbitGeometry(2560, 1440);

    expect(geometry.radius).toBe(1100);

    expect(geometry.itemWidth).toBe(800);

    expect(geometry.itemHeight).toBe(80);

    expect(geometry.fontSize).toBe(42);

    const textStartX = geometry.centerX + geometry.radius - geometry.itemWidth / 2;

    expect(textStartX).toBe(220);
  });
});

describe("getNextWorkOrbitAngle", () => {
  it("rotates 90 degrees when scrolling down by one viewport", () => {
    expect(getNextWorkOrbitAngle(0, 1080, 1080)).toBeCloseTo(-Math.PI / 2);
  });

  it("rotates in the opposite direction when scrolling up", () => {
    expect(getNextWorkOrbitAngle(0, -1080, 1080)).toBeCloseTo(Math.PI / 2);
  });

  it("keeps one-viewport scroll rotation consistent across viewport heights", () => {
    const desktop = getNextWorkOrbitAngle(0, 1080, 1080);

    const mobile = getNextWorkOrbitAngle(0, 844, 844);

    expect(mobile).toBeCloseTo(desktop);
  });
});
