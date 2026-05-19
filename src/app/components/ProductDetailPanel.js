export default function ProductDetailPanel({
  detailStatus,
  detailError,
  productDetail,
  detailImage,
  detailFields,
  selectedId,
  onClearDetail,
}) {
  if (detailStatus !== "loading" && !detailError && !productDetail) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-(--color-line) bg-(--color-surface) p-5 shadow-(--shadow)">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-(--color-muted)">
            Product detail
          </p>
          <h2 className="mt-2 text-xl font-semibold font-[var(--font-display)]">
            {productDetail?.title || ""}
          </h2>
        </div>
        {selectedId ? (
          <button
            type="button"
            onClick={onClearDetail}
            className="rounded-lg border border-(--color-line) px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-(--color-foreground) hover:border-(--color-accent)"
          >
            Clear
          </button>
        ) : null}
      </div>

      {detailStatus === "loading" ? (
        <p className="mt-4 text-sm text-(--color-muted)">
          Loading full product details...
        </p>
      ) : detailError ? (
        <p className="mt-4 text-sm text-(--color-muted)">{detailError}</p>
      ) : productDetail ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,240px)_minmax(0,1fr)]">
          <div className="space-y-3">
            <div className="overflow-hidden rounded-2xl border border-(--color-line)">
              <img
                src={detailImage}
                alt={productDetail.title}
                className="aspect-square w-full object-cover"
              />
            </div>
            {productDetail.images?.length ? (
              <div className="flex flex-wrap gap-2">
                {productDetail.images.slice(0, 4).map((image) => (
                  <img
                    key={image}
                    src={image}
                    alt=""
                    className="h-14 w-14 rounded-lg border border-(--color-line) object-cover"
                  />
                ))}
              </div>
            ) : null}
          </div>
          <div className="space-y-4 text-sm text-(--color-muted)">
            <p>{productDetail.description}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {detailFields.map((field) => (
                <div key={field.label}>
                  <p className="text-xs uppercase tracking-[0.3em] text-(--color-muted)">
                    {field.label}
                  </p>
                  <p className="mt-1 text-sm text-(--color-foreground)">
                    {field.value}
                  </p>
                </div>
              ))}
            </div>
            {productDetail.tags?.length ? (
              <div className="flex flex-wrap gap-2">
                {productDetail.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-(--color-line) bg-(--color-background) px-3 py-1 text-xs text-(--color-muted)"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
