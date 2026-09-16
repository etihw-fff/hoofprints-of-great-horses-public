const REFERENCE_VIEWPORT_WIDTH = 1920;
const REFERENCE_VIEWPORT_HEIGHT = 1080;

const REFERENCE_RADIUS = 1100;
const REFERENCE_ITEM_WIDTH = 800;
const REFERENCE_ITEM_HEIGHT = 80;
const REFERENCE_FONT_SIZE = 42;

const REFERENCE_FRONT_TEXT_START_X = 220;

const REFERENCE_FRONT_ANCHOR_X = REFERENCE_FRONT_TEXT_START_X + REFERENCE_ITEM_WIDTH / 2;

const MIN_FRONT_TEXT_START_X = 24;

const ORIGINAL_SCROLL_SPEED = 0.0001;

const ANGLE_PER_VIEWPORT = REFERENCE_VIEWPORT_HEIGHT * ORIGINAL_SCROLL_SPEED;

export type WorkOrbitGeometry = {
  viewportHeight: number;
  centerX: number;
  centerY: number;
  radius: number;
  itemWidth: number;
  itemHeight: number;
  fontSize: number;
};

function clamp(min: number, value: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function getWorkOrbitAngleIncrement(itemCount: number) {
  if (itemCount <= 0) {
    return 0;
  }

  return (Math.PI * 2) / itemCount;
}

export function getWorkOrbitGeometry(
  viewportWidth: number,
  viewportHeight: number,
): WorkOrbitGeometry {
  const scale = Math.min(
    1,
    viewportHeight / REFERENCE_VIEWPORT_HEIGHT,
    viewportWidth / REFERENCE_FRONT_ANCHOR_X,
  );

  const radius = REFERENCE_RADIUS * scale;

  const itemWidth = REFERENCE_ITEM_WIDTH * scale;

  const itemHeight = REFERENCE_ITEM_HEIGHT * scale;

  const fontSize = REFERENCE_FONT_SIZE * scale;

  const frontTextStartX = clamp(
    MIN_FRONT_TEXT_START_X,
    viewportWidth * (REFERENCE_FRONT_TEXT_START_X / REFERENCE_VIEWPORT_WIDTH),
    REFERENCE_FRONT_TEXT_START_X,
  );

  const frontAnchorX = frontTextStartX + itemWidth / 2;

  const centerX = frontAnchorX - radius;

  return {
    viewportHeight,
    centerX,
    centerY: viewportHeight / 2,
    radius,
    itemWidth,
    itemHeight,
    fontSize,
  };
}

export function getNextWorkOrbitAngle(
  currentAngle: number,
  scrollDeltaY: number,
  viewportHeight: number,
) {
  const normalizedDelta = scrollDeltaY / Math.max(viewportHeight, 1);

  return currentAngle - normalizedDelta * ANGLE_PER_VIEWPORT;
}
