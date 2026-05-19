export default function Navbar({
  themeMode,
  cartCount,
  query,
  onQueryChange,
  onThemeToggle,
}) {
  return (
    <header className="border-b border-(--color-line) bg-(--color-surface) font-[var(--font-navbar)]">
      <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-(--color-accent) text-sm font-semibold text-black">
              DS
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-(--color-muted)">
                Data Strome
              </p>
              <p className="text-base font-semibold font-[var(--font-navbar)]">
                Product Operations
              </p>
            </div>
            <nav className="hidden items-center gap-5 text-xs font-semibold uppercase tracking-[0.25em] text-(--color-muted) lg:flex">
              <a className="text-(--color-foreground)" href="#">
                Catalog
              </a>
              <a className="hover:text-(--color-foreground)" href="#">
                Inventory
              </a>
              <a className="hover:text-(--color-foreground)" href="#">
                Orders
              </a>
              <a className="hover:text-(--color-foreground)" href="#">
                Analytics
              </a>
            </nav>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="rounded-xl border border-(--color-line) bg-(--color-background) px-3 py-2 text-xs font-semibold text-(--color-foreground) hover:border-(--color-accent)"
            >
              Notify
            </button>
            <button
              type="button"
              onClick={onThemeToggle}
              className="rounded-xl border border-(--color-line) bg-(--color-background) px-3 py-2 text-xs font-semibold text-(--color-foreground) hover:border-(--color-accent)"
            >
              {themeMode === "light" ? "Light" : "Dark"} mode
            </button>
            <div className="rounded-xl border border-(--color-line) bg-(--color-background) px-3 py-2 text-xs text-(--color-muted)">
              Cart {cartCount} items
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-(--color-surface-strong) text-xs font-semibold">
              HA
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-(--color-muted)">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
            </span>
            <input
              type="search"
              value={query}
              onChange={onQueryChange}
              placeholder="Search products, SKUs, vendors, or tags"
              className="w-full rounded-2xl border border-(--color-line) bg-(--color-background) px-11 py-3 text-sm text-(--color-foreground) placeholder:text-(--color-muted) focus:outline-none focus:ring-2 focus:ring-(--color-accent)"
            />
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-(--color-muted)">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
