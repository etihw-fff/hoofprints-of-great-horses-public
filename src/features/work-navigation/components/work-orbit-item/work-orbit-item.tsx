"use client";

import { useLayoutEffect, useRef } from "react";
import ShuffleText from "shuffle-text";

type WorkOrbitItemProps = {
  title: string;
  isCurrent?: boolean;
  onSelect?: () => void;
};

const MIN_SHUFFLE_DURATION = 900;
const MAX_SHUFFLE_DURATION = 1500;

function getRandomShuffleDuration() {
  return Math.round(
    MIN_SHUFFLE_DURATION + Math.random() * (MAX_SHUFFLE_DURATION - MIN_SHUFFLE_DURATION),
  );
}

export function WorkOrbitItem({ title, isCurrent = false, onSelect }: WorkOrbitItemProps) {
  const textRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const element = textRef.current;

    if (!element) {
      return;
    }

    element.textContent = title;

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
  }, [title]);

  return (
    <button
      type="button"
      className="pointer-events-auto block h-full w-full cursor-pointer border-0 bg-transparent p-0 text-left font-[inherit]"
      onClick={onSelect}
    >
      <p
        ref={textRef}
        className="m-0 w-full text-left leading-[normal] font-medium tracking-normal whitespace-nowrap uppercase"
        style={{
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
