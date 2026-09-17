"use client";

import type { SyntheticEvent } from "react";

import type { Work } from "@/types/playlist-types";

import type { WorkMediaPhase } from "../../types/work-viewer.types";

import { gsap } from "gsap";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { withBasePath } from "@/lib/site-config";

import { useWorkMediaTransition } from "./use-work-media-transition";
import { getWorkMediaSize } from "./work-media.utils";
import { WorkNavigationControls } from "../work-navigation-controls/work-navigation-controls";

type WorkMediaProps = {
  work: Work;
  nextWork: Work | null;
  phase: WorkMediaPhase;
  isEntryReady: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onLightingComplete: () => void;
  onMainEnded: () => void;
  onExitComplete: () => void;
};

type MediaFrameSize = {
  width: number;
  height: number;
};

type NaturalMediaSize = {
  width: number;
  height: number;
};

const BORDER_FADE_DURATION_SECONDS = 0.5;

export function WorkMedia({
  work,
  nextWork,
  phase,
  isEntryReady,
  onPrevious,
  onNext,
  onLightingComplete,
  onMainEnded,
  onExitComplete,
}: WorkMediaProps) {
  const mainVideoRef = useRef<HTMLVideoElement>(null);

  const loopVideoRef = useRef<HTMLVideoElement>(null);

  const endLayerRef = useRef<HTMLDivElement>(null);

  const overlayRef = useRef<HTMLDivElement>(null);

  const borderRef = useRef<HTMLDivElement>(null);

  const naturalMediaSizeRef = useRef<NaturalMediaSize | null>(null);

  const [mediaFrameSize, setMediaFrameSize] = useState<MediaFrameSize | null>(null);

  const hasMediaFrame = mediaFrameSize !== null;

  useWorkMediaTransition({
    work,
    phase,
    isEntryReady,
    mainVideoRef,
    loopVideoRef,
    endLayerRef,
    overlayRef,
    onLightingComplete,
    onExitComplete,
  });

  useEffect(() => {
    const handleResize = () => {
      const naturalSize = naturalMediaSizeRef.current;

      if (!naturalSize) {
        return;
      }

      setMediaFrameSize(
        getWorkMediaSize(
          naturalSize.width,
          naturalSize.height,
          window.innerWidth,
          window.innerHeight,
        ),
      );
    };

    window.addEventListener("resize", handleResize, {
      passive: true,
    });

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const border = borderRef.current;

    if (!border || !isEntryReady || !hasMediaFrame) {
      return;
    }

    const tween = gsap.fromTo(
      border,
      {
        opacity: 0,
      },
      {
        opacity: 1,
        duration: BORDER_FADE_DURATION_SECONDS,
        ease: "power1.out",
      },
    );

    return () => {
      tween.kill();
    };
  }, [hasMediaFrame, isEntryReady]);

  const handleLoadedMetadata = (event: SyntheticEvent<HTMLVideoElement>) => {
    const video = event.currentTarget;

    const naturalSize = {
      width: video.videoWidth,
      height: video.videoHeight,
    };

    naturalMediaSizeRef.current = naturalSize;

    setMediaFrameSize(
      getWorkMediaSize(
        naturalSize.width,
        naturalSize.height,
        window.innerWidth,
        window.innerHeight,
      ),
    );
  };

  const handleMainEnded = () => {
    if (phase !== "main") {
      return;
    }

    onMainEnded();
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 md:right-[clamp(24px,4vw,72px)] md:left-auto md:translate-x-0"
        style={{
          width: mediaFrameSize ? `${mediaFrameSize.width}px` : 0,
          height: mediaFrameSize ? `${mediaFrameSize.height}px` : 0,
          visibility: mediaFrameSize && isEntryReady ? "visible" : "hidden",
        }}
      >
        <div className="relative h-full w-full overflow-hidden bg-black" aria-hidden="true">
          <video
            key={work.media.main}
            ref={mainVideoRef}
            src={withBasePath(work.media.main)}
            className="absolute inset-0 h-full w-full object-contain"
            style={{
              opacity: 1,
            }}
            preload="auto"
            muted
            playsInline
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={handleMainEnded}
          />

          <video
            key={work.media.loop}
            ref={loopVideoRef}
            src={withBasePath(work.media.loop)}
            className="absolute inset-0 h-full w-full object-contain"
            style={{
              opacity: 0,
              visibility: "hidden",
            }}
            preload="auto"
            muted
            playsInline
            loop
          />

          <div
            ref={endLayerRef}
            className="absolute inset-0"
            style={{
              opacity: 0,
              visibility: "hidden",
            }}
          >
            {hasMediaFrame && (
              <Image
                src={withBasePath(work.media.end)}
                alt=""
                fill
                sizes="(max-width: 767px) calc(100vw - 40px), 48vw"
                className="object-contain"
                unoptimized
              />
            )}
          </div>

          <div
            ref={overlayRef}
            className="absolute inset-0 z-10 bg-black"
            style={{
              opacity: 1,
            }}
          />

          <div
            ref={borderRef}
            className="absolute inset-0 z-20 border border-white"
            style={{
              opacity: 0,
            }}
          />
        </div>

        <WorkNavigationControls onPrevious={onPrevious} onNext={onNext} />
      </div>

      {nextWork && nextWork.id !== work.id && (
        <div className="absolute h-px w-px overflow-hidden opacity-0">
          <video src={withBasePath(nextWork.media.main)} preload="auto" muted playsInline />

          <video src={withBasePath(nextWork.media.loop)} preload="auto" muted playsInline />
        </div>
      )}
    </div>
  );
}
