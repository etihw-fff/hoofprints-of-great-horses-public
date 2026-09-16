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

  it("configures and starts the shuffle text effect on mount", () => {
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

  it("disposes the shuffle text effect on unmount", () => {
    const { unmount } = render(<WorkOrbitItem title="SILENT BLOOM" />);

    unmount();

    expect(disposeMock).toHaveBeenCalledTimes(1);
  });

  it("calls onSelect when clicked", () => {
    const onSelect = jest.fn();

    render(<WorkOrbitItem title="SILENT BLOOM" onSelect={onSelect} />);

    fireEvent.click(screen.getByRole("button"));

    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("renders the current item as outline text", () => {
    render(<WorkOrbitItem title="SILENT BLOOM" isCurrent />);

    const text = screen.getByText("SILENT BLOOM");

    expect(text.style.color).toBe("transparent");

    expect(text.style.getPropertyValue("-webkit-text-stroke")).toBe("1px #ffffff");
  });

  it("renders a non-current item as filled text", () => {
    render(<WorkOrbitItem title="SILENT BLOOM" isCurrent={false} />);

    const text = screen.getByText("SILENT BLOOM");

    expect(text.style.color).toBe("rgb(255, 255, 255)");

    expect(text.style.getPropertyValue("-webkit-text-stroke")).toBe("0 transparent");
  });
});
