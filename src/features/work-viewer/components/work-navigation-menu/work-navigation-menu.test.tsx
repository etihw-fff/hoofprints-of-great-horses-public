import type { WorkViewerItem } from "../../types/work-viewer.types";

import { fireEvent, render, screen } from "@testing-library/react";

import { WorkNavigationMenu } from "./work-navigation-menu";

jest.mock("../work-orbit/work-orbit", () => ({
  WorkOrbit: ({
    isInteractive,
    onSelect,
  }: {
    isInteractive: boolean;
    onSelect: (index: number) => void;
  }) => (
    <button
      type="button"
      data-testid="mock-orbit"
      disabled={!isInteractive}
      onClick={() => {
        onSelect(1);
      }}
    >
      Select work
    </button>
  ),
}));

const items: WorkViewerItem[] = [
  {
    id: "work-1",
    title: "WORK 1",
  },
  {
    id: "work-2",
    title: "WORK 2",
  },
];

describe("WorkNavigationMenu", () => {
  const originalMatchMedia = window.matchMedia;

  beforeEach(() => {
    window.matchMedia = jest.fn().mockImplementation((query: string) => ({
      matches: true,
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }));
  });

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
  });

  it("opens the mobile menu and makes the orbit interactive", () => {
    render(
      <WorkNavigationMenu items={items} currentIndex={0} isEntryReady onSelect={() => undefined} />,
    );

    expect(screen.getByTestId("mock-orbit")).toBeDisabled();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Open work menu",
      }),
    );

    expect(screen.getByTestId("mock-orbit")).toBeEnabled();

    expect(
      screen.getByRole("button", {
        name: "Close work menu",
      }),
    ).toHaveAttribute("aria-expanded", "true");
  });

  it("closes the menu after a work is selected", () => {
    const onSelect = jest.fn();

    render(<WorkNavigationMenu items={items} currentIndex={0} isEntryReady onSelect={onSelect} />);

    fireEvent.click(
      screen.getByRole("button", {
        name: "Open work menu",
      }),
    );

    fireEvent.click(screen.getByTestId("mock-orbit"));

    expect(onSelect).toHaveBeenCalledWith(1);

    expect(
      screen.getByRole("button", {
        name: "Open work menu",
      }),
    ).toHaveAttribute("aria-expanded", "false");
  });
});
