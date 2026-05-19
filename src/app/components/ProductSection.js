import BulkActionsBar from "./BulkActionsBar";
import ProductDetailPanel from "./ProductDetailPanel";
import ResultsHeader from "./ResultsHeader";
import ProductGrid from "./ProductGrid";
import EmptyState from "./EmptyState";
import LoadingState from "./LoadingState";
import ErrorState from "./ErrorState";

export default function ProductSection({
  activeFilters,
  filteredCount,
  currentPage,
  totalPages,
  onPrevPage,
  onNextPage,
  selectedCount,
  onClearSelection,
  detailStatus,
  detailError,
  productDetail,
  detailImage,
  detailFields,
  selectedId,
  onClearDetail,
  productsError,
  productsStatus,
  products,
  cartMap,
  favoriteIds,
  compareIds,
  selectedIds,
  onToggleFavorite,
  onToggleCompare,
  onToggleSelect,
  onSelectProduct,
  onAddToCart,
  onRemoveFromCart,
  onQuantityChange,
  formatPrice,
  onRetry,
}) {
  return (
    <section className="space-y-6">
      <ResultsHeader
        filteredCount={filteredCount}
        activeFilters={activeFilters}
        currentPage={currentPage}
        totalPages={totalPages}
        onPrevPage={onPrevPage}
        onNextPage={onNextPage}
      />

      {selectedCount > 0 ? (
        <BulkActionsBar
          selectedCount={selectedCount}
          onClearSelection={onClearSelection}
        />
      ) : null}

      <ProductDetailPanel
        detailStatus={detailStatus}
        detailError={detailError}
        productDetail={productDetail}
        detailImage={detailImage}
        detailFields={detailFields}
        selectedId={selectedId}
        onClearDetail={onClearDetail}
      />

      {productsError ? (
        <ErrorState
          title="We couldn't reach the catalog."
          message={productsError}
          onRetry={onRetry}
        />
      ) : productsStatus === "loading" ? (
        <LoadingState message="Fetching the latest inventory from the store API." />
      ) : filteredCount === 0 ? (
        <EmptyState
          title="No products match these filters."
          description="Try widening the price range or clearing a category."
        />
      ) : (
        <ProductGrid
          products={products}
          cartMap={cartMap}
          favoriteIds={favoriteIds}
          compareIds={compareIds}
          selectedIds={selectedIds}
          onToggleFavorite={onToggleFavorite}
          onToggleCompare={onToggleCompare}
          onToggleSelect={onToggleSelect}
          onSelectProduct={onSelectProduct}
          onAddToCart={onAddToCart}
          onRemoveFromCart={onRemoveFromCart}
          onQuantityChange={onQuantityChange}
          formatPrice={formatPrice}
        />
      )}
    </section>
  );
}
