"use client";

import type { WorkViewerItem } from "../../types/work-viewer.types";

import { useRef } from "react";

import { useWorkOrbitMotion } from "./use-work-orbit-motion";
import { WorkOrbitItem } from "../work-orbit-item/work-orbit-item";

type WorkOrbitProps = {
  items: WorkViewerItem[];
  currentIndex: number;
  isEntryReady?: boolean;
  isMobileMenuOpen?: boolean;
  isMobileViewport?: boolean;
  isInteractive?: boolean;
  onSelect: (index: number) => void;
};

export function WorkOrbit({
  items,
  currentIndex,
  isEntryReady = true,
  isMobileMenuOpen = true,
  isMobileViewport = false,
  isInteractive = true,
  onSelect,
}: WorkOrbitProps) {
  const orbitRef = useRef<HTMLDivElement>(null);

  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  const { shouldSuppressClick } = useWorkOrbitMotion({
    orbitRef,
    itemRefs,
    itemCount: items.length,
    isMobileMenuOpen,
    isMobileViewport,
  });

  if (items.length === 0) {
    return null;
  }

  const handleSelect = (index: number) => {
    if (!isInteractive || shouldSuppressClick()) {
      return;
    }

    onSelect(index);
  };

  return (
    <div
      ref={orbitRef}
      className={[
        "fixed inset-0 z-10 overflow-hidden select-none",
        isInteractive ? "pointer-events-auto md:pointer-events-none" : "pointer-events-none",
      ].join(" ")}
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
          className="absolute top-0 left-0 md:will-change-transform"
          style={{
            width: "var(--work-orbit-item-width, 800px)",
            height: "var(--work-orbit-item-height, 80px)",
          }}
        >
          <WorkOrbitItem
            title={item.title}
            isCurrent={index === currentIndex}
            isEntryReady={isEntryReady}
            isInteractive={isInteractive}
            onSelect={() => {
              handleSelect(index);
            }}
          />
        </div>
      ))}
    </div>
  );
}
