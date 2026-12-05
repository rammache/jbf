import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Truck, ShieldCheck, RefreshCw, Cpu, Award, FolderTree, Tag, Sparkles, Volume2, VolumeX } from "lucide-react";
import { Product } from "../types";
import { api, resolveMediaUrl } from "../api";
import { ProductCard } from "../components/ProductCard";
import { useCategories } from "../context/CategoryContext";
import { useSettings } from "../context/SettingsContext";
import { useLanguage } from "../context/LanguageContext";
import { ImageWithFallback } from "../components/ImageWithFallback";
import { SEO } from "../components/SEO";
import { resolveHeroDisplay } from "../utils/heroDisplay";

export const Home: React.FC = () => {
  const { categories, loading: categoriesLoading } = useCategories();
  const { settings, refreshSettings, formatPrice } = useSettings();
  const { t, tCategory } = useLanguage();
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [videoMuted, setVideoMuted] = useState(true);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  const getConditionLabel = (cond?: string) => {
    if (!cond) return "";
    const upper = cond.toUpperCase();
    if (upper === "NEW") return t("product.conditionNew");
    if (upper === "REFURBISHED") return t("product.conditionRefurbished");
    if (upper === "USED") return t("product.conditionUsed");
    return cond;
  };

  // Sync selectedCategory when categories load
  useEffect(() => {
    if (categories.length > 0 && (!selectedCategory || !categories.some((c) => c.slug === selectedCategory || c.name === selectedCategory))) {
      setSelectedCategory(categories[0].slug || categories[0].name);
    }
  }, [categories, selectedCategory]);

  useEffect(() => {
    refreshSettings({ silent: true });
  }, [refreshSettings]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const json = await api.get<{ success?: boolean; data?: Product[] }>("/api/products");
        if (json.success && Array.isArray(json.data)) {
          setProducts(json.data);
        }
      } catch (err) {
        console.error("Failed to load products", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const activeCategoryObj = categories.find(
    (c) => c.slug.toLowerCase() === selectedCategory.toLowerCase() || c.name.toLowerCase() === selectedCategory.toLowerCase()
  );

  const filteredProducts = products.filter((p) => {
    if (!selectedCategory) return true;
    const catName = typeof p.category === "object" && p.category ? p.category.name : p.category;
    const catSlug = typeof p.category === "object" && p.category ? p.category.slug : "";
    const pCatId = typeof p.category === "object" && p.category ? p.category.id : p.categoryId;

    const targetLower = selectedCategory.toLowerCase();
    return (
      (catSlug && catSlug.toLowerCase() === targetLower) ||
      (catName && catName.toLowerCase() === targetLower) ||
      (activeCategoryObj && pCatId === activeCategoryObj.id)
    );
  });

  const highestRated = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  // Dynamic hero product & front-of-website media (video vs image vedette)
  const {
    heroProduct,
    showVideo: showHeroVideo,
    videoUrl: heroVideoUrl,
    vedetteImageUrl
  } = resolveHeroDisplay(products, settings);

  // Ensure hero video starts playing immediately on SPA navigation (React 18 muted attribute quirk)
  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video || !showHeroVideo) return;
    video.defaultMuted = true;
    video.muted = videoMuted;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        video.muted = true;
        setVideoMuted(true);
        video.play().catch(() => {});
      });
    }
  }, [showHeroVideo, heroVideoUrl, videoMuted]);

  return (
    <div className="space-y-16 pb-16">
      <SEO
        title="Home - Authentic Smartphones & Mobile Gear"
        description="Shop 100% genuine smartphones, tablets, audio, and mobile accessories with official warranties and cash on delivery."
      />

      {/* Hero Banner (Dynamic from API featured hardware) */}
      <section className="relative bg-[#15161d] text-white overflow-hidden py-16 md:py-24 border-b border-gray-800">
        <div className="w-full px-4 sm:px-6 lg:px-10 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {showHeroVideo ? (
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-950/60 border border-[#0077fe]/50 rounded-full text-xs font-bold uppercase text-[#0077fe] tracking-wider">
                <Sparkles className="w-3.5 h-3.5" /> {t("pages.about.promiseBadge")}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                {t("pages.about.title")}
              </h1>

              <p className="text-sm sm:text-base text-gray-300 max-w-xl font-normal leading-relaxed">
                {settings.aboutText || t("pages.about.subtitle")}
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/shop"
                  className="px-6 py-3.5 bg-[#0077fe] hover:bg-[#005fc9] text-white font-bold text-xs uppercase tracking-wider rounded shadow-lg transition flex items-center gap-2"
                >
                  {t("hero.shopAll")} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Link>
                <Link
                  to="/about"
                  className="px-6 py-3.5 bg-transparent hover:bg-white/10 text-white border border-gray-600 font-bold text-xs uppercase tracking-wider rounded transition"
                >
                  {t("nav.about")}
                </Link>
              </div>
            </div>
          ) : loading ? (
            <div className="space-y-6 animate-pulse">
              <div className="h-6 w-36 bg-gray-800 rounded-full" />
              <div className="h-12 w-3/4 bg-gray-800 rounded" />
              <div className="h-20 w-full bg-gray-800 rounded" />
              <div className="h-10 w-48 bg-gray-800 rounded" />
            </div>
          ) : heroProduct ? (
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-950/60 border border-[#0077fe]/50 rounded-full text-xs font-bold uppercase text-[#0077fe] tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                {heroProduct.condition && heroProduct.condition !== "NEW"
                    ? getConditionLabel(heroProduct.condition)
                    : heroProduct.isFeatured || heroProduct.featured
                ? t("hero.featuredArrival")
                    : t("hero.verifiedAuthentic")}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                {heroProduct.title}
              </h1>

              <p className="text-sm sm:text-base text-gray-300 max-w-xl font-normal leading-relaxed line-clamp-3">
                {heroProduct.spec ||
                  heroProduct.description ||
                settings.aboutText ||
                  t("hero.subtitle")}
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to={`/product/${heroProduct.handle}`}
                  className="px-6 py-3.5 bg-[#0077fe] hover:bg-[#005fc9] text-white font-bold text-xs uppercase tracking-wider rounded shadow-lg transition flex items-center gap-2"
                >
                  {t("hero.viewDetails")} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Link>
                <Link
                  to="/shop"
                  className="px-6 py-3.5 bg-transparent hover:bg-white/10 text-white border border-gray-600 font-bold text-xs uppercase tracking-wider rounded transition"
                >
                  {t("hero.shopAll")}
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-950/60 border border-[#0077fe]/50 rounded-full text-xs font-bold uppercase text-[#0077fe] tracking-wider">
                <Cpu className="w-3.5 h-3.5" /> {t("hero.badge")}
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                {t("hero.title")}
              </h1>
              <p className="text-sm sm:text-base text-gray-300 max-w-xl font-normal leading-relaxed">
                {settings.aboutText || t("hero.subtitle")}
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/shop"
                  className="px-6 py-3.5 bg-[#0077fe] hover:bg-[#005fc9] text-white font-bold text-xs uppercase tracking-wider rounded shadow-lg transition flex items-center gap-2"
                >
                  {t("hero.ctaShop")} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          )}

          <div className="relative">
            {showHeroVideo ? (
              <div className="relative aspect-video sm:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-gray-800 bg-[#1e1f29]">
                <video
                  ref={heroVideoRef}
                  key={heroVideoUrl}
                  src={resolveMediaUrl(heroVideoUrl)}
                  preload="auto"
                  autoPlay
                  muted={videoMuted}
                  loop
                  playsInline
                  onCanPlay={() => {
                    const video = heroVideoRef.current;
                    if (video && video.paused) {
                      video.play().catch(() => {});
                    }
                  }}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setVideoMuted((prev) => !prev)}
                  className="absolute bottom-4 right-4 rtl:right-auto rtl:left-4 z-10 inline-flex items-center justify-center rounded-full bg-black/65 p-2.5 text-white backdrop-blur-sm border border-white/15 hover:bg-black/85 transition"
                  aria-label={videoMuted ? "Unmute video" : "Mute video"}
                >
                  {videoMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>
            ) : loading ? (
              <div className="aspect-video sm:aspect-[4/3] rounded-2xl bg-gray-800 animate-pulse border border-gray-800" />
            ) : heroProduct ? (
              <div className="relative aspect-video sm:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-gray-800 bg-[#1e1f29]">
                <ImageWithFallback
                  src={vedetteImageUrl}
                  alt={heroProduct.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                  <div>
                    <span className="text-xs font-bold text-[#0077fe] uppercase tracking-wider">
                      {heroProduct.compare && heroProduct.compare > heroProduct.price
                        ? t("hero.specialOffer")
                        : t("hero.verifiedStock")}
                    </span>
                    <p className="text-xl font-bold text-white">
                      {formatPrice(heroProduct.price)}
                      {heroProduct.compare && heroProduct.compare > heroProduct.price && (
                        <span className="text-xs text-gray-400 line-through ml-2">
                          {formatPrice(heroProduct.compare)}
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative aspect-video sm:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-gray-800 bg-[#1e1f29]">
                <ImageWithFallback
                  src={vedetteImageUrl}
                  alt="Jabour Phone verified devices"
                  className="w-full h-full object-cover object-[center_35%]"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Department Showcase (Category Image Usage) */}
      {categories.length > 0 && (
        <section className="w-full px-4 sm:px-6 lg:px-10">
          <div className="flex items-end justify-between mb-8 pb-4 border-b border-gray-200">
            <div>
              <h2 className="text-2xl font-black text-[#15161d] tracking-tight uppercase flex items-center gap-2">
                <FolderTree className="w-6 h-6 text-[#0077fe]" /> {t("home.featuredCategories")}
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                {t("home.shopByDepartmentDesc")}
              </p>
            </div>
            <Link
              to="/shop"
              className="hidden sm:inline-flex items-center gap-1 text-xs font-bold uppercase text-[#0077fe] hover:underline"
            >
              {t("home.browseAll")} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => {
              const catImage = cat.image || "/phone-placeholder.svg";
              const productCount = cat._count?.products ?? 0;

              return (
                <Link
                  key={cat.id}
                  to={`/shop?category=${encodeURIComponent(cat.slug || cat.name)}`}
                  className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-white">
                    <ImageWithFallback
                      src={catImage}
                      alt={cat.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/30 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                      <span className="inline-flex items-center gap-1 rounded bg-[#15161d]/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs">
                        <Tag className="h-3 w-3 text-[#0077fe]" />
                        {productCount} {t("home.productsCount")}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="text-sm font-black uppercase tracking-tight text-[#15161d] group-hover:text-[#0077fe] transition-colors">
                        {tCategory(cat.name)}
                      </h3>
                      {cat.description && (
                        <p className="mt-1 line-clamp-2 text-xs text-gray-500 leading-relaxed">
                          {cat.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex items-center text-xs font-bold uppercase tracking-wider text-[#0077fe] group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">
                      <span>{t("home.explore")}</span>
                      <ArrowRight className="ml-1 rtl:mr-1 rtl:ml-0 h-3.5 w-3.5 rtl:rotate-180" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Shop by Department Tabs */}
      <section className="w-full px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-gray-200 gap-4">
          <div>
            <h2 className="text-2xl font-black text-[#15161d] tracking-tight uppercase">
              {t("home.shopByDepartment")}
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              {t("home.shopByDepartmentDesc")}
            </p>
          </div>

          {/* Category Pills/Tabs */}
          <div className="flex flex-wrap gap-2">
            {categoriesLoading ? (
              <div className="flex gap-2 animate-pulse">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-8 w-24 bg-gray-200 rounded" />
                ))}
              </div>
            ) : (
              categories.map((cat) => {
                const isSelected =
                  selectedCategory.toLowerCase() === (cat.slug || "").toLowerCase() ||
                  selectedCategory.toLowerCase() === (cat.name || "").toLowerCase();

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.slug || cat.name)}
                    className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded transition ${isSelected
                      ? "bg-[#15161d] text-white shadow"
                      : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                      }`}
                  >
                    {tCategory(cat.name)}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Product Grid for Active Tab */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-80 bg-gray-200 rounded-lg" />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center bg-gray-50 rounded-xl border border-dashed border-gray-200">
            <FolderTree className="h-10 w-10 text-gray-300 mb-2" />
            <p className="text-sm font-bold text-gray-700">{t("home.noProductsInDept")}</p>
            <p className="text-xs text-gray-400 mt-1">
              {t("home.checkBackSoon")}
            </p>
            <Link
              to="/shop"
              className="mt-4 inline-flex items-center gap-2 rounded bg-[#15161d] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#005fc9]"
            >
              {t("home.viewAllProducts")}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.slice(0, 4).map((p) => (
              <ProductCard key={p.handle} product={p} />
            ))}
          </div>
        )}

        {filteredProducts.length > 0 && selectedCategory && (
          <div className="mt-8 text-center">
            <Link
              to={`/shop?category=${encodeURIComponent(selectedCategory)}`}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-white hover:bg-gray-100 border border-gray-300 text-xs font-bold uppercase tracking-wider text-gray-800 rounded transition"
            >
              {t("home.viewAllIn", { category: tCategory(activeCategoryObj?.name || selectedCategory) })} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        )}
      </section>

      {/* Quality & Authenticity Guarantee Callout */}
      <section className="bg-[#1e1f29] text-white py-16">
        <div className="w-full px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-xl border border-gray-800 bg-[#15161d]">
            <ImageWithFallback
              src="/showroom.jpg"
              alt="Jabour Phone Showroom & Quality Center"
              className="w-full h-full object-cover object-[center_35%]"
            />
          </div>

          <div className="space-y-6">
            <span className="text-xs font-bold text-[#0077fe] uppercase tracking-wider">
              {t("home.guaranteeBadge")}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              {t("home.guaranteeTitle")}
            </h2>
            <div className="space-y-4 text-xs sm:text-sm text-gray-300 leading-relaxed font-normal">
              <p>
                {t("home.guaranteeP1")}
              </p>
              <p>
                {t("home.guaranteeP2")}
              </p>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0077fe] hover:bg-[#005fc9] text-white text-xs font-bold uppercase tracking-wider rounded transition"
            >
              {t("home.guaranteeCta")}
            </Link>
          </div>
        </div>
      </section>

      {/* Highest Rated Right Now */}
      <section className="w-full px-4 sm:px-6 lg:px-10">
        <div className="flex items-end justify-between mb-8 pb-4 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-black text-[#15161d] tracking-tight uppercase flex items-center gap-2">
              <Award className="w-6 h-6 text-[#0077fe]" /> {t("home.highestRated")}
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              {t("home.highestRatedDesc")}
            </p>
          </div>
          <Link
            to="/shop"
            className="hidden sm:inline-flex items-center gap-1 text-xs font-bold uppercase text-[#0077fe] hover:underline"
          >
            {t("home.browseAll")} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highestRated.map((p) => (
            <ProductCard key={p.handle} product={p} />
          ))}
        </div>
      </section>

      {/* Why Buy From Us Features */}
      <section className="bg-white border-y border-[#e4e7ed] py-14">
        <div className="w-full px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-3 p-4">
            <div className="w-12 h-12 rounded-full bg-blue-50 text-[#0077fe] flex items-center justify-center mx-auto">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-[#15161d]">
              {t("features.shippingTitle")}
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              {t("features.shippingDesc")}
            </p>
          </div>

          <div className="space-y-3 p-4">
            <div className="w-12 h-12 rounded-full bg-blue-50 text-[#0077fe] flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-[#15161d]">{t("features.warrantyTitle")}</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              {t("features.warrantyDesc")}
            </p>
          </div>

          <div className="space-y-3 p-4">
            <div className="w-12 h-12 rounded-full bg-blue-50 text-[#0077fe] flex items-center justify-center mx-auto">
              <RefreshCw className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-[#15161d]">{t("features.paymentTitle")}</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              {t("features.paymentDesc")}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
