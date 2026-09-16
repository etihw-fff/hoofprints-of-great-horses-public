type WorkMenuToggleProps = {
  isOpen: boolean;
  isEntryReady: boolean;
  onClick: () => void;
};

export function WorkMenuToggle({ isOpen, isEntryReady, onClick }: WorkMenuToggleProps) {
  return (
    <button
      type="button"
      className={[
        "fixed top-5 right-5 z-50 flex h-9 w-9 cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-white outline-none select-none",
        "transition-opacity duration-500 ease-out",
        "focus-visible:ring-1 focus-visible:ring-white",
        "md:hidden",
        isEntryReady
          ? "pointer-events-auto visible opacity-100"
          : "pointer-events-none invisible opacity-0",
      ].join(" ")}
      aria-label={isOpen ? "Close work menu" : "Open work menu"}
      aria-expanded={isOpen}
      aria-controls="work-mobile-menu"
      onClick={onClick}
    >
      <span className="relative block h-4 w-5">
        <span
          className={[
            "absolute top-1/2 left-0 block h-px w-full bg-current transition-transform duration-300",
            isOpen ? "translate-y-0 rotate-45" : "-translate-y-1",
          ].join(" ")}
        />

        <span
          className={[
            "absolute top-1/2 left-0 block h-px w-full bg-current transition-opacity duration-300",
            isOpen ? "opacity-0" : "opacity-100",
          ].join(" ")}
        />

        <span
          className={[
            "absolute top-1/2 left-0 block h-px w-full bg-current transition-transform duration-300",
            isOpen ? "translate-y-0 -rotate-45" : "translate-y-1",
          ].join(" ")}
        />
      </span>
    </button>
  );
}
