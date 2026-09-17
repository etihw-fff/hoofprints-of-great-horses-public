"use client";

type RootErrorProps = {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
};

export default function RootError({ error, reset }: RootErrorProps) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-black px-6 text-center text-white">
      <p className="mb-4 text-xs tracking-[0.2em] uppercase">Error</p>

      <h1 className="text-3xl font-medium md:text-5xl">Something went wrong</h1>

      <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
        An unexpected error occurred. Please try again.
      </p>

      {error.digest ? (
        <p className="mt-3 text-xs text-white/40">Reference: {error.digest}</p>
      ) : null}

      <button
        type="button"
        className="mt-8 border border-white px-5 py-2 text-sm transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        onClick={reset}
      >
        Try again
      </button>
    </main>
  );
}
