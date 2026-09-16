import Link from "next/link";

type WorkBackButtonProps = {
  isEntryReady: boolean;
};

export function WorkBackButton({ isEntryReady }: WorkBackButtonProps) {
  return (
    <Link
      href="/"
      aria-label="Back to categories"
      className={[
        "fixed top-5 left-5 z-50 flex h-9 w-9 items-center justify-center text-white outline-none select-none",
        "transition-opacity duration-500 ease-out",
        "focus-visible:ring-1 focus-visible:ring-white",
        "md:top-6 md:left-6",
        isEntryReady
          ? "pointer-events-auto visible opacity-100"
          : "pointer-events-none invisible opacity-0",
      ].join(" ")}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none">
        <path
          d="M15 18 9 12l6-6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
}
