"use client";

import {
  fallbackActionStyle,
  FallbackScreen,
} from "@/components/ui/fallback-screen/fallback-screen";

type RootErrorProps = {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
};

export default function RootError({ error, reset }: RootErrorProps) {
  return (
    <FallbackScreen
      label="Error"
      title="Something went wrong"
      description="An unexpected error occurred. Please try again."
      reference={error.digest}
      action={
        <button type="button" style={fallbackActionStyle} onClick={reset}>
          Try again
        </button>
      }
    />
  );
}
