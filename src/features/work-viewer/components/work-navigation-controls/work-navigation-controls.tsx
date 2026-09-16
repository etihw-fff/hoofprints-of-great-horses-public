type WorkNavigationControlsProps = {
  onPrevious: () => void;
  onNext: () => void;
};

export function WorkNavigationControls({ onPrevious, onNext }: WorkNavigationControlsProps) {
  return (
    <nav
      className="pointer-events-auto absolute top-full left-0 mt-4 grid w-full grid-cols-2 select-none"
      aria-label="Work navigation"
    >
      <button
        type="button"
        className="cursor-pointer border-0 bg-transparent p-0 text-left text-sm font-medium text-white uppercase outline-none focus-visible:ring-1 focus-visible:ring-white"
        onClick={onPrevious}
      >
        PREV
      </button>

      <button
        type="button"
        className="cursor-pointer border-0 bg-transparent p-0 text-right text-sm font-medium text-white uppercase outline-none focus-visible:ring-1 focus-visible:ring-white"
        onClick={onNext}
      >
        NEXT
      </button>
    </nav>
  );
}
