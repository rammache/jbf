import { Product, StoreSettings } from "../types";

export interface ResolvedHeroDisplay {
  heroProduct: Product | undefined;
  showVideo: boolean;
  textMode: "boutique_video" | "vedette_product" | "fallback";
  videoUrl: string;
  vedetteImageUrl: string;
  fallbackImageUrl: string;
}

/**
 * Resolves which vedette product, hero text mode, and media (video vs image vedette)
 * should be displayed in front of the website.
 * - When video is active (heroVideoEnabled && heroVideoUrl), shows video alongside boutique text.
 * - When image vedette is active (!heroVideoEnabled), prioritizes the starred
 *   vedette product's image & specs and falls back to custom heroImageUrl or showroom.
 */
export function resolveHeroDisplay(
  products: Product[],
  settings: Partial<StoreSettings>
): ResolvedHeroDisplay {
  const activeProducts = products.filter(
    (p) => p.isActive !== false && p.isArchived !== true
  );
  const featuredProducts = activeProducts.filter((p) => p.isFeatured || p.featured);

  const heroProduct =
    (settings.heroProductId
      ? featuredProducts.find((p) => p.id === settings.heroProductId)
      : undefined) ||
    featuredProducts[0] ||
    activeProducts[0];

  const videoUrl = settings.heroVideoUrl?.trim() || "";
  const fallbackImageUrl = settings.heroImageUrl?.trim() || "";
  const showVideo = Boolean(settings.heroVideoEnabled && videoUrl);
  const textMode: ResolvedHeroDisplay["textMode"] = showVideo
    ? "boutique_video"
    : heroProduct
      ? "vedette_product"
      : "fallback";

  const productImage =
    heroProduct?.images?.find((img) => Boolean(img?.trim()))?.trim() || "";
  const vedetteImageUrl =
    productImage ||
    fallbackImageUrl ||
    (heroProduct ? "/phone-placeholder.svg" : "/showroom.jpg");

  return {
    heroProduct,
    showVideo,
    textMode,
    videoUrl,
    vedetteImageUrl,
    fallbackImageUrl
  };
}
