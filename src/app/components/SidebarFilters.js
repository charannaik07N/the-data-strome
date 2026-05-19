export default function SidebarFilters({
  activeFiltersCount,
  onResetFilters,
  categoryOptions,
  filters,
  ratingOptions,
  priceLimits,
  onCategoryChange,
  onMinChange,
  onMaxChange,
  onRatingChange,
}) {
  return (
    <aside className="h-fit rounded-2xl border border-(--color-line) bg-(--color-surface) p-5 shadow-(--shadow) lg:sticky lg:top-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-(--color-muted)">
            Filters
          </h2>
          {activeFiltersCount > 0 ? (
            <span className="rounded-full border border-(--color-line) bg-(--color-background) px-2 py-0.5 text-[0.65rem] font-semibold text-(--color-muted)">
              {activeFiltersCount}
            </span>
          ) : null}
        </div>
        {activeFiltersCount > 0 ? (
          <button
            type="button"
            onClick={onResetFilters}
            className="text-xs font-semibold text-(--color-accent) hover:text-(--color-accent-strong)"
          >
            Reset
          </button>
        ) : null}
      </div>

      <div className="mt-4 rounded-xl border border-(--color-line) bg-(--color-background) px-3 py-2 text-xs">
        <label className="text-[0.65rem] uppercase tracking-[0.3em] text-(--color-muted)">
          Saved views
        </label>
        <select className="mt-2 w-full rounded-lg border border-(--color-line) bg-(--color-surface) px-3 py-2 text-xs text-(--color-foreground)">
          <option>All products</option>
          <option>Low stock watchlist</option>
          <option>High margin focus</option>
        </select>
      </div>

      <div className="mt-5 space-y-4 text-sm">
        <details
          open
          className="rounded-xl border border-(--color-line) bg-(--color-background) p-4"
        >
          <summary className="cursor-pointer text-xs font-semibold uppercase tracking-[0.3em] text-(--color-muted)">
            Category
          </summary>
          <div className="mt-4 grid gap-2">
            {categoryOptions.map((category) => (
              <label
                key={category}
                className="flex items-center justify-between rounded-lg border border-transparent px-2 py-2 text-xs font-semibold text-(--color-foreground) hover:border-(--color-accent)"
              >
                <span className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="category"
                    checked={filters.category === category}
                    onChange={() => onCategoryChange(category)}
                    className="h-3.5 w-3.5 accent-(--color-accent)"
                  />
                  {category}
                </span>
              </label>
            ))}
          </div>
        </details>

        <details
          open
          className="rounded-xl border border-(--color-line) bg-(--color-background) p-4"
        >
          <summary className="cursor-pointer text-xs font-semibold uppercase tracking-[0.3em] text-(--color-muted)">
            Price range
          </summary>
          <div className="mt-4 grid gap-3">
            <input
              type="range"
              min={priceLimits.min}
              max={priceLimits.max}
              value={filters.priceRange.max}
              onChange={onMaxChange}
              className="accent-(--color-accent)"
            />
            <div className="grid grid-cols-2 gap-3">
              <label className="grid gap-2 text-xs text-(--color-muted)">
                Min
                <input
                  type="number"
                  value={filters.priceRange.min}
                  min={priceLimits.min}
                  max={priceLimits.max}
                  onChange={onMinChange}
                  className="rounded-lg border border-(--color-line) bg-(--color-surface) px-3 py-2 text-sm text-(--color-foreground)"
                />
              </label>
              <label className="grid gap-2 text-xs text-(--color-muted)">
                Max
                <input
                  type="number"
                  value={filters.priceRange.max}
                  min={priceLimits.min}
                  max={priceLimits.max}
                  onChange={onMaxChange}
                  className="rounded-lg border border-(--color-line) bg-(--color-surface) px-3 py-2 text-sm text-(--color-foreground)"
                />
              </label>
            </div>
          </div>
        </details>

        <details
          open
          className="rounded-xl border border-(--color-line) bg-(--color-background) p-4"
        >
          <summary className="cursor-pointer text-xs font-semibold uppercase tracking-[0.3em] text-(--color-muted)">
            Rating
          </summary>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {ratingOptions.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => onRatingChange(value)}
                className={`rounded-lg border px-3 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent) ${
                  filters.rating === value
                    ? "border-(--color-accent) bg-(--color-accent) text-black"
                    : "border-(--color-line) text-(--color-foreground) hover:border-(--color-accent)"
                }`}
              >
                {value === 0 ? "All" : `${value}+`}
              </button>
            ))}
          </div>
        </details>
      </div>
    </aside>
  );
}
