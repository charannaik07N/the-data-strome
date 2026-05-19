import { createSlice } from "@reduxjs/toolkit";

export const PRICE_LIMITS = {
  min: 0,
  max: 2000,
};

const normalizeRange = (min, max) => {
  const clampedMin = Math.max(
    PRICE_LIMITS.min,
    Math.min(min, PRICE_LIMITS.max),
  );
  const clampedMax = Math.max(
    PRICE_LIMITS.min,
    Math.min(max, PRICE_LIMITS.max),
  );

  if (clampedMin > clampedMax) {
    return { min: clampedMax, max: clampedMin };
  }

  return { min: clampedMin, max: clampedMax };
};

const initialState = {
  category: "All",
  priceRange: {
    min: PRICE_LIMITS.min,
    max: PRICE_LIMITS.max,
  },
  rating: 0,
  query: "",
};

const filterSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setCategory: (state, action) => {
      state.category = action.payload;
    },
    setPriceRange: (state, action) => {
      const { min, max } = action.payload;
      state.priceRange = normalizeRange(min, max);
    },
    setRating: (state, action) => {
      state.rating = action.payload;
    },
    setQuery: (state, action) => {
      state.query = action.payload;
    },
    resetFilters: () => initialState,
  },
});

export const { setCategory, setPriceRange, setRating, setQuery, resetFilters } =
  filterSlice.actions;

export default filterSlice.reducer;
