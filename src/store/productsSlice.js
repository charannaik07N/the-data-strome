import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const PRODUCTS_ENDPOINT =
  "https://dummyjson.com/products?utm_source=chatgpt.com";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(PRODUCTS_ENDPOINT);

      if (!response.ok) {
        return rejectWithValue(`Request failed: ${response.status}`);
      }

      const payload = await response.json();
      return payload?.products ?? [];
    } catch (error) {
      return rejectWithValue(
        error?.message || "Unable to reach the products service.",
      );
    }
  },
);

export const fetchProductById = createAsyncThunk(
  "products/fetchProductById",
  async (productId, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `https://dummyjson.com/products/${productId}?utm_source=chatgpt.com`,
      );

      if (!response.ok) {
        return rejectWithValue(`Request failed: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      return rejectWithValue(
        error?.message || "Unable to reach the product details service.",
      );
    }
  },
);

const initialState = {
  items: [],
  status: "idle",
  error: "",
  selectedId: null,
  detail: null,
  detailStatus: "idle",
  detailError: "",
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    selectProduct: (state, action) => {
      state.selectedId = action.payload;
    },
    clearSelectedProduct: (state) => {
      state.selectedId = null;
      state.detail = null;
      state.detailStatus = "idle";
      state.detailError = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = "";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to load products.";
      })
      .addCase(fetchProductById.pending, (state) => {
        state.detailStatus = "loading";
        state.detailError = "";
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.detailStatus = "succeeded";
        state.detail = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.detailStatus = "failed";
        state.detailError = action.payload || "Failed to load product details.";
      });
  },
});

export const { selectProduct, clearSelectedProduct } = productsSlice.actions;

export default productsSlice.reducer;
