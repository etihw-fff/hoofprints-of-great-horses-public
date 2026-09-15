import type { Route } from "next";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const CONTENT_HIDE_DELAY_MS = 1000;
const NAVIGATION_DELAY_MS = 1500;

type ExitPhase = "idle" | "panels-hidden" | "content-hidden";

export function useCategoryOrbitTransition() {
  const router = useRouter();

  const [exitPhase, setExitPhase] = useState<ExitPhase>("idle");

  const isTransitioningRef = useRef(false);
  const timerIdsRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timerIdsRef.current.forEach((timerId) => {
        window.clearTimeout(timerId);
      });
    };
  }, []);

  function startTransition(href: Route) {
    if (isTransitioningRef.current) {
      return;
    }

    isTransitioningRef.current = true;

    setExitPhase("panels-hidden");

    const hideContentTimerId = window.setTimeout(() => {
      setExitPhase("content-hidden");
    }, CONTENT_HIDE_DELAY_MS);

    const navigateTimerId = window.setTimeout(() => {
      router.push(href);
    }, NAVIGATION_DELAY_MS);

    timerIdsRef.current = [hideContentTimerId, navigateTimerId];
  }

  return {
    hidePanels: exitPhase !== "idle",
    hideContent: exitPhase === "content-hidden",
    startTransition,
  };
}
