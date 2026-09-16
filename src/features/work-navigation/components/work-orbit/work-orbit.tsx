"use client";

import type { WorkNavigationItem } from "../../types/work-navigation.types";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useRef, useState } from "react";

import {
  getNextWorkOrbitAngle,
  getWorkOrbitAngleIncrement,
  getWorkOrbitGeometry,
} from "./work-orbit.utils";
import { WorkOrbitItem } from "../work-orbit-item/work-orbit-item";

gsap.registerPlugin(useGSAP);

type WorkOrbitProps = {
  items: WorkNavigationItem[];
};

const TWEEN_DURATION = 0.05;
const TWEEN_EASE = "elastic.out(1, 0.3)";

const RECENTER_MARGIN_VIEWPORTS = 4;

export function WorkOrbit({ items }: WorkOrbitProps) {
  const orbitRef = useRef<HTMLDivElement>(null);

  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  const [currentIndex, setCurrentIndex] = useState(0);

  useGSAP(
    () => {
      const orbit = orbitRef.current;

      if (!orbit || items.length === 0) {
        return;
      }

      const elements = itemRefs.current
        .slice(0, items.length)
        .filter((element): element is HTMLDivElement => element !== null);

      if (elements.length === 0) {
        return;
      }

      const angleIncrement = getWorkOrbitAngleIncrement(items.length);

      let geometry = getWorkOrbitGeometry(window.innerWidth, window.innerHeight);

      const ringState = {
        angle: 0,
      };

      let targetAngle = 0;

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
        duration: TWEEN_DURATION,
        ease: TWEEN_EASE,
        onUpdate: render,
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

      history.scrollRestoration = "manual";

      window.addEventListener("scroll", handleScroll, {
        passive: true,
      });

      window.addEventListener("resize", handleResize, {
        passive: true,
      });

      recenterScroll();

      return () => {
        window.removeEventListener("scroll", handleScroll);

        window.removeEventListener("resize", handleResize);

        cancelAnimationFrame(recenterFrame1);

        cancelAnimationFrame(recenterFrame2);

        cancelAnimationFrame(resizeFrame);

        angleTo.tween.kill();

        history.scrollRestoration = previousScrollRestoration;
      };
    },
    {
      scope: orbitRef,
      dependencies: [items],
      revertOnUpdate: true,
    },
  );

  if (items.length === 0) {
    return null;
  }

  return (
    <div
      ref={orbitRef}
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{
        visibility: "hidden",
      }}
    >
      {items.map((item, index) => (
        <div
          key={`${item.id}-${index}`}
          ref={(element) => {
            itemRefs.current[index] = element;
          }}
          className="absolute top-0 left-0 will-change-transform"
          style={{
            width: "var(--work-orbit-item-width, 800px)",
            height: "var(--work-orbit-item-height, 80px)",
          }}
        >
          <WorkOrbitItem
            title={item.title}
            isCurrent={index === currentIndex}
            onSelect={() => {
              setCurrentIndex(index);
            }}
          />
        </div>
      ))}
    </div>
  );
}
