import type { WorkMediaPhase } from "../types/work-viewer.types";

import { useCallback, useEffect, useReducer, useState } from "react";

import { WORK_VIEWER_ENTRY_DELAY_MS } from "../constants/work-viewer.constants";

export type WorkViewerState = {
  currentIndex: number;
  pendingIndex: number | null;
  phase: WorkMediaPhase;
};

export type WorkViewerAction =
  | {
      type: "select";
      index: number;
    }
  | {
      type: "lighting-complete";
    }
  | {
      type: "main-ended";
    }
  | {
      type: "exit-complete";
    };

export const initialWorkViewerState: WorkViewerState = {
  currentIndex: 0,
  pendingIndex: null,
  phase: "lighting",
};

export function getPreviousWorkIndex(index: number, length: number) {
  if (length <= 0) {
    return 0;
  }

  return (index - 1 + length) % length;
}

export function getNextWorkIndex(index: number, length: number) {
  if (length <= 0) {
    return 0;
  }

  return (index + 1) % length;
}

export function workViewerReducer(
  state: WorkViewerState,
  action: WorkViewerAction,
): WorkViewerState {
  switch (action.type) {
    case "select": {
      if (action.index === state.currentIndex) {
        return {
          ...state,
          pendingIndex: null,
        };
      }

      return {
        ...state,
        pendingIndex: action.index,
        phase: "exit",
      };
    }

    case "lighting-complete": {
      if (state.phase !== "lighting") {
        return state;
      }

      return {
        ...state,
        phase: "main",
      };
    }

    case "main-ended": {
      if (state.phase !== "main") {
        return state;
      }

      return {
        ...state,
        phase: state.pendingIndex === null ? "loop" : "exit",
      };
    }

    case "exit-complete": {
      if (state.phase !== "exit") {
        return state;
      }

      if (state.pendingIndex === null) {
        return {
          ...state,
          phase: "loop",
        };
      }

      return {
        currentIndex: state.pendingIndex,
        pendingIndex: null,
        phase: "lighting",
      };
    }

    default: {
      const exhaustiveCheck: never = action;

      return exhaustiveCheck;
    }
  }
}

export function useWorkViewerState(worksLength: number) {
  const [state, dispatch] = useReducer(workViewerReducer, initialWorkViewerState);

  const [isEntryReady, setIsEntryReady] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setIsEntryReady(true);
    }, WORK_VIEWER_ENTRY_DELAY_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, []);

  const select = useCallback(
    (index: number) => {
      if (index < 0 || index >= worksLength) {
        return;
      }

      dispatch({
        type: "select",
        index,
      });
    },
    [worksLength],
  );

  const selectPrevious = useCallback(() => {
    if (worksLength <= 1) {
      return;
    }

    const baseIndex = state.pendingIndex ?? state.currentIndex;

    select(getPreviousWorkIndex(baseIndex, worksLength));
  }, [select, state.currentIndex, state.pendingIndex, worksLength]);

  const selectNext = useCallback(() => {
    if (worksLength <= 1) {
      return;
    }

    const baseIndex = state.pendingIndex ?? state.currentIndex;

    select(getNextWorkIndex(baseIndex, worksLength));
  }, [select, state.currentIndex, state.pendingIndex, worksLength]);

  const lightingComplete = useCallback(() => {
    dispatch({
      type: "lighting-complete",
    });
  }, []);

  const mainEnded = useCallback(() => {
    dispatch({
      type: "main-ended",
    });
  }, []);

  const exitComplete = useCallback(() => {
    dispatch({
      type: "exit-complete",
    });
  }, []);

  return {
    ...state,
    isEntryReady,
    select,
    selectPrevious,
    selectNext,
    lightingComplete,
    mainEnded,
    exitComplete,
  };
}
