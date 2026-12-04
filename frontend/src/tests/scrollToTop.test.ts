import { describe, it } from "node:test";
import assert from "node:assert";
import { shouldScrollToTop } from "../components/ScrollToTop";

describe("ScrollToTop navigation logic", () => {
  it("scrolls to top when navigating from home to a shop category", () => {
    const result = shouldScrollToTop(
      { pathname: "/", category: null, search: "", key: "k1" },
      { pathname: "/shop", category: "smartphones", search: "?category=smartphones", key: "k2" }
    );
    assert.strictEqual(result, true);
  });

  it("scrolls to top when switching category on /shop", () => {
    const result = shouldScrollToTop(
      { pathname: "/shop", category: "smartphones", search: "?category=smartphones", key: "k2" },
      { pathname: "/shop", category: "audio", search: "?category=audio", key: "k3" }
    );
    assert.strictEqual(result, true);
  });

  it("scrolls to top when re-clicking the same category link", () => {
    const result = shouldScrollToTop(
      { pathname: "/shop", category: "audio", search: "?category=audio", key: "k3" },
      { pathname: "/shop", category: "audio", search: "?category=audio", key: "k4" }
    );
    assert.strictEqual(result, true);
  });

  it("preserves scroll position when updating non-category filters on /shop", () => {
    const result = shouldScrollToTop(
      { pathname: "/shop", category: "audio", search: "?category=audio", key: "k4" },
      { pathname: "/shop", category: "audio", search: "?category=audio&minPrice=100", key: "k5" }
    );
    assert.strictEqual(result, false);
  });
});
