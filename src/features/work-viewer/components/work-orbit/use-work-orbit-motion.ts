import type { RefObject } from "react";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { useRef } from "react";

import {
  getNextWorkOrbitAngle,
  getWorkOrbitAngleIncrement,
  getWorkOrbitGeometry,
} from "./work-orbit.utils";

gsap.registerPlugin(InertiaPlugin);

const MOBILE_TWEEN_DURATION = 0.06;
const MOBILE_TWEEN_EASE = "power2.out";
const MOBILE_DRAG_RADIANS_PER_PIXEL = 0.0015;
const RECENTER_MARGIN_VIEWPORTS = 4;
const DRAG_THRESHOLD = 6;

// PC: 入力と減速を同じ速度で一貫して処理し、慣性開始時の再加速をなくす。
const DESKTOP_DECAY_PER_SECOND = 12;
const DESKTOP_STOP_VELOCITY = 0.001;
const MAX_FRAME_MS = 64;
const MAX_DESKTOP_IDLE_MS = 250;

// スマホ: 入力値ではなく描画中の角速度を、指を離した時点の初速として使う。
const MAX_RELEASE_GAP_MS = 90;
const MAX_ANGULAR_VELOCITY = 5;
const MIN_ANGULAR_VELOCITY = 0.12;
const INERTIA_RESISTANCE = 5;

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
      if (!orbit || itemCount === 0) return;

      const elements = itemRefs.current
        .slice(0, itemCount)
        .filter((element): element is HTMLDivElement => element !== null);
      if (elements.length === 0) return;

      const useMobileGesture = isMobileViewport && isMobileMenuOpen;
      const angleIncrement = getWorkOrbitAngleIncrement(itemCount);
      let geometry = getWorkOrbitGeometry(window.innerWidth, window.innerHeight);

      const ringState = { angle: currentAngleRef.current };
      // GSAP can track numeric properties on plain objects, but its TypeScript
      // declarations narrow the tracking target to Element. Keep the same object.
      const velocityTrackingTarget = ringState as unknown as Element;
      let targetAngle = ringState.angle;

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

      const updateAngle = () => {
        currentAngleRef.current = ringState.angle;
        render();
      };

      applyGeometryStyles();
      gsap.set(elements, {
        xPercent: -50,
        yPercent: -50,
        transformOrigin: "50% 50%",
      });
      render();
      gsap.set(orbit, { visibility: "visible" });

      // スマホの指追従は従来通り quickTo を使用。
      const angleTo = useMobileGesture
        ? gsap.quickTo(ringState, "angle", {
            duration: MOBILE_TWEEN_DURATION,
            ease: MOBILE_TWEEN_EASE,
            onUpdate: updateAngle,
          })
        : null;

      let inertiaTween: gsap.core.Tween | null = null;
      let lastMovementTime = 0;

      if (useMobileGesture) {
        InertiaPlugin.track(velocityTrackingTarget, "angle");
      }

      const interruptInertia = () => {
        if (!inertiaTween) return;
        inertiaTween.kill();
        inertiaTween = null;
        targetAngle = ringState.angle;
      };

      const startMobileInertia = () => {
        // 追従 tween のターゲット速度を使うと、停止直前の再加速につながる。
        // 画面に描画されている ringState.angle 自体の速度を引き継ぐ。
        const measuredVelocity = InertiaPlugin.getVelocity(velocityTrackingTarget, "angle");
        if (!Number.isFinite(measuredVelocity)) return;

        const velocity = Math.max(
          -MAX_ANGULAR_VELOCITY,
          Math.min(MAX_ANGULAR_VELOCITY, measuredVelocity),
        );
        if (Math.abs(velocity) < MIN_ANGULAR_VELOCITY) return;

        angleTo?.tween.pause();
        targetAngle = ringState.angle;

        inertiaTween = gsap.to(ringState, {
          inertia: {
            angle: { velocity },
            resistance: INERTIA_RESISTANCE,
            duration: { min: 0.25, max: 1.1 },
          },
          onUpdate: updateAngle,
          onComplete: () => {
            targetAngle = ringState.angle;
            inertiaTween = null;
          },
        });
      };

      // PCは入力ごとに速度を加え、同じフレームループ内で減衰させる。
      // 「75ms 待って別の初速で慣性を始める」切り替えをなくす。
      let desktopVelocity = 0;
      let isDesktopTickerActive = false;
      let lastDesktopTickTime = 0;

      const stopDesktopTicker = () => {
        if (!isDesktopTickerActive) return;
        gsap.ticker.remove(tickDesktop);
        isDesktopTickerActive = false;
      };

      const tickDesktop = (_time: number, deltaTime: number) => {
        // GSAPのlagSmoothingは長いフレーム間隔を短く補正するため、
        // バックグラウンド復帰の判定には実際の経過時間を使用する。
        const now = performance.now();
        const elapsedMs = now - lastDesktopTickTime;
        lastDesktopTickTime = now;

        if (elapsedMs > MAX_DESKTOP_IDLE_MS || Math.abs(desktopVelocity) < DESKTOP_STOP_VELOCITY) {
          desktopVelocity = 0;
          targetAngle = ringState.angle;
          stopDesktopTicker();
          return;
        }

        const dt = Math.min(Math.max(deltaTime, 0), MAX_FRAME_MS) / 1000;
        if (dt === 0) return;

        const decay = Math.exp(-DESKTOP_DECAY_PER_SECOND * dt);
        ringState.angle += (desktopVelocity * (1 - decay)) / DESKTOP_DECAY_PER_SECOND;
        desktopVelocity *= decay;
        updateAngle();
      };

      const startDesktopTicker = () => {
        if (isDesktopTickerActive) return;
        lastDesktopTickTime = performance.now();
        gsap.ticker.add(tickDesktop);
        isDesktopTickerActive = true;
      };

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
        if (maxScrollY <= 0) return;

        const middleScrollY = maxScrollY / 2;
        isRecentering = true;
        previousScrollY = middleScrollY;
        cancelAnimationFrame(recenterFrame1);
        cancelAnimationFrame(recenterFrame2);

        window.scrollTo({ top: middleScrollY, left: 0, behavior: "auto" });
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
        if (deltaY === 0) return;

        // 非表示タブから戻って最初のフレームより先にスクロールした場合も、
        // 古い速度を新しい入力に加算しない。
        if (
          isDesktopTickerActive &&
          performance.now() - lastDesktopTickTime > MAX_DESKTOP_IDLE_MS
        ) {
          desktopVelocity = 0;
          targetAngle = ringState.angle;
          lastDesktopTickTime = performance.now();
        }

        const nextAngle = getNextWorkOrbitAngle(targetAngle, deltaY, geometry.viewportHeight);
        const deltaAngle = nextAngle - targetAngle;
        targetAngle = nextAngle;
        desktopVelocity += deltaAngle * DESKTOP_DECAY_PER_SECOND;
        startDesktopTicker();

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
        if (!useMobileGesture || !event.isPrimary) return;

        interruptInertia();
        angleTo?.tween.pause();
        targetAngle = ringState.angle;
        lastMovementTime = 0;

        activePointerId = event.pointerId;
        previousPointerY = event.clientY;
        pointerStartY = event.clientY;
        didDrag = false;
      };

      const handlePointerMove = (event: PointerEvent) => {
        if (!useMobileGesture || activePointerId !== event.pointerId) return;

        if (Math.abs(event.clientY - pointerStartY) >= DRAG_THRESHOLD) {
          didDrag = true;
        }

        const deltaY = previousPointerY - event.clientY;
        previousPointerY = event.clientY;
        if (deltaY === 0) return;

        const deltaAngle = -deltaY * MOBILE_DRAG_RADIANS_PER_PIXEL;
        targetAngle += deltaAngle;
        lastMovementTime = performance.now();
        angleTo?.(targetAngle, ringState.angle);
      };

      const endPointerGesture = (event: PointerEvent) => {
        if (activePointerId !== event.pointerId) return;

        if (didDrag) {
          suppressClickRef.current = true;
          if (suppressClickTimeoutRef.current !== null) {
            window.clearTimeout(suppressClickTimeoutRef.current);
          }
          suppressClickTimeoutRef.current = window.setTimeout(() => {
            suppressClickRef.current = false;
            suppressClickTimeoutRef.current = null;
          }, 0);

          // キャンセル時や、最後の移動から長時間経った後は慣性を開始しない。
          if (
            event.type === "pointerup" &&
            performance.now() - lastMovementTime <= MAX_RELEASE_GAP_MS
          ) {
            startMobileInertia();
          }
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
      window.addEventListener("resize", handleResize, { passive: true });

      if (useMobileGesture) {
        orbit.style.touchAction = "none";
        orbit.style.userSelect = "none";
        orbit.addEventListener("pointerdown", handlePointerDown);
        orbit.addEventListener("pointermove", handlePointerMove);
        orbit.addEventListener("pointerup", endPointerGesture);
        orbit.addEventListener("pointercancel", endPointerGesture);
      } else if (!isMobileViewport) {
        history.scrollRestoration = "manual";
        window.addEventListener("scroll", handleScroll, { passive: true });
        recenterScroll();
      }

      return () => {
        window.removeEventListener("resize", handleResize);
        window.removeEventListener("scroll", handleScroll);
        stopDesktopTicker();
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

        inertiaTween?.kill();
        angleTo?.tween.kill();
        if (useMobileGesture) InertiaPlugin.untrack(velocityTrackingTarget, "angle");
        if (!isMobileViewport) history.scrollRestoration = previousScrollRestoration;
      };
    },
    {
      scope: orbitRef,
      dependencies: [itemCount, isMobileMenuOpen, isMobileViewport],
      revertOnUpdate: true,
    },
  );

  const shouldSuppressClick = () => {
    if (!suppressClickRef.current) return false;
    suppressClickRef.current = false;
    return true;
  };

  return { shouldSuppressClick };
}
