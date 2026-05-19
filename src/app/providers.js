"use client";

import { Provider, useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { store } from "../store/store";
import { setTheme } from "../store/themeSlice";

function ThemeManager({ children }) {
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.theme.mode);

  useEffect(() => {
    const stored = localStorage.getItem("theme");

    if (stored === "light" || stored === "dark") {
      dispatch(setTheme(stored));
      return;
    }

    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    dispatch(setTheme(prefersDark ? "dark" : "light"));
  }, [dispatch]);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    localStorage.setItem("theme", mode);
  }, [mode]);

  return children;
}

export default function Providers({ children }) {
  return (
    <Provider store={store}>
      <ThemeManager>{children}</ThemeManager>
    </Provider>
  );
}
