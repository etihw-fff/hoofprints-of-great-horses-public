import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from "react";

import { useEffect, useRef, useState } from "react";

import { damp, wrapIndex } from "./category-orbit.utils";

const SMOOTHING_AT_60_FPS = 0.05;

const MAX_TILT_DEG = 30;

const WHEEL_ROTATION_FACTOR = 0.2;
const TOUCH_ROTATION_FACTOR = 0.2;

const DRAG_THRESHOLD_PX = 6;
const LONG_PRESS_DELAY_MS = 300;
const CLICK_SUPPRESSION_MS = 300;

const REFERENCE_FRAME_MS = 1000 / 60;
const MAX_FRAME_DELTA_MS = 50;

type OrbitMotionState = {
  targetRotation: number;
  currentRotation: number;
  targetTiltX: number;
  targetTiltY: number;
  currentTiltX: number;
  currentTiltY: number;
};

type TouchInteractionMode = "idle" | "pending" | "rotate" | "tilt";

type PointerGestureState = {
  pointerId: number | null;

  startX: number;
  startY: number;

  currentX: number;
  currentY: number;

  previousY: number;

  mode: TouchInteractionMode;
};

const initialPointerGesture: PointerGestureState = {
  pointerId: null,

  startX: 0,
  startY: 0,

  currentX: 0,
  currentY: 0,

  previousY: 0,

  mode: "idle",
};

