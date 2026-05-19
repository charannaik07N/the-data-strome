"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart, setQuantity } from "../store/cartSlice";
import {
  PRICE_LIMITS,
  resetFilters,
  setCategory,
  setPriceRange,
  setQuery,
  setRating,
} from "../store/filterSlice";
import {
  clearSelectedProduct,
  fetchProductById,
  fetchProducts,
  selectProduct,
} from "../store/productsSlice";
import { toggleTheme } from "../store/themeSlice";
import Navbar from "./components/Navbar";
import SidebarFilters from "./components/SidebarFilters";
import ProductSection from "./components/ProductSection";

const ratingOptions = [0, 3.5, 4.0, 4.5];

const formatPrice = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

export default function Home() {
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.filters);
  const cartItems = useSelector((state) => state.cart.items);
  const products = useSelector((state) => state.products.items);
  const productsStatus = useSelector((state) => state.products.status);
  const productsError = useSelector((state) => state.products.error);
  const selectedId = useSelector((state) => state.products.selectedId);
  const productDetail = useSelector((state) => state.products.detail);
  const detailStatus = useSelector((state) => state.products.detailStatus);
  const detailError = useSelector((state) => state.products.detailError);
  const themeMode = useSelector((state) => state.theme.mode);
  const [currentPage, setCurrentPage] = useState(1);
  const [favoriteIds, setFavoriteIds] = useState(() => new Set());
  const [compareIds, setCompareIds] = useState(() => new Set());
  const [selectedIds, setSelectedIds] = useState(() => new Set());
  const itemsPerPage = 8;

  useEffect(() => {
    if (productsStatus === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, productsStatus]);

  const cartMap = useMemo(
    () => Object.fromEntries(cartItems.map((item) => [item.id, item.quantity])),
    [cartItems],
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const detailImage =
    productDetail?.thumbnail || productDetail?.images?.[0] || "";

  const detailFields = useMemo(() => {
    if (!productDetail) {
      return [];
    }

    const dimensions = productDetail.dimensions
      ? `${productDetail.dimensions.width}×${productDetail.dimensions.height}×${productDetail.dimensions.depth}`
      : "";

    return [
      { label: "Brand", value: productDetail.brand },
      { label: "SKU", value: productDetail.sku },
      { label: "Category", value: productDetail.category },
      { label: "Price", value: formatPrice(productDetail.price) },
      {
        label: "Discount",
        value: productDetail.discountPercentage
          ? `${productDetail.discountPercentage}%`
          : "",
      },
      {
        label: "Rating",
        value: productDetail.rating ? `${productDetail.rating} / 5` : "",
      },
      { label: "Stock", value: productDetail.stock },
      { label: "Availability", value: productDetail.availabilityStatus },
      { label: "Weight", value: productDetail.weight },
      { label: "Dimensions", value: dimensions },
      { label: "Warranty", value: productDetail.warrantyInformation },
      { label: "Shipping", value: productDetail.shippingInformation },
      { label: "Return policy", value: productDetail.returnPolicy },
      {
        label: "Minimum order",
        value: productDetail.minimumOrderQuantity,
      },
    ].filter((field) => field.value || field.value === 0);
  }, [productDetail]);

  const filteredProducts = useMemo(() => {
    const query = filters.query.trim().toLowerCase();

    return products.filter((product) => {
      const inCategory =
        filters.category === "All" || product.category === filters.category;
      const inPriceRange =
        product.price >= filters.priceRange.min &&
        product.price <= filters.priceRange.max;
      const inRating = product.rating >= filters.rating;
      const inQuery =
        !query ||
        (product.title || "").toLowerCase().includes(query) ||
        (product.description || "").toLowerCase().includes(query);

      return inCategory && inPriceRange && inRating && inQuery;
    });
  }, [filters, products]);

  const totalPages = useMemo(() => {
    if (!filteredProducts.length) {
      return 1;
    }

    return Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
  }, [filteredProducts.length, itemsPerPage]);

  const pagedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [currentPage, filteredProducts, itemsPerPage]);

  const categoryOptions = useMemo(() => {
    const categories = products
      .map((product) => product.category)
      .filter(Boolean);
    return ["All", ...Array.from(new Set(categories))];
  }, [products]);

  const activeFilters = useMemo(() => {
    const chips = [];

    if (filters.category !== "All") {
      chips.push(filters.category);
    }

    if (filters.query.trim()) {
      chips.push(`Search: ${filters.query.trim()}`);
    }

    if (
      filters.priceRange.min !== PRICE_LIMITS.min ||
      filters.priceRange.max !== PRICE_LIMITS.max
    ) {
      chips.push(
        `Price ${formatPrice(filters.priceRange.min)} - ${formatPrice(
          filters.priceRange.max,
        )}`,
      );
    }

    if (filters.rating > 0) {
      chips.push(`Rating ${filters.rating}+`);
    }

    return chips;
  }, [filters]);

  const handleQueryChange = useCallback(
    (event) => {
      dispatch(setQuery(event.target.value));
    },
    [dispatch],
  );

  const handleCategoryChange = useCallback(
    (category) => {
      dispatch(setCategory(category));
    },
    [dispatch],
  );

  const handleRatingChange = useCallback(
    (value) => {
      dispatch(setRating(value));
    },
    [dispatch],
  );

  const handleMinChange = useCallback(
    (event) => {
      const nextMin = Number(event.target.value || PRICE_LIMITS.min);
      dispatch(setPriceRange({ min: nextMin, max: filters.priceRange.max }));
    },
    [dispatch, filters.priceRange.max],
  );

  const handleMaxChange = useCallback(
    (event) => {
      const nextMax = Number(event.target.value || PRICE_LIMITS.max);
      dispatch(setPriceRange({ min: filters.priceRange.min, max: nextMax }));
    },
    [dispatch, filters.priceRange.min],
  );

  const handleAddToCart = useCallback(
    (product) => {
      dispatch(addToCart(product));
    },
    [dispatch],
  );

  const handleRemoveFromCart = useCallback(
    (productId) => {
      dispatch(removeFromCart(productId));
    },
    [dispatch],
  );

  const handleQuantityChange = useCallback(
    (productId, quantity) => {
      dispatch(setQuantity({ id: productId, quantity }));
    },
    [dispatch],
  );

  const handleThemeToggle = useCallback(() => {
    dispatch(toggleTheme());
  }, [dispatch]);

  const handleToggleFavorite = useCallback((productId) => {
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(productId)) {
        next.delete(productId);
      } else {
        next.add(productId);
      }
      return next;
    });
  }, []);

  const handleToggleCompare = useCallback((productId) => {
    setCompareIds((prev) => {
      const next = new Set(prev);
      if (next.has(productId)) {
        next.delete(productId);
      } else {
        next.add(productId);
      }
      return next;
    });
  }, []);

  const handleToggleSelect = useCallback((productId) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(productId)) {
        next.delete(productId);
      } else {
        next.add(productId);
      }
      return next;
    });
  }, []);

  const handleSelectProduct = useCallback(
    (productId) => {
      if (productId === selectedId && detailStatus === "succeeded") {
        return;
      }
      dispatch(selectProduct(productId));
      dispatch(fetchProductById(productId));
    },
    [detailStatus, dispatch, selectedId],
  );

  const handleClearDetail = useCallback(() => {
    dispatch(clearSelectedProduct());
  }, [dispatch]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters, products.length]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const handlePrevPage = useCallback(() => {
    setCurrentPage((page) => Math.max(1, page - 1));
  }, []);

  const handleNextPage = useCallback(() => {
    setCurrentPage((page) => Math.min(totalPages, page + 1));
  }, [totalPages]);

  const selectedCount = selectedIds.size;

  return (
    <div className="min-h-screen bg-(--color-background) text-(--color-foreground)">
      <Navbar
        themeMode={themeMode}
        cartCount={cartCount}
        query={filters.query}
        onQueryChange={handleQueryChange}
        onThemeToggle={handleThemeToggle}
      />

      <main className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <SidebarFilters
          activeFiltersCount={activeFilters.length}
          onResetFilters={() => dispatch(resetFilters())}
          categoryOptions={categoryOptions}
          filters={filters}
          ratingOptions={ratingOptions}
          priceLimits={PRICE_LIMITS}
          onCategoryChange={handleCategoryChange}
          onMinChange={handleMinChange}
          onMaxChange={handleMaxChange}
          onRatingChange={handleRatingChange}
        />

        <ProductSection
          activeFilters={activeFilters}
          filteredCount={filteredProducts.length}
          currentPage={currentPage}
          totalPages={totalPages}
          onPrevPage={handlePrevPage}
          onNextPage={handleNextPage}
          selectedCount={selectedCount}
          onClearSelection={() => setSelectedIds(new Set())}
          detailStatus={detailStatus}
          detailError={detailError}
          productDetail={productDetail}
          detailImage={detailImage}
          detailFields={detailFields}
          selectedId={selectedId}
          onClearDetail={handleClearDetail}
          productsError={productsError}
          productsStatus={productsStatus}
          products={pagedProducts}
          cartMap={cartMap}
          favoriteIds={favoriteIds}
          compareIds={compareIds}
          selectedIds={selectedIds}
          onToggleFavorite={handleToggleFavorite}
          onToggleCompare={handleToggleCompare}
          onToggleSelect={handleToggleSelect}
          onSelectProduct={handleSelectProduct}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          onQuantityChange={handleQuantityChange}
          formatPrice={formatPrice}
          onRetry={() => dispatch(fetchProducts())}
        />
      </main>
    </div>
  );
}
