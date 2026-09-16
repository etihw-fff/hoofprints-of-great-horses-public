import type { RefObject } from "react";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useRef } from "react";

import {
  getNextWorkOrbitAngle,
  getWorkOrbitAngleIncrement,
  getWorkOrbitGeometry,
} from "./work-orbit.utils";

const DESKTOP_TWEEN_DURATION = 0.05;

const DESKTOP_TWEEN_EASE = "elastic.out(1, 0.3)";

const MOBILE_TWEEN_DURATION = 0.06;

const MOBILE_TWEEN_EASE = "power2.out";

const MOBILE_DRAG_RADIANS_PER_PIXEL = 0.0015;

const RECENTER_MARGIN_VIEWPORTS = 4;

const DRAG_THRESHOLD = 6;

type UseWorkOrbitMotionProps = {
  orbitRef: RefObject<HTMLDivElement | null>;
  itemRefs: RefObject<Array<HTMLDivElement | null>>;
  itemCount: number;
  isMobileMenuOpen: boolean;
  isMobileViewport: boolean;
};

export function useWorkOrbitMotion({
  orbitRef,
  itemRefs,
  itemCount,
  isMobileMenuOpen,
  isMobileViewport,
}: UseWorkOrbitMotionProps) {
  const currentAngleRef = useRef(0);

  const suppressClickRef = useRef(false);

  const suppressClickTimeoutRef = useRef<number | null>(null);

  useGSAP(
    () => {
      const orbit = orbitRef.current;

      if (!orbit || itemCount === 0) {
        return;
      }

      const elements = itemRefs.current
        .slice(0, itemCount)
        .filter((element): element is HTMLDivElement => element !== null);

      if (elements.length === 0) {
        return;
      }

      const useMobileGesture = isMobileViewport && isMobileMenuOpen;

      const angleIncrement = getWorkOrbitAngleIncrement(itemCount);

      let geometry = getWorkOrbitGeometry(window.innerWidth, window.innerHeight);

      const ringState = {
        angle: currentAngleRef.current,
      };

      let targetAngle = currentAngleRef.current;

      const applyGeometryStyles = () => {
        orbit.style.setProperty("--work-orbit-item-width", `${geometry.itemWidth}px`);

        orbit.style.setProperty("--work-orbit-item-height", `${geometry.itemHeight}px`);

        orbit.style.setProperty("--work-orbit-font-size", `${geometry.fontSize}px`);
      };

      const render = () => {
        elements.forEach((element, index) => {
          const angle = index * angleIncrement + ringState.angle;

          const x = geometry.centerX + geometry.radius * Math.cos(angle);

          const y = geometry.centerY + geometry.radius * Math.sin(angle);

          const rotation = (angle * 180) / Math.PI;

          gsap.set(element, {
            x,
            y,
            rotation,
            force3D: !isMobileViewport,
          });
        });
      };

      applyGeometryStyles();

      gsap.set(elements, {
        xPercent: -50,
        yPercent: -50,
        transformOrigin: "50% 50%",
      });

      render();

      gsap.set(orbit, {
        visibility: "visible",
      });

      const angleTo = gsap.quickTo(ringState, "angle", {
        duration: useMobileGesture ? MOBILE_TWEEN_DURATION : DESKTOP_TWEEN_DURATION,
        ease: useMobileGesture ? MOBILE_TWEEN_EASE : DESKTOP_TWEEN_EASE,
        onUpdate: () => {
          currentAngleRef.current = ringState.angle;

          render();
        },
      });

      let previousScrollY = window.scrollY;

      let isRecentering = false;

      let recenterFrame1 = 0;
      let recenterFrame2 = 0;
      let resizeFrame = 0;

      let previousViewportWidth = window.innerWidth;

      const coarsePointer = window.matchMedia("(pointer: coarse)");

      const getMaxScrollY = () =>
        Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

      const recenterScroll = () => {
        const maxScrollY = getMaxScrollY();

        if (maxScrollY <= 0) {
          return;
        }

        const middleScrollY = maxScrollY / 2;

        isRecentering = true;

        previousScrollY = middleScrollY;

        cancelAnimationFrame(recenterFrame1);

        cancelAnimationFrame(recenterFrame2);

        window.scrollTo({
          top: middleScrollY,
          left: 0,
          behavior: "auto",
        });

        recenterFrame1 = requestAnimationFrame(() => {
          recenterFrame2 = requestAnimationFrame(() => {
            previousScrollY = window.scrollY;

            isRecentering = false;
          });
        });
      };

      const handleScroll = () => {
        const currentScrollY = window.scrollY;

        if (isRecentering) {
          previousScrollY = currentScrollY;

          return;
        }

        const deltaY = currentScrollY - previousScrollY;

        previousScrollY = currentScrollY;

        if (deltaY === 0) {
          return;
        }

        targetAngle = getNextWorkOrbitAngle(targetAngle, deltaY, geometry.viewportHeight);

        angleTo(targetAngle);

        const maxScrollY = getMaxScrollY();

        const margin = window.innerHeight * RECENTER_MARGIN_VIEWPORTS;

        if (currentScrollY < margin || currentScrollY > maxScrollY - margin) {
          recenterScroll();
        }
      };

      let activePointerId: number | null = null;

      let previousPointerY = 0;
      let pointerStartY = 0;
      let didDrag = false;

      const handlePointerDown = (event: PointerEvent) => {
        if (!useMobileGesture) {
          return;
        }

        activePointerId = event.pointerId;

        previousPointerY = event.clientY;

        pointerStartY = event.clientY;

        didDrag = false;
      };

      const handlePointerMove = (event: PointerEvent) => {
        if (!useMobileGesture || activePointerId !== event.pointerId) {
          return;
        }

        if (Math.abs(event.clientY - pointerStartY) >= DRAG_THRESHOLD) {
          didDrag = true;
        }

        const deltaY = previousPointerY - event.clientY;

        previousPointerY = event.clientY;

        if (deltaY === 0) {
          return;
        }

        targetAngle -= deltaY * MOBILE_DRAG_RADIANS_PER_PIXEL;

        angleTo(targetAngle);
      };

      const endPointerGesture = (event: PointerEvent) => {
        if (activePointerId !== event.pointerId) {
          return;
        }

        if (didDrag) {
          suppressClickRef.current = true;

          if (suppressClickTimeoutRef.current !== null) {
            window.clearTimeout(suppressClickTimeoutRef.current);
          }

          suppressClickTimeoutRef.current = window.setTimeout(() => {
            suppressClickRef.current = false;

            suppressClickTimeoutRef.current = null;
          }, 0);
        }

        activePointerId = null;
      };

      const handleResize = () => {
        cancelAnimationFrame(resizeFrame);

        resizeFrame = requestAnimationFrame(() => {
          const nextWidth = window.innerWidth;

          if (coarsePointer.matches && Math.abs(nextWidth - previousViewportWidth) < 1) {
            return;
          }

          previousViewportWidth = nextWidth;

          geometry = getWorkOrbitGeometry(window.innerWidth, window.innerHeight);

          applyGeometryStyles();
          render();

          previousScrollY = window.scrollY;
        });
      };

      const previousScrollRestoration = history.scrollRestoration;

      window.addEventListener("resize", handleResize, {
        passive: true,
      });

      if (useMobileGesture) {
        orbit.style.touchAction = "none";

        orbit.style.userSelect = "none";

        orbit.addEventListener("pointerdown", handlePointerDown);

        orbit.addEventListener("pointermove", handlePointerMove);

        orbit.addEventListener("pointerup", endPointerGesture);

        orbit.addEventListener("pointercancel", endPointerGesture);
      } else if (!isMobileViewport) {
        history.scrollRestoration = "manual";

        window.addEventListener("scroll", handleScroll, {
          passive: true,
        });

        recenterScroll();
      }

      return () => {
        window.removeEventListener("resize", handleResize);

        window.removeEventListener("scroll", handleScroll);

        orbit.removeEventListener("pointerdown", handlePointerDown);

        orbit.removeEventListener("pointermove", handlePointerMove);

        orbit.removeEventListener("pointerup", endPointerGesture);

        orbit.removeEventListener("pointercancel", endPointerGesture);

        orbit.style.touchAction = "";
        orbit.style.userSelect = "";

        cancelAnimationFrame(recenterFrame1);

        cancelAnimationFrame(recenterFrame2);

        cancelAnimationFrame(resizeFrame);

        if (suppressClickTimeoutRef.current !== null) {
          window.clearTimeout(suppressClickTimeoutRef.current);

          suppressClickTimeoutRef.current = null;
        }

        angleTo.tween.kill();

        if (!isMobileViewport) {
          history.scrollRestoration = previousScrollRestoration;
        }
      };
    },
    {
      scope: orbitRef,
      dependencies: [itemCount, isMobileMenuOpen, isMobileViewport],
      revertOnUpdate: true,
    },
  );

  const shouldSuppressClick = () => {
    if (!suppressClickRef.current) {
      return false;
    }

    suppressClickRef.current = false;

    return true;
  };

  return {
    shouldSuppressClick,
  };
}
