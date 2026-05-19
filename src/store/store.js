import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import filterReducer from "./filterSlice";
import productsReducer from "./productsSlice";
import themeReducer from "./themeSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    filters: filterReducer,
    products: productsReducer,
    theme: themeReducer,
  },
});

export default store;
