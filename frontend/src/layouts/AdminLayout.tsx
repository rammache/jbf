import React, { useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  Menu,
  Package,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Store,
  Tag,
  Tags,
  X
} from "lucide-react";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { BrandLogo } from "../components/BrandLogo";
import { LanguageSwitcher } from "../components/LanguageSwitcher";

interface AdminNavItem {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  to?: string;
  roles: string[];
}

export const AdminLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { admin, forbiddenError, clearForbiddenError, signOut } = useAuth();
  const { t } = useLanguage();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const role = admin?.role ?? "STAFF";
  const allNavigation: AdminNavItem[] = [
    { label: t("admin.layout.nav.overview"), icon: LayoutDashboard, to: "/admin", roles: ["SUPER_ADMIN", "ADMIN"] },
    { label: t("admin.layout.nav.categories"), icon: Tags, to: "/admin/categories", roles: ["SUPER_ADMIN", "ADMIN"] },
    { label: t("admin.layout.nav.products"), icon: Package, to: "/admin/products", roles: ["SUPER_ADMIN", "ADMIN", "STAFF"] },
    { label: t("admin.layout.nav.orders"), icon: ShoppingCart, to: "/admin/orders", roles: ["SUPER_ADMIN", "ADMIN", "STAFF"] },
    { label: t("admin.layout.nav.coupons"), icon: Tag, to: "/admin/coupons", roles: ["SUPER_ADMIN", "ADMIN"] },
    { label: t("admin.layout.nav.newsletter"), icon: Mail, to: "/admin/newsletter", roles: ["SUPER_ADMIN", "ADMIN"] },
    {
      label: role === "SUPER_ADMIN" ? t("admin.layout.nav.settings") : t("admin.settings.tabSecurity"),
      icon: role === "SUPER_ADMIN" ? Settings : ShieldCheck,
      to: "/admin/settings",
      roles: ["SUPER_ADMIN", "ADMIN", "STAFF"]
    }
  ];
  const navigation = allNavigation.filter((item) => item.roles.includes(role));

  const pageTitle = location.pathname.startsWith("/admin/settings")
    ? t("admin.layout.titles.settings")
    : location.pathname.startsWith("/admin/categories")
      ? t("admin.layout.titles.categories")
      : location.pathname.startsWith("/admin/products")
        ? t("admin.layout.titles.products")
        : location.pathname.startsWith("/admin/orders")
          ? t("admin.layout.titles.orders")
          : location.pathname.startsWith("/admin/coupons")
            ? t("admin.layout.titles.coupons")
            : location.pathname.startsWith("/admin/newsletter")
              ? t("admin.layout.titles.newsletter")
              : t("admin.layout.titles.overview");

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);
    setLogoutError("");

    try {
      await api.post("/api/auth/logout", undefined, { skipAuthHandlers: true });
      signOut();
      navigate("/admin/login", { replace: true });
    } catch {
      setLogoutError(t("admin.layout.logoutError"));
      setLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#f4f5f7] lg:flex lg:h-screen lg:overflow-hidden">
      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label={t("admin.layout.closeMenu")}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 rtl:left-auto rtl:right-0 z-50 flex w-64 flex-shrink-0 flex-col bg-[#15161d] text-white transition-transform duration-200 lg:static lg:h-full lg:translate-x-0 rtl:lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full rtl:translate-x-full"
        }`}
      >
        <div className="flex h-16 sm:h-20 items-center justify-between border-b border-white/10 px-5">
          <BrandLogo variant="light" size="sm" showLink={false} />
          <button
            type="button"
            className="rounded p-1.5 text-gray-400 hover:bg-white/10 hover:text-white lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label={t("admin.layout.closeMenu")}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-5 pt-6 pb-2">
          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
            {t("admin.layout.storeManagement")}
          </p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          {navigation.map((item) => {
            const Icon = item.icon;

            if (!item.to) {
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded px-3 py-2.5 text-xs font-semibold text-gray-500"
                  title={t("admin.layout.availableLater")}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4" /> {item.label}
                  </span>
                  <span className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                    {t("admin.layout.soon")}
                  </span>
                </div>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded px-3 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                    isActive
                      ? "bg-[#0077fe] text-white"
                      : "text-gray-300 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                <Icon className="h-4 w-4" /> {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4 space-y-2">
          <Link
            to="/"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-2 rounded border border-white/15 px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-gray-200 transition hover:border-[#0077fe] hover:text-white sm:hidden"
          >
            <Store className="h-4 w-4 text-[#0077fe]" /> {t("admin.layout.viewStore")}
          </Link>
          <Link
            to="/admin/settings"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 rounded bg-white/5 px-3 py-3 transition hover:bg-white/10"
            title={t("admin.layout.adminSettingsTitle")}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0077fe]/15 text-[#ff5c75]">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-white">
                {admin?.name ?? t("admin.layout.administrator")}
              </p>
              <p className="truncate text-[10px] text-gray-500">
                {admin?.email ?? t("admin.layout.adminAccess")}
              </p>
            </div>
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col lg:h-full lg:overflow-hidden">
        <header className="sticky top-0 z-30 flex h-16 flex-shrink-0 items-center gap-2 sm:gap-3 border-b border-gray-200 bg-white px-3 sm:px-6">
          <button
            type="button"
            className="flex-shrink-0 rounded p-2 text-gray-500 hover:bg-gray-100 hover:text-[#15161d] lg:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label={t("admin.layout.openMenu")}
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="min-w-0 flex-1">
            <p className="truncate text-[10px] font-bold uppercase tracking-wider text-gray-400">
              {t("admin.layout.adminPanel")}
            </p>
            <h1 className="truncate text-xs sm:text-sm font-black uppercase tracking-wide text-[#15161d]">
              {pageTitle}
            </h1>
          </div>

          <div className="ms-auto flex flex-shrink-0 items-center gap-1.5 sm:gap-2">
            {logoutError && (
              <span className="hidden text-[11px] font-semibold text-red-600 md:inline">
                {logoutError}
              </span>
            )}

            <LanguageSwitcher variant="light" />

            <Link
              to="/"
              className="hidden items-center gap-2 rounded border border-gray-200 px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-gray-600 transition hover:border-[#0077fe] hover:text-[#0077fe] sm:inline-flex whitespace-nowrap"
            >
              <Store className="h-4 w-4" /> {t("admin.layout.viewStore")}
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="inline-flex items-center gap-2 rounded bg-[#15161d] px-2.5 sm:px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-white transition hover:bg-[#2a2c38] disabled:cursor-not-allowed disabled:opacity-70 whitespace-nowrap"
              title={t("admin.layout.signOut")}
            >
              {loggingOut ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <LogOut className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">{t("admin.layout.signOut")}</span>
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto overflow-x-clip px-3 py-5 sm:px-6 sm:py-6 lg:px-8">
          {forbiddenError && (
            <div
              role="alert"
              className="mb-6 flex items-center justify-between rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs font-semibold text-amber-900 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 flex-shrink-0 text-amber-600" />
                <p>{forbiddenError}</p>
              </div>
              <button
                type="button"
                onClick={clearForbiddenError}
                className="rounded p-1 text-amber-700 hover:bg-amber-100"
                aria-label={t("admin.layout.dismissAlert")}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
          <Outlet />
        </main>
      </div>
    </div>
  );
};
