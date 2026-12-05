import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { resolveHeroDisplay } from "../utils/heroDisplay.js";
import { resolveMediaUrl } from "../api/client.js";
import { Product } from "../types/index.js";

function makeProduct(overrides: Partial<Product>): Product {
  return {
    id: 1,
    handle: "phone-1",
    title: "Phone 1",
    price: 1000,
    compare: null,
    stock: 10,
    category: "Smartphones",
    brand: "Apple",
    spec: "OLED · 256GB",
    rating: 5,
    reviews: 0,
    finishes: [],
    images: ["/uploads/phone-1.jpg"],
    isActive: true,
    isArchived: false,
    isFeatured: false,
    featured: false,
    ...overrides
  };
}

describe("Hero Display (Vedette Product & Video vs Image Vedette)", () => {
  const p1 = makeProduct({
    id: 10,
    title: "iPhone 16 Pro Max",
    images: ["/uploads/iphone16.jpg"],
    isFeatured: true,
    featured: true
  });

  const p2 = makeProduct({
    id: 20,
    title: "Samsung Galaxy S24 Ultra",
    images: ["/uploads/s24.jpg"],
    isFeatured: true,
    featured: true
  });

  const p3 = makeProduct({
    id: 30,
    title: "Pixel 9 Pro",
    images: ["/uploads/pixel9.jpg"],
    isFeatured: false,
    featured: false
  });

  it("prioritizes the starred product matching settings.heroProductId", () => {
    const res = resolveHeroDisplay([p1, p2, p3], {
      heroProductId: 20,
      heroVideoEnabled: false
    });

    assert.equal(res.heroProduct?.id, 20);
    assert.equal(res.showVideo, false);
    assert.equal(res.textMode, "vedette_product");
    assert.equal(res.vedetteImageUrl, "/uploads/s24.jpg");
  });

  it("ignores heroProductId if that product is no longer featured or active", () => {
    const unfeatured = { ...p2, isFeatured: false, featured: false };
    const res = resolveHeroDisplay([p1, unfeatured, p3], {
      heroProductId: 20,
      heroVideoEnabled: false
    });

    assert.equal(res.heroProduct?.id, 10);
    assert.equal(res.vedetteImageUrl, "/uploads/iphone16.jpg");
  });

  it("shows video when video is active and heroVideoUrl is present", () => {
    const res = resolveHeroDisplay([p1, p2], {
      heroProductId: 20,
      heroVideoEnabled: true,
      heroVideoUrl: "/hero-video.mp4"
    });

    assert.equal(res.showVideo, true);
    assert.equal(res.textMode, "boutique_video");
    assert.equal(res.videoUrl, "/hero-video.mp4");
    assert.equal(res.heroProduct?.id, 20);
  });

  it("shows vedette product image (not heroImageUrl) when image vedette mode is active", () => {
    const res = resolveHeroDisplay([p1, p2], {
      heroProductId: 20,
      heroVideoEnabled: false,
      heroVideoUrl: "/hero-video.mp4",
      heroImageUrl: "/uploads/custom-banner.jpg"
    });

    assert.equal(res.showVideo, false);
    assert.equal(res.textMode, "vedette_product");
    assert.equal(res.vedetteImageUrl, "/uploads/s24.jpg");
  });

  it("falls back to heroImageUrl when vedette product has no image", () => {
    const noImg = makeProduct({
      id: 40,
      title: "Accessory",
      images: [],
      isFeatured: true,
      featured: true
    });
    const res = resolveHeroDisplay([noImg], {
      heroProductId: 40,
      heroVideoEnabled: false,
      heroImageUrl: "/uploads/fallback.jpg"
    });

    assert.equal(res.showVideo, false);
    assert.equal(res.vedetteImageUrl, "/uploads/fallback.jpg");
  });

  it("resolveMediaUrl preserves /uploads/ and external URLs cleanly", () => {
    assert.equal(resolveMediaUrl("/uploads/video.mp4"), "/uploads/video.mp4");
    assert.equal(resolveMediaUrl("/hero-video.mp4"), "/hero-video.mp4");
    assert.equal(resolveMediaUrl("https://cdn.example.com/v.mp4"), "https://cdn.example.com/v.mp4");
    assert.equal(resolveMediaUrl(""), "");
    assert.equal(resolveMediaUrl(null), "");
  });
});
