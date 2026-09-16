import type { RefObject } from "react";

import type { Work } from "@/types/playlist-types";

import type { WorkMediaPhase } from "../../types/work-viewer.types";

import { gsap } from "gsap";
import { useEffect } from "react";

import { LIGHTING_STEPS, LOOP_TO_END_TIMING, getOverlayOpacity } from "./work-media.utils";

type UseWorkMediaTransitionProps = {
  work: Work;
  phase: WorkMediaPhase;
  isEntryReady: boolean;
  mainVideoRef: RefObject<HTMLVideoElement | null>;
  loopVideoRef: RefObject<HTMLVideoElement | null>;
  endLayerRef: RefObject<HTMLDivElement | null>;
  overlayRef: RefObject<HTMLDivElement | null>;
  onLightingComplete: () => void;
  onExitComplete: () => void;
};

function playVideo(video: HTMLVideoElement) {
  void video.play().catch(() => undefined);
}

function pauseAndResetVideo(video: HTMLVideoElement) {
  video.pause();
  video.currentTime = 0;
}

export function useWorkMediaTransition({
  work,
  phase,
  isEntryReady,
  mainVideoRef,
  loopVideoRef,
  endLayerRef,
  overlayRef,
  onLightingComplete,
  onExitComplete,
}: UseWorkMediaTransitionProps) {
  useEffect(() => {
    const mainVideo = mainVideoRef.current;

    const loopVideo = loopVideoRef.current;

    const endLayer = endLayerRef.current;

    const overlay = overlayRef.current;

    if (!mainVideo || !loopVideo || !endLayer || !overlay) {
      return;
    }

    const mediaLayers: HTMLElement[] = [mainVideo, loopVideo, endLayer];

    const showLayer = (layer: HTMLElement) => {
      gsap.set(mediaLayers, {
        autoAlpha: 0,
      });

      gsap.set(layer, {
        autoAlpha: 1,
      });
    };

    if (!isEntryReady) {
      pauseAndResetVideo(mainVideo);

      pauseAndResetVideo(loopVideo);

      gsap.set(overlay, {
        opacity: 1,
      });

      return;
    }

    if (phase === "lighting") {
      pauseAndResetVideo(mainVideo);

      pauseAndResetVideo(loopVideo);

      showLayer(mainVideo);

      gsap.set(overlay, {
        opacity: 1,
      });

      mainVideo.load();
      loopVideo.load();

      let lightingStarted = false;

      let lightingTimeline: gsap.core.Timeline | null = null;

      const startLighting = () => {
        if (lightingStarted) {
          return;
        }

        lightingStarted = true;

        lightingTimeline = gsap.timeline();

        LIGHTING_STEPS.forEach((step) => {
          const opacity = getOverlayOpacity(step.level);

          lightingTimeline?.to(overlay, {
            opacity,
            duration: step.transitionMs / 1000,
            ease: "none",
          });

          if (step.holdMs > 0) {
            lightingTimeline?.to(overlay, {
              opacity,
              duration: step.holdMs / 1000,
              ease: "none",
            });
          }
        });

        lightingTimeline.call(() => {
          onLightingComplete();
        });
      };

      mainVideo.addEventListener("canplay", startLighting);

      if (mainVideo.readyState >= 3) {
        startLighting();
      }

      return () => {
        mainVideo.removeEventListener("canplay", startLighting);

        lightingTimeline?.kill();
      };
    }

    if (phase === "main") {
      showLayer(mainVideo);

      gsap.set(overlay, {
        opacity: 0,
      });

      playVideo(mainVideo);

      return;
    }

    if (phase === "loop") {
      mainVideo.pause();

      pauseAndResetVideo(loopVideo);

      showLayer(loopVideo);

      gsap.set(overlay, {
        opacity: 0,
      });

      playVideo(loopVideo);

      return;
    }

    const timeline = gsap.timeline();

    timeline.to(overlay, {
      opacity: 1,
      duration: LOOP_TO_END_TIMING.fadeToBlackMs / 1000,
      ease: "none",
    });

    timeline.call(() => {
      mainVideo.pause();
      loopVideo.pause();

      showLayer(endLayer);
    });

    timeline.to(overlay, {
      opacity: 1,
      duration: LOOP_TO_END_TIMING.blackBeforeEndMs / 1000,
      ease: "none",
    });

    timeline.to(overlay, {
      opacity: 0,
      duration: LOOP_TO_END_TIMING.fadeToEndMs / 1000,
      ease: "none",
    });

    timeline.to(overlay, {
      opacity: 0,
      duration: LOOP_TO_END_TIMING.endHoldMs / 1000,
      ease: "none",
    });

    timeline.to(overlay, {
      opacity: 1,
      duration: LOOP_TO_END_TIMING.fadeEndToBlackMs / 1000,
      ease: "none",
    });

    timeline.to(overlay, {
      opacity: 1,
      duration: LOOP_TO_END_TIMING.blackAfterEndMs / 1000,
      ease: "none",
    });

    timeline.call(() => {
      onExitComplete();
    });

    return () => {
      timeline.kill();
    };
  }, [
    phase,
    isEntryReady,
    work.media.end,
    work.media.loop,
    work.media.main,
    mainVideoRef,
    loopVideoRef,
    endLayerRef,
    overlayRef,
    onLightingComplete,
    onExitComplete,
  ]);
}
