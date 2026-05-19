export default function ResultsHeader({
  filteredCount,
  activeFilters,
  currentPage,
  totalPages,
  onPrevPage,
  onNextPage,
}) {
  return (
    <div className="grid gap-4 rounded-2xl border border-(--color-line) bg-(--color-surface) p-5 shadow-(--shadow) lg:grid-cols-[minmax(0,1fr)_240px] lg:items-center">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-(--color-muted)">
          Results
        </p>
        <h2 className="mt-2 text-2xl font-semibold font-[var(--font-display)]">
          {filteredCount} items ready for action
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {activeFilters.length === 0 ? (
            <span className="text-xs text-(--color-muted)">
              No active filters
            </span>
          ) : (
            activeFilters.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-(--color-line) bg-(--color-background) px-3 py-1 text-xs text-(--color-muted)"
              >
                {chip}
              </span>
            ))
          )}
        </div>
      </div>
      <div className="grid gap-3 text-xs text-(--color-muted)">
        <div className="flex items-center justify-between">
          <span>
            Page {currentPage} of {totalPages}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrevPage}
            disabled={currentPage === 1}
            className="rounded-lg border border-(--color-line) px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-(--color-foreground) transition hover:border-(--color-accent) disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent)"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={onNextPage}
            disabled={currentPage === totalPages}
            className="rounded-lg border border-(--color-line) px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-(--color-foreground) transition hover:border-(--color-accent) disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent)"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
