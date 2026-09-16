import { WORK_VIEWER_MOBILE_BREAKPOINT } from "../../constants/work-viewer.constants";

export type LightingStep = {
  level: number;
  transitionMs: number;
  holdMs: number;
};

export type WorkMediaSize = {
  width: number;
  height: number;
};

const DESKTOP_MAX_MEDIA_WIDTH_RATIO = 0.48;

const DESKTOP_MAX_MEDIA_WIDTH = 900;

const DESKTOP_MAX_MEDIA_HEIGHT_RATIO = 0.72;

const MOBILE_HORIZONTAL_MARGIN = 20;

const MOBILE_MAX_MEDIA_HEIGHT_RATIO = 0.6;

export const LIGHTING_STEPS = [
  {
    level: 20,
    transitionMs: 1,
    holdMs: 30,
  },
  {
    level: 0,
    transitionMs: 1,
    holdMs: 200,
  },
  {
    level: 50,
    transitionMs: 1,
    holdMs: 40,
  },
  {
    level: 0,
    transitionMs: 1,
    holdMs: 150,
  },
  {
    level: 80,
    transitionMs: 1,
    holdMs: 60,
  },
  {
    level: 10,
    transitionMs: 1,
    holdMs: 80,
  },
  {
    level: 100,
    transitionMs: 1,
    holdMs: 50,
  },
  {
    level: 30,
    transitionMs: 1,
    holdMs: 60,
  },
  {
    level: 90,
    transitionMs: 1,
    holdMs: 25,
  },
  {
    level: 40,
    transitionMs: 1,
    holdMs: 35,
  },
  {
    level: 100,
    transitionMs: 1,
    holdMs: 0,
  },
] as const satisfies readonly LightingStep[];

export const LOOP_TO_END_TIMING = {
  fadeToBlackMs: 500,
  blackBeforeEndMs: 1000,
  fadeToEndMs: 500,
  endHoldMs: 2000,
  fadeEndToBlackMs: 500,
  blackAfterEndMs: 1000,
} as const;

export function getLightingDurationMs() {
  return LIGHTING_STEPS.reduce((total, step) => total + step.transitionMs + step.holdMs, 0);
}

export function getLoopToEndDurationMs() {
  return Object.values(LOOP_TO_END_TIMING).reduce((total, duration) => total + duration, 0);
}

export function getOverlayOpacity(lightingLevel: number) {
  const normalizedLevel = Math.min(Math.max(lightingLevel, 0), 100);

  return 1 - normalizedLevel / 100;
}

export function getWorkMediaSize(
  videoWidth: number,
  videoHeight: number,
  viewportWidth: number,
  viewportHeight: number,
): WorkMediaSize {
  if (videoWidth <= 0 || videoHeight <= 0 || viewportWidth <= 0 || viewportHeight <= 0) {
    return {
      width: 0,
      height: 0,
    };
  }

  const isMobile = viewportWidth < WORK_VIEWER_MOBILE_BREAKPOINT;

  const maxWidth = isMobile
    ? Math.max(0, viewportWidth - MOBILE_HORIZONTAL_MARGIN * 2)
    : Math.min(viewportWidth * DESKTOP_MAX_MEDIA_WIDTH_RATIO, DESKTOP_MAX_MEDIA_WIDTH);

  const maxHeight =
    viewportHeight * (isMobile ? MOBILE_MAX_MEDIA_HEIGHT_RATIO : DESKTOP_MAX_MEDIA_HEIGHT_RATIO);

  const scale = Math.min(maxWidth / videoWidth, maxHeight / videoHeight);

  return {
    width: videoWidth * scale,
    height: videoHeight * scale,
  };
}
