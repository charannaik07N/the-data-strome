import ProductCard from "./ProductCard";

export default function ProductGrid({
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
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          quantity={cartMap[product.id] || 0}
          isFavorite={favoriteIds.has(product.id)}
          isCompare={compareIds.has(product.id)}
          isSelected={selectedIds.has(product.id)}
          onToggleFavorite={onToggleFavorite}
          onToggleCompare={onToggleCompare}
          onToggleSelect={onToggleSelect}
          onSelectProduct={onSelectProduct}
          onAddToCart={onAddToCart}
          onRemoveFromCart={onRemoveFromCart}
          onQuantityChange={onQuantityChange}
          formatPrice={formatPrice}
        />
      ))}
    </div>
  );
}
