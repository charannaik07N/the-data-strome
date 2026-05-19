export default function ProductCard({
  product,
  quantity,
  isFavorite,
  isCompare,
  isSelected,
  onToggleFavorite,
  onToggleCompare,
  onToggleSelect,
  onSelectProduct,
  onAddToCart,
  onRemoveFromCart,
  onQuantityChange,
  formatPrice,
}) {
  return (
    <article className="group relative rounded-2xl border border-(--color-line) bg-(--color-surface) p-5 shadow-(--shadow) transition hover:-translate-y-0.5">
      <div className="absolute right-4 top-4 flex items-center gap-2 opacity-0 transition group-hover:opacity-100">
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
            isFavorite
              ? "border-(--color-accent) bg-(--color-accent) text-black"
              : "border-(--color-line) text-(--color-muted)"
          }`}
        >
          Save
        </button>
        <button
          type="button"
          onClick={() => onToggleCompare(product.id)}
          className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
            isCompare
              ? "border-(--color-accent) bg-(--color-accent) text-black"
              : "border-(--color-line) text-(--color-muted)"
          }`}
        >
          Compare
        </button>
      </div>

      <div className="flex items-start gap-4">
        <label className="mt-2 flex items-center">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => onToggleSelect(product.id)}
            className="h-4 w-4 accent-(--color-accent)"
            aria-label={`Select ${product.title}`}
          />
        </label>
        <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-xl border border-(--color-line) bg-(--color-background)">
          <img
            src={product.thumbnail || product.images?.[0]}
            alt={product.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="flex-1 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-(--color-muted)">
                {product.category}
              </p>
              <h3 className="mt-2 text-lg font-semibold font-[var(--font-display)]">
                {product.title}
              </h3>
            </div>
          </div>
          <p className="text-sm text-(--color-muted) overflow-hidden text-ellipsis [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical]">
            {product.description}
          </p>
          <div className="flex flex-wrap items-center gap-3 text-xs text-(--color-muted)">
            <span className="rounded-full border border-(--color-line) px-2 py-1">
              SKU {product.sku || "Auto"}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xl font-semibold text-(--color-foreground)">
              {formatPrice(product.price)}
            </span>
            <button
              type="button"
              onClick={() => onSelectProduct(product.id)}
              className="rounded-lg border border-(--color-line) px-3 py-2 text-xs font-semibold text-(--color-foreground) hover:border-(--color-accent)"
            >
              Quick view
            </button>
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        {quantity > 0 ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onQuantityChange(product.id, quantity - 1)}
              className="h-9 w-9 rounded-lg border border-(--color-line) text-lg text-(--color-foreground) hover:border-(--color-accent) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent)"
              aria-label={`Decrease quantity of ${product.title}`}
            >
              -
            </button>
            <span className="min-w-[2ch] text-center text-sm">{quantity}</span>
            <button
              type="button"
              onClick={() => onQuantityChange(product.id, quantity + 1)}
              className="h-9 w-9 rounded-lg border border-(--color-line) text-lg text-(--color-foreground) hover:border-(--color-accent) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent)"
              aria-label={`Increase quantity of ${product.title}`}
            >
              +
            </button>
            <button
              type="button"
              onClick={() => onRemoveFromCart(product.id)}
              className="rounded-lg border border-(--color-line) px-3 py-2 text-xs font-semibold text-(--color-muted) hover:border-(--color-accent)"
            >
              Remove
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="rounded-lg bg-(--color-accent) px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-black hover:bg-(--color-accent-strong) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent)"
          >
            Add to cart
          </button>
        )}
      </div>
    </article>
  );
}