export function useCategoryOrbitAnimation(itemCount: number) {
  const [activeIndex, setActiveIndex] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);

  const orbitRef = useRef<HTMLDivElement>(null);

  const previewRef = useRef<HTMLDivElement>(null);

  const activeIndexRef = useRef(0);

  const suppressClickUntilRef = useRef(0);

  const longPressTimerRef = useRef<number | null>(null);

  const motionRef = useRef<OrbitMotionState>({
    targetRotation: 0,
    currentRotation: 0,

    targetTiltX: 0,
    targetTiltY: 0,

    currentTiltX: 0,
    currentTiltY: 0,
  });

  const pointerGestureRef = useRef<PointerGestureState>({
    ...initialPointerGesture,
  });

  const panelAngleStepDeg = itemCount > 0 ? 360 / itemCount : 0;

  function clearLongPressTimer() {
    if (longPressTimerRef.current === null) {
      return;
    }

    window.clearTimeout(longPressTimerRef.current);

    longPressTimerRef.current = null;
  }

  function updateTilt(clientX: number, clientY: number) {
    const horizontalPosition = clientX / window.innerWidth - 0.5;

    const verticalPosition = clientY / window.innerHeight - 0.5;

    motionRef.current.targetTiltY = horizontalPosition * MAX_TILT_DEG;

    motionRef.current.targetTiltX = -verticalPosition * MAX_TILT_DEG;
  }

  function resetTilt() {
    motionRef.current.targetTiltX = 0;
    motionRef.current.targetTiltY = 0;
  }

  useEffect(() => {
    if (itemCount === 0) {
      return;
    }

    let animationFrameId = 0;

    let previousTimestamp: number | null = null;

    function animate(timestamp: number) {
      const elapsedMs =
        previousTimestamp === null ? REFERENCE_FRAME_MS : timestamp - previousTimestamp;

      previousTimestamp = timestamp;

      const deltaMs = Math.min(elapsedMs, MAX_FRAME_DELTA_MS);

      const motion = motionRef.current;

      motion.currentRotation = damp(
        motion.currentRotation,
        motion.targetRotation,
        SMOOTHING_AT_60_FPS,
        deltaMs,
      );

      motion.currentTiltX = damp(
        motion.currentTiltX,
        motion.targetTiltX,
        SMOOTHING_AT_60_FPS,
        deltaMs,
      );

      motion.currentTiltY = damp(
        motion.currentTiltY,
        motion.targetTiltY,
        SMOOTHING_AT_60_FPS,
        deltaMs,
      );

      if (orbitRef.current) {
        orbitRef.current.style.transform =
          `translate(-50%, -50%) ` + `rotateY(${motion.currentRotation}deg)`;
      }

      if (previewRef.current) {
        previewRef.current.style.transform =
          `translate(-50%, -50%) ` + `rotateY(${-motion.currentRotation}deg)`;
      }

      if (stageRef.current) {
        stageRef.current.style.transform =
          `rotateX(${motion.currentTiltX}deg) ` + `rotateY(${motion.currentTiltY}deg)`;
      }

      const rotationSteps = Math.round(-motion.currentRotation / panelAngleStepDeg);

      const nextActiveIndex = wrapIndex(rotationSteps, itemCount);

      if (nextActiveIndex !== activeIndexRef.current) {
        activeIndexRef.current = nextActiveIndex;

        setActiveIndex(nextActiveIndex);
      }

      animationFrameId = requestAnimationFrame(animate);
    }

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [itemCount, panelAngleStepDeg]);

  useEffect(() => {
    function handleWheel(event: WheelEvent) {
      if (event.ctrlKey) {
        return;
      }

      motionRef.current.targetRotation -= event.deltaY * WHEEL_ROTATION_FACTOR;
    }

    window.addEventListener("wheel", handleWheel, {
      passive: true,
    });

    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);

  useEffect(() => {
    return () => {
      clearLongPressTimer();
    };
  }, []);

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse") {
      return;
    }

    clearLongPressTimer();

    suppressClickUntilRef.current = 0;

    pointerGestureRef.current = {
      pointerId: event.pointerId,

      startX: event.clientX,
      startY: event.clientY,

      currentX: event.clientX,
      currentY: event.clientY,

      previousY: event.clientY,

      mode: "pending",
    };

    event.currentTarget.setPointerCapture(event.pointerId);

    longPressTimerRef.current = window.setTimeout(() => {
      const gesture = pointerGestureRef.current;

      if (gesture.pointerId !== event.pointerId || gesture.mode !== "pending") {
        return;
      }

      gesture.mode = "tilt";

      updateTilt(gesture.currentX, gesture.currentY);

      longPressTimerRef.current = null;
    }, LONG_PRESS_DELAY_MS);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse") {
      updateTilt(event.clientX, event.clientY);

      return;
    }

    const gesture = pointerGestureRef.current;

    if (gesture.pointerId !== event.pointerId) {
      return;
    }

    gesture.currentX = event.clientX;
    gesture.currentY = event.clientY;

    if (gesture.mode === "tilt") {
      updateTilt(event.clientX, event.clientY);

      return;
    }

    if (gesture.mode === "pending") {
      const distanceFromStart = Math.hypot(
        event.clientX - gesture.startX,
        event.clientY - gesture.startY,
      );

      if (distanceFromStart < DRAG_THRESHOLD_PX) {
        return;
      }

      clearLongPressTimer();

      gesture.mode = "rotate";
    }

    if (gesture.mode !== "rotate") {
      return;
    }

    const deltaY = event.clientY - gesture.previousY;

    motionRef.current.targetRotation += deltaY * TOUCH_ROTATION_FACTOR;

    gesture.previousY = event.clientY;
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    const gesture = pointerGestureRef.current;

    if (gesture.pointerId !== event.pointerId) {
      return;
    }

    clearLongPressTimer();

    const wasInteraction = gesture.mode === "rotate" || gesture.mode === "tilt";

    if (gesture.mode === "tilt") {
      resetTilt();
    }

    if (wasInteraction) {
      suppressClickUntilRef.current = performance.now() + CLICK_SUPPRESSION_MS;
    }

    pointerGestureRef.current = {
      ...initialPointerGesture,
    };

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function handlePointerCancel(event: ReactPointerEvent<HTMLDivElement>) {
    if (pointerGestureRef.current.pointerId !== event.pointerId) {
      return;
    }

    clearLongPressTimer();

    resetTilt();

    pointerGestureRef.current = {
      ...initialPointerGesture,
    };

    suppressClickUntilRef.current = 0;
  }

  function handlePointerLeave(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") {
      return;
    }

    resetTilt();
  }

  function handleClickCapture(event: ReactMouseEvent<HTMLDivElement>) {
    if (performance.now() >= suppressClickUntilRef.current) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    suppressClickUntilRef.current = 0;
  }

  return {
    activeIndex,

    stageRef,
    orbitRef,
    previewRef,

    panelAngleStepDeg,

    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handlePointerCancel,
    handlePointerLeave,
    handleClickCapture,
  };
}
