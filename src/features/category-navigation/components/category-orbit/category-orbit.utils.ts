const REFERENCE_FRAME_MS = 1000 / 60;

export function damp(
  current: number,
  target: number,
  smoothingAtReferenceFrame: number,
  deltaMs: number,
): number {
  const frameRatio = deltaMs / REFERENCE_FRAME_MS;

  const smoothing = 1 - Math.pow(1 - smoothingAtReferenceFrame, frameRatio);

  return current + (target - current) * smoothing;
}

export function wrapIndex(index: number, length: number): number {
  if (length <= 0) {
    return 0;
  }

  return ((index % length) + length) % length;
}
