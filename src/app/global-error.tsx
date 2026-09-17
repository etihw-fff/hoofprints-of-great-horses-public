"use client";

import {
  fallbackActionStyle,
  FallbackScreen,
} from "@/components/ui/fallback-screen/fallback-screen";

import { satoshi } from "@/lib/fonts";

type GlobalErrorProps = {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
};

export function GlobalErrorContent({ error, reset }: GlobalErrorProps) {
  return (
    <FallbackScreen
      label="Error"
      title="Something went wrong"
      description="A critical error occurred. Please try again."
      reference={error.digest}
      action={
        <button type="button" style={fallbackActionStyle} onClick={reset}>
          Try again
        </button>
      }
    />
  );
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  return (
    <html lang="ja">
      <head>
        <title>Something went wrong | Hoofprints of Great Horses</title>
      </head>

      <body
        className={satoshi.variable}
        style={{
          margin: 0,
          backgroundColor: "#000000",
          fontFamily: "var(--font-satoshi), sans-serif",
        }}
      >
        <GlobalErrorContent error={error} reset={reset} />
      </body>
    </html>
  );
}
