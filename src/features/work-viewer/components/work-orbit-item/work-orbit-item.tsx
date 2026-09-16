"use client";

import { useLayoutEffect, useRef } from "react";
import ShuffleText from "shuffle-text";

type WorkOrbitItemProps = {
  title: string;
  isCurrent?: boolean;
  isEntryReady?: boolean;
  isInteractive?: boolean;
  onSelect?: () => void;
};

const MIN_SHUFFLE_DURATION = 900;
const MAX_SHUFFLE_DURATION = 1500;

function getRandomShuffleDuration() {
  return Math.round(
    MIN_SHUFFLE_DURATION + Math.random() * (MAX_SHUFFLE_DURATION - MIN_SHUFFLE_DURATION),
  );
}

export function WorkOrbitItem({
  title,
  isCurrent = false,
  isEntryReady = true,
  isInteractive = true,
  onSelect,
}: WorkOrbitItemProps) {
  const textRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const element = textRef.current;

    if (!element) {
      return;
    }

    element.textContent = title;

    if (!isEntryReady) {
      return;
    }

    const prefersReducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    if (prefersReducedMotion) {
      return;
    }

    const shuffleText = new ShuffleText(element);

    shuffleText.emptyCharacter = "";

    shuffleText.duration = getRandomShuffleDuration();

    shuffleText.start();

    return () => {
      shuffleText.dispose();
    };
  }, [isEntryReady, title]);

  return (
    <button
      type="button"
      tabIndex={isInteractive ? 0 : -1}
      aria-disabled={!isInteractive}
      className={[
        "block h-full w-full border-0 bg-transparent p-0 text-left font-[inherit] outline-none select-none",
        isInteractive
          ? "pointer-events-auto cursor-pointer"
          : "pointer-events-none md:pointer-events-auto md:cursor-pointer",
      ].join(" ")}
      onClick={isInteractive ? onSelect : undefined}
    >
      <p
        ref={textRef}
        className="m-0 w-full text-left leading-[normal] font-medium tracking-normal whitespace-nowrap uppercase"
        style={{
          visibility: isEntryReady ? "visible" : "hidden",
          fontSize: "var(--work-orbit-font-size, 42px)",
          color: isCurrent ? "transparent" : "#ffffff",
          WebkitTextStroke: isCurrent ? "1px #ffffff" : "0 transparent",
        }}
      >
        {title}
      </p>
    </button>
  );
}
