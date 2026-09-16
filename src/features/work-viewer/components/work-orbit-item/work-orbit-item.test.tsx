import { fireEvent, render, screen } from "@testing-library/react";
import ShuffleText from "shuffle-text";

import { WorkOrbitItem } from "./work-orbit-item";

const startMock = jest.fn();
const disposeMock = jest.fn();

jest.mock("shuffle-text", () => ({
  __esModule: true,
  default: jest.fn().mockImplementation(() => ({
    emptyCharacter: "-",
    duration: 600,
    start: startMock,
    dispose: disposeMock,
  })),
}));

describe("WorkOrbitItem", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    jest.spyOn(Math, "random").mockReturnValue(0.5);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("configures and starts shuffle text after entry is ready", () => {
    render(<WorkOrbitItem title="SILENT BLOOM" />);

    const ShuffleTextMock = jest.mocked(ShuffleText);

    expect(ShuffleTextMock).toHaveBeenCalledTimes(1);

    const instance = ShuffleTextMock.mock.results[0]?.value as {
      emptyCharacter: string;
      duration: number;
    };

    expect(instance.emptyCharacter).toBe("");

    expect(instance.duration).toBe(1200);

    expect(startMock).toHaveBeenCalledTimes(1);
  });

  it("does not start shuffle text before entry is ready", () => {
    render(<WorkOrbitItem title="SILENT BLOOM" isEntryReady={false} />);

    expect(ShuffleText).not.toHaveBeenCalled();
  });

  it("disposes the shuffle effect on unmount", () => {
    const { unmount } = render(<WorkOrbitItem title="SILENT BLOOM" />);

    unmount();

    expect(disposeMock).toHaveBeenCalledTimes(1);
  });

  it("calls onSelect when interactive and clicked", () => {
    const onSelect = jest.fn();

    render(<WorkOrbitItem title="SILENT BLOOM" onSelect={onSelect} />);

    fireEvent.click(screen.getByRole("button"));

    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("does not call onSelect when non-interactive", () => {
    const onSelect = jest.fn();

    render(<WorkOrbitItem title="SILENT BLOOM" isInteractive={false} onSelect={onSelect} />);

    fireEvent.click(screen.getByRole("button"));

    expect(onSelect).not.toHaveBeenCalled();
  });

  it("renders current work as outline text", () => {
    render(<WorkOrbitItem title="SILENT BLOOM" isCurrent />);

    const text = screen.getByText("SILENT BLOOM");

    expect(text.style.color).toBe("transparent");

    expect(text.style.getPropertyValue("-webkit-text-stroke")).toBe("1px #ffffff");
  });

  it("renders non-current work as filled text", () => {
    render(<WorkOrbitItem title="SILENT BLOOM" isCurrent={false} />);

    const text = screen.getByText("SILENT BLOOM");

    expect(text.style.color).toBe("rgb(255, 255, 255)");
  });
});
