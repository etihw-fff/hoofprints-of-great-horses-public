"use client";

import type { CategoryInfo } from "@/types/playlist-types";

import styles from "./category-orbit.module.scss";
import { useCategoryOrbitAnimation } from "./use-category-orbit-animation";
import { useCategoryOrbitTransition } from "./use-category-orbit-transition";
import { CategoryOrbitPanel } from "../category-orbit-panel/category-orbit-panel";
import { CategoryOrbitPreview } from "../category-orbit-preview/category-orbit-preview";

type CategoryOrbitProps = {
  items: readonly CategoryInfo[];
};

const ORBIT_RADIUS_PX = 400;

export function CategoryOrbit({ items }: CategoryOrbitProps) {
  const {
    activeIndex,
    stageRef,
    orbitRef,
    previewRef,
    panelAngleStepDeg,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handlePointerCancel,
    handlePointerLeave,
    handleClickCapture,
  } = useCategoryOrbitAnimation(items.length);

  const { hidePanels, hideContent, startTransition } = useCategoryOrbitTransition();

  const activeItem = items[activeIndex];

  if (!activeItem) {
    return null;
  }

  return (
    <div
      className={styles.slider}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onPointerLeave={handlePointerLeave}
      onClickCapture={handleClickCapture}
    >
      <div ref={stageRef} className={styles.stage}>
        <div ref={orbitRef} className={styles.orbit}>
          {!hidePanels && (
            <ul className={styles.panelList}>
              {items.map((item, index) => {
                const panelAngleDeg = index * panelAngleStepDeg;
                const isActiveImage = item.image.src === activeItem.image.src;

                return (
                  <li
                    key={item.id}
                    className={styles.panel}
                    style={{
                      transform: `rotateY(${panelAngleDeg}deg) translateZ(${ORBIT_RADIUS_PX}px)`,
                    }}
                  >
                    <CategoryOrbitPanel
                      item={item}
                      eager={isActiveImage}
                      onSelect={startTransition}
                    />
                  </li>
                );
              })}
            </ul>
          )}

          {!hideContent && (
            <div ref={previewRef} className={styles.preview}>
              <CategoryOrbitPreview item={activeItem} onSelect={startTransition} />
            </div>
          )}
        </div>
      </div>

      {!hideContent && <p className={styles.title}>{activeItem.title}</p>}
    </div>
  );
}
