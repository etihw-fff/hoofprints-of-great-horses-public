import { act, renderHook } from "@testing-library/react";

import {
  getNextWorkIndex,
  getPreviousWorkIndex,
  useWorkViewerState,
  workViewerReducer,
} from "./use-work-viewer-state";

describe("workViewerReducer", () => {
  it("starts exit immediately when another work is selected", () => {
    const state = workViewerReducer(
      {
        currentIndex: 0,
        pendingIndex: null,
        phase: "main",
      },
      {
        type: "select",
        index: 2,
      },
    );

    expect(state).toEqual({
      currentIndex: 0,
      pendingIndex: 2,
      phase: "exit",
    });
  });

  it("replaces the pending work while exit is running", () => {
    const state = workViewerReducer(
      {
        currentIndex: 0,
        pendingIndex: 1,
        phase: "exit",
      },
      {
        type: "select",
        index: 2,
      },
    );

    expect(state.pendingIndex).toBe(2);

    expect(state.phase).toBe("exit");
  });

  it("changes current work only after exit completes", () => {
    const state = workViewerReducer(
      {
        currentIndex: 0,
        pendingIndex: 2,
        phase: "exit",
      },
      {
        type: "exit-complete",
      },
    );

    expect(state).toEqual({
      currentIndex: 2,
      pendingIndex: null,
      phase: "lighting",
    });
  });

  it("moves from main to loop when no next work is pending", () => {
    const state = workViewerReducer(
      {
        currentIndex: 0,
        pendingIndex: null,
        phase: "main",
      },
      {
        type: "main-ended",
      },
    );

    expect(state.phase).toBe("loop");
  });

  it("ignores stale lighting completion after exit has started", () => {
    const state = workViewerReducer(
      {
        currentIndex: 0,
        pendingIndex: 1,
        phase: "exit",
      },
      {
        type: "lighting-complete",
      },
    );

    expect(state.phase).toBe("exit");
  });
});

describe("work navigation indexes", () => {
  it("wraps previous from the first work to the last", () => {
    expect(getPreviousWorkIndex(0, 4)).toBe(3);
  });

  it("wraps next from the last work to the first", () => {
    expect(getNextWorkIndex(3, 4)).toBe(0);
  });
});

describe("useWorkViewerState", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("reveals the viewer after one second", () => {
    const { result } = renderHook(() => useWorkViewerState(3));

    expect(result.current.isEntryReady).toBe(false);

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    expect(result.current.isEntryReady).toBe(true);
  });

  it("uses pending work as the base for repeated next navigation", () => {
    const { result } = renderHook(() => useWorkViewerState(4));

    act(() => {
      result.current.selectNext();
    });

    expect(result.current.pendingIndex).toBe(1);

    act(() => {
      result.current.selectNext();
    });

    expect(result.current.pendingIndex).toBe(2);
  });

  it("wraps previous navigation", () => {
    const { result } = renderHook(() => useWorkViewerState(4));

    act(() => {
      result.current.selectPrevious();
    });

    expect(result.current.pendingIndex).toBe(3);
  });
});
