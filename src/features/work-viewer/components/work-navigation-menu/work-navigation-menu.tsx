"use client";

import type { WorkViewerItem } from "../../types/work-viewer.types";

import { useEffect, useState, useSyncExternalStore } from "react";

import { WORK_VIEWER_MOBILE_BREAKPOINT } from "../../constants/work-viewer.constants";
import { WorkMenuToggle } from "../work-menu-toggle/work-menu-toggle";
import { WorkOrbit } from "../work-orbit/work-orbit";

type WorkNavigationMenuProps = {
  items: WorkViewerItem[];
  currentIndex: number;
  isEntryReady: boolean;
  onSelect: (index: number) => void;
};

const MOBILE_MEDIA_QUERY = `(max-width: ${WORK_VIEWER_MOBILE_BREAKPOINT - 1}px)`;

function subscribeToMobileViewport(callback: () => void) {
  const mediaQuery = window.matchMedia(MOBILE_MEDIA_QUERY);

  mediaQuery.addEventListener("change", callback);

  return () => {
    mediaQuery.removeEventListener("change", callback);
  };
}

function getMobileViewportSnapshot() {
  return window.matchMedia(MOBILE_MEDIA_QUERY).matches;
}

function getServerMobileViewportSnapshot() {
  return false;
}

export function WorkNavigationMenu({
  items,
  currentIndex,
  isEntryReady,
  onSelect,
}: WorkNavigationMenuProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isMobileViewport = useSyncExternalStore(
    subscribeToMobileViewport,
    getMobileViewportSnapshot,
    getServerMobileViewportSnapshot,
  );

  useEffect(() => {
    if (!isMobileViewport || !isMobileMenuOpen) {
      return;
    }

    const html = document.documentElement;

    const body = document.body;

    const previousHtmlOverflow = html.style.overflow;

    const previousBodyOverflow = body.style.overflow;

    const previousHtmlOverscroll = html.style.overscrollBehavior;

    const previousBodyOverscroll = body.style.overscrollBehavior;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    html.style.overscrollBehavior = "none";

    body.style.overscrollBehavior = "none";

    return () => {
      html.style.overflow = previousHtmlOverflow;

      body.style.overflow = previousBodyOverflow;

      html.style.overscrollBehavior = previousHtmlOverscroll;

      body.style.overscrollBehavior = previousBodyOverscroll;
    };
  }, [isMobileMenuOpen, isMobileViewport]);

  const handleSelect = (index: number) => {
    setIsMobileMenuOpen(false);

    onSelect(index);
  };

  const isOrbitInteractive = !isMobileViewport || isMobileMenuOpen;

  return (
    <>
      <WorkMenuToggle
        isOpen={isMobileMenuOpen}
        isEntryReady={isEntryReady}
        onClick={() => {
          setIsMobileMenuOpen((current) => !current);
        }}
      />

      <div
        id="work-mobile-menu"
        className={[
          "fixed inset-0 z-30 transition-opacity duration-300 ease-out",
          "md:contents",
          isMobileMenuOpen
            ? "opacity-100"
            : "pointer-events-none opacity-0 md:pointer-events-auto md:opacity-100",
        ].join(" ")}
        aria-hidden={isMobileViewport && !isMobileMenuOpen}
      >
        <div className="absolute inset-0 bg-black/80 md:hidden" />

        <WorkOrbit
          items={items}
          currentIndex={currentIndex}
          isEntryReady={isEntryReady}
          isMobileMenuOpen={isMobileMenuOpen}
          isMobileViewport={isMobileViewport}
          isInteractive={isOrbitInteractive}
          onSelect={handleSelect}
        />
      </div>
    </>
  );
}
