"use client";

import type { Work } from "@/types/playlist-types";

import type { WorkViewerItem } from "../../types/work-viewer.types";

import { useMemo } from "react";

import { useWorkViewerState } from "../../hooks/use-work-viewer-state";
import { WorkBackButton } from "../work-back-button/work-back-button";
import { WorkMedia } from "../work-media/work-media";
import { WorkNavigationMenu } from "../work-navigation-menu/work-navigation-menu";

type WorkViewerProps = {
  works: Work[];
};

export function WorkViewer({ works }: WorkViewerProps) {
  const items = useMemo<WorkViewerItem[]>(
    () =>
      works.map(({ id, title }) => ({
        id,
        title,
      })),
    [works],
  );

  const {
    currentIndex,
    pendingIndex,
    phase,
    isEntryReady,
    select,
    selectPrevious,
    selectNext,
    lightingComplete,
    mainEnded,
    exitComplete,
  } = useWorkViewerState(works.length);

  const currentWork = works[currentIndex] ?? works[0];

  if (!currentWork) {
    return null;
  }

  const nextWork = pendingIndex === null ? null : (works[pendingIndex] ?? null);

  return (
    <>
      <WorkBackButton isEntryReady={isEntryReady} />

      <WorkMedia
        work={currentWork}
        nextWork={nextWork}
        phase={phase}
        isEntryReady={isEntryReady}
        onPrevious={selectPrevious}
        onNext={selectNext}
        onLightingComplete={lightingComplete}
        onMainEnded={mainEnded}
        onExitComplete={exitComplete}
      />

      <WorkNavigationMenu
        items={items}
        currentIndex={currentIndex}
        isEntryReady={isEntryReady}
        onSelect={select}
      />
    </>
  );
}
