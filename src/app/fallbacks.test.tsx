import { fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";

import RootError from "./error";
import GlobalError, { GlobalErrorContent } from "./global-error";
import Loading from "./loading";
import NotFound from "./not-found";

describe("app fallback screens", () => {
  describe("error.tsx", () => {
    it("shows the error message, reference, and capsule retry button", () => {
      const reset = jest.fn();

      const error = Object.assign(new Error("Test error"), {
        digest: "route-error-digest",
      });

      render(<RootError error={error} reset={reset} />);

      expect(screen.getByText("Error")).toBeVisible();

      expect(
        screen.getByRole("heading", {
          name: "Something went wrong",
        }),
      ).toBeVisible();

      expect(screen.getByText("An unexpected error occurred. Please try again.")).toBeVisible();

      expect(screen.getByText("Reference: route-error-digest")).toBeVisible();

      const retryButton = screen.getByRole("button", {
        name: "Try again",
      });

      expect(retryButton).toHaveStyle({
        borderRadius: "9999px",
        boxSizing: "border-box",
      });

      fireEvent.click(retryButton);

      expect(reset).toHaveBeenCalledTimes(1);
    });
  });

  describe("global-error.tsx", () => {
    it("renders the complete error document with the shared design", () => {
      const error = Object.assign(new Error("Critical test error"), {
        digest: "global-error-digest",
      });

      const html = renderToStaticMarkup(<GlobalError error={error} reset={() => undefined} />);

      expect(html).toContain('<html lang="ja">');

      expect(html).toContain("<title>Something went wrong | Hoofprints of Great Horses</title>");

      expect(html).toContain("Error");
      expect(html).toContain("Something went wrong");
      expect(html).toContain("A critical error occurred. Please try again.");
      expect(html).toContain("Reference: global-error-digest");
      expect(html).toContain("Try again");
      expect(html).toContain("border-radius:9999px");
      expect(html).toContain("box-sizing:border-box");
    });

    it("retries when the global error action is selected", () => {
      const reset = jest.fn();

      const error = Object.assign(new Error("Critical test error"), {
        digest: "global-error-digest",
      });

      render(<GlobalErrorContent error={error} reset={reset} />);

      const retryButton = screen.getByRole("button", {
        name: "Try again",
      });

      fireEvent.click(retryButton);

      expect(reset).toHaveBeenCalledTimes(1);
    });
  });

  describe("loading.tsx", () => {
    it("shows an accessible loading state", () => {
      render(<Loading />);

      expect(screen.getByRole("status")).toHaveTextContent("Loading");
    });
  });

  describe("not-found.tsx", () => {
    it("shows the 404 message and capsule home link", () => {
      render(<NotFound />);

      expect(screen.getByText("404")).toBeVisible();

      expect(
        screen.getByRole("heading", {
          name: "Page not found",
        }),
      ).toBeVisible();

      expect(screen.getByText("The page you are looking for does not exist.")).toBeVisible();

      const homeLink = screen.getByRole("link", {
        name: "Back to home",
      });

      expect(homeLink).toHaveAttribute("href", "/");

      expect(homeLink).toHaveStyle({
        borderRadius: "9999px",
        boxSizing: "border-box",
      });
    });
  });
});
