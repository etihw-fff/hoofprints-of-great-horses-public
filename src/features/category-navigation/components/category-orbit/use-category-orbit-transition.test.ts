import type { Route } from "next";

import { act, renderHook } from "@testing-library/react";

import { useCategoryOrbitTransition } from "./use-category-orbit-transition";

const mockPush = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

describe("useCategoryOrbitTransition", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    mockPush.mockClear();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("runs the exit sequence in the correct order", () => {
    const { result } = renderHook(() => useCategoryOrbitTransition());

    expect(result.current.hidePanels).toBe(false);
    expect(result.current.hideContent).toBe(false);

    act(() => {
      result.current.startTransition("/sunday-silence" as Route);
    });

    expect(result.current.hidePanels).toBe(true);
    expect(result.current.hideContent).toBe(false);
    expect(mockPush).not.toHaveBeenCalled();

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    expect(result.current.hidePanels).toBe(true);
    expect(result.current.hideContent).toBe(true);
    expect(mockPush).not.toHaveBeenCalled();

    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(mockPush).toHaveBeenCalledTimes(1);
    expect(mockPush).toHaveBeenCalledWith("/sunday-silence");
  });

  it("ignores additional transitions while one is already running", () => {
    const { result } = renderHook(() => useCategoryOrbitTransition());

    act(() => {
      result.current.startTransition("/sunday-silence" as Route);
      result.current.startTransition("/deep-impact" as Route);
    });

    act(() => {
      jest.advanceTimersByTime(1500);
    });

    expect(mockPush).toHaveBeenCalledTimes(1);
    expect(mockPush).toHaveBeenCalledWith("/sunday-silence");
  });
});
