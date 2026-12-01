import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useCategories } from "../context/CategoryContext";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { BrandLogo } from "./BrandLogo";
import { LanguageSwitcher } from "./LanguageSwitcher";

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const categoriesRef = useRef<HTMLDivElement>(null);
  const { cartCount, setIsCartOpen, setIsSearchOpen } = useCart();
  const { categories } = useCategories();
  const { admin } = useAuth();
  const { t, tCategory } = useLanguage();
  const location = useLocation();

  const primaryLinks = [
    { name: t("nav.home"), path: "/" },
    { name: t("nav.shop"), path: "/shop" },
    { name: t("nav.track"), path: "/track" },
    { name: t("nav.contact"), path: "/contact" },
  ];

  const categoryLinks = categories.map((cat) => ({
    name: tCategory(cat.name),
    path: `/shop?category=${encodeURIComponent(cat.slug || cat.name)}`,
  }));

  const mobileNavLinks = [
    { name: t("nav.home"), path: "/" },
    { name: t("nav.shop"), path: "/shop" },
    ...categoryLinks,
    { name: t("nav.track"), path: "/track" },
    { name: t("nav.contact"), path: "/contact" },
  ];

  const isCategoryRouteActive =
    location.pathname === "/shop" && location.search.includes("category=");

  useEffect(() => {
    setMobileMenuOpen(false);
    setCategoriesOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        categoriesRef.current &&
        !categoriesRef.current.contains(event.target as Node)
      ) {
        setCategoriesOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCategoriesOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#15161d] text-white shadow-md border-b border-[#2b2d42]">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 lg:gap-4 h-16 sm:h-20">
          {/* Mobile/Tablet menu button + Logo */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-md text-gray-300 hover:text-white hover:bg-gray-800 focus:outline-none"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            <BrandLogo variant="light" size="md" className="whitespace-nowrap" />
          </div>

          {/* Desktop Navigation (compact single-line, zero overflow) */}
          <nav className="hidden lg:flex items-center justify-center gap-1 xl:gap-3 min-w-0">
            {primaryLinks.slice(0, 2).map((link) => {
              const isActive =
                link.path === "/shop"
                  ? location.pathname === "/shop" && !isCategoryRouteActive
                  : location.pathname + location.search === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative whitespace-nowrap px-3 py-2 text-sm font-semibold transition-colors duration-200 ${
                    isActive
                      ? "text-[#0077fe] font-bold"
                      : "text-gray-300 hover:text-[#0077fe]"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 inset-x-3 h-0.5 bg-[#0077fe] rounded-full shadow-[0_0_8px_#0077fe]" />
                  )}
                </Link>
              );
            })}

            {categoryLinks.length > 0 && (
              <div ref={categoriesRef} className="relative">
                <button
                  type="button"
                  onClick={() => setCategoriesOpen((prev) => !prev)}
                  className={`relative inline-flex items-center gap-1 whitespace-nowrap px-3 py-2 text-sm font-semibold transition-colors duration-200 ${
                    isCategoryRouteActive || categoriesOpen
                      ? "text-[#0077fe] font-bold"
                      : "text-gray-300 hover:text-[#0077fe]"
                  }`}
                  aria-expanded={categoriesOpen}
                  aria-haspopup="menu"
                >
                  <span>{t("nav.categories")}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      categoriesOpen ? "rotate-180" : ""
                    }`}
                  />
                  {isCategoryRouteActive && (
                    <span className="absolute bottom-0 inset-x-3 h-0.5 bg-[#0077fe] rounded-full shadow-[0_0_8px_#0077fe]" />
                  )}
                </button>

                {categoriesOpen && (
                  <div
                    role="menu"
                    className="absolute left-0 rtl:left-auto rtl:right-0 mt-2 w-60 rounded-xl bg-[#1e1f29] border border-[#2b2d42] shadow-2xl py-2 z-50"
                  >
                    {categoryLinks.map((catLink) => {
                      const isCatActive =
                        location.pathname + location.search === catLink.path;
                      return (
                        <Link
                          key={catLink.path}
                          to={catLink.path}
                          role="menuitem"
                          onClick={() => setCategoriesOpen(false)}
                          className={`block px-4 py-2 text-sm font-medium transition-colors ${
                            isCatActive
                              ? "text-[#0077fe] bg-[#0077fe]/10 font-bold"
                              : "text-gray-200 hover:text-[#0077fe] hover:bg-white/5"
                          }`}
                        >
                          {catLink.name}
                        </Link>
                      );
                    })}
                    <div className="my-1 border-t border-[#2b2d42]" />
                    <Link
                      to="/shop"
                      role="menuitem"
                      onClick={() => setCategoriesOpen(false)}
                      className="block px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0077fe] hover:bg-white/5 transition-colors"
                    >
                      {t("common.allCategories")}
                    </Link>
                  </div>
                )}
              </div>
            )}

            {primaryLinks.slice(2).map((link) => {
              const isActive = location.pathname + location.search === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative whitespace-nowrap px-3 py-2 text-sm font-semibold transition-colors duration-200 ${
                    isActive
                      ? "text-[#0077fe] font-bold"
                      : "text-gray-300 hover:text-[#0077fe]"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 inset-x-3 h-0.5 bg-[#0077fe] rounded-full shadow-[0_0_8px_#0077fe]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Header Right Actions (always pinned inside viewport) */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">
            <div className="hidden lg:inline-flex">
              <LanguageSwitcher variant="header" />
            </div>

            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-gray-300 hover:text-[#0077fe] hover:bg-gray-800/80 rounded-full transition"
              aria-label={t("header.searchPlaceholder")}
              title={t("header.searchPlaceholder")}
            >
              <Search className="h-5 w-5" />
            </button>

            <Link
              to={admin ? "/admin" : "/admin/login"}
              className={`inline-flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-full border transition whitespace-nowrap ${
                admin
                  ? "border-[#0077fe]/60 bg-[#0077fe]/10 text-[#0077fe] hover:bg-[#0077fe]/20"
                  : "border-[#2b2d42] bg-[#1e1f29]/70 text-gray-200 hover:text-[#0077fe] hover:border-[#0077fe]/60"
              }`}
              aria-label={admin ? `${t("nav.admin")} (${admin.name})` : t("nav.login")}
              title={admin ? `${t("nav.admin")} (${admin.name})` : t("nav.login")}
            >
              <User className="h-4 w-4 sm:h-4 sm:w-4 flex-shrink-0" />
              <span className="hidden sm:inline text-xs font-bold tracking-wide">
                Admin
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-gray-300 hover:text-[#0077fe] hover:bg-gray-800/80 rounded-full transition"
              aria-label={t("header.cartTitle")}
              title={t("header.cartTitle")}
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#0077fe] text-white text-[11px] font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-[0_0_8px_rgba(0,119,254,0.6)] animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet menu dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#1e1f29] border-b border-gray-800 px-4 pt-2 pb-6 space-y-1.5">
          <div className="py-2 mb-2 border-b border-gray-800 flex justify-between items-center">
            <span className="text-xs text-gray-400">Langue / اللغة:</span>
            <LanguageSwitcher variant="dark" />
          </div>
          {mobileNavLinks.map((link) => {
            const isActive = location.pathname + location.search === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive
                    ? "text-[#0077fe] bg-[#0077fe]/10 font-bold"
                    : "text-gray-300 hover:text-[#0077fe] hover:bg-gray-800"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-2 mt-2 border-t border-gray-800">
            <Link
              to={admin ? "/admin" : "/admin/login"}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-md text-base font-semibold text-[#0077fe] hover:bg-gray-800 transition-colors"
            >
              <User className="h-4 w-4" />
              <span>{admin ? t("nav.admin") : `${t("nav.admin")} / ${t("nav.login")}`}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
