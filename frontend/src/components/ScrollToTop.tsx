import React, { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export interface ScrollLocationSnapshot {
  pathname: string;
  category: string | null;
  search: string;
  key: string;
}

/**
 * Returns true when navigation should reset scroll to the top of the page:
 * - Route pathname changed
 * - Selected shop category query parameter changed
 * - Same route and query were navigated to again (e.g. clicking an active Footer/Navbar link)
 */
export const shouldScrollToTop = (
  prev: ScrollLocationSnapshot,
  next: ScrollLocationSnapshot
): boolean => {
  if (prev.pathname !== next.pathname) return true;
  if (prev.category !== next.category) return true;
  if (prev.search === next.search && prev.key !== next.key) return true;
  return false;
};

/**
 * Resets window scroll position to the top on route or category navigation
 * while preserving scroll position for in-page filter/sort/price updates.
 */
export const ScrollToTop: React.FC = () => {
  const { pathname, search, key } = useLocation();
  const category = new URLSearchParams(search).get("category");
  const prevRef = useRef<ScrollLocationSnapshot>({
    pathname,
    category,
    search,
    key,
  });

  useLayoutEffect(() => {
    const next: ScrollLocationSnapshot = { pathname, category, search, key };
    if (shouldScrollToTop(prevRef.current, next)) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
    prevRef.current = next;
  }, [pathname, category, search, key]);

  return null;
};
