import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  LogIn,
  Mail,
  ShieldCheck
} from "lucide-react";
import { ApiError, api, setAuthToken } from "../../api";
import { isAdminUser, useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { BrandLogo } from "../../components/BrandLogo";
import { LanguageSwitcher } from "../../components/LanguageSwitcher";

export const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn } = useAuth();
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");

  const from = (location.state as { from?: unknown } | null)?.from;
  const returnTo =
    typeof from === "string" &&
      from.startsWith("/admin") &&
      !from.startsWith("/admin/login")
      ? from
      : "/admin";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;

    setStatus("loading");
    setError("");

    try {
      const body = await api.post<{
        success?: boolean;
        error?: string;
        data?: unknown;
        token?: string;
      }>(
        "/api/auth/login",
        { email: email.trim(), password },
        { skipAuthHandlers: true }
      );

      if (body?.success && isAdminUser(body.data)) {
        if (body.token) {
          setAuthToken(body.token);
        }
        setPassword("");
        signIn(body.data);
        navigate(returnTo, { replace: true });
        return;
      }

      setStatus("error");
      setError(body?.error || t("admin.login.unableToSignIn"));
    } catch (err) {
      setStatus("error");
      if (err instanceof ApiError) {
        setError(err.message || t("admin.login.invalidCredentials"));
      } else {
        setError(t("admin.login.serverError"));
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f5f7] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden grid lg:grid-cols-2">
        {/* Brand panel */}
        <div className="relative hidden lg:flex flex-col justify-between bg-[#15161d] text-white p-10 overflow-hidden">
          <div
            className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#0077fe]/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-[#0077fe]/10 blur-3xl"
            aria-hidden="true"
          />

          <BrandLogo variant="light" size="md" />

          <div className="relative space-y-4 py-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-white/5 text-[11px] font-bold uppercase tracking-wider text-gray-200">
              <ShieldCheck className="h-4 w-4 text-[#0077fe]" /> {t("admin.login.storeManagement")}
            </span>
            <h1 className="text-4xl font-black leading-tight tracking-tight">
              {t("admin.login.heroTitle")}
            </h1>
            <p className="text-sm leading-relaxed text-gray-400">
              {t("admin.login.heroDesc")}
            </p>
          </div>

          <p className="relative text-[11px] text-gray-500">
            {t("admin.login.copyright")}
          </p>
        </div>

        {/* Form panel */}
        <div className="p-6 sm:p-10">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div className="lg:hidden">
              <BrandLogo variant="dark" size="md" />
            </div>
            <div className="ms-auto">
              <LanguageSwitcher variant="light" />
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0077fe]">
              {t("admin.login.adminArea")}
            </p>
            <h2 className="text-2xl font-black text-[#15161d] tracking-tight">
              {t("admin.login.signIn")}
            </h2>
            <p className="text-sm text-gray-500">
              {t("admin.login.subtitle")}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2"
              >
                {t("admin.login.email")}
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={status === "loading"}
                  placeholder={t("admin.login.emailPlaceholder")}
                  className="w-full rounded border border-gray-300 bg-white py-3 ps-10 pe-3 text-sm text-[#15161d] placeholder-gray-400 focus:border-[#0077fe] focus:outline-none focus:ring-1 focus:ring-[#0077fe] disabled:bg-gray-50"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2"
              >
                {t("admin.login.password")}
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={status === "loading"}
                  placeholder={t("admin.login.passwordPlaceholder")}
                  className="w-full rounded border border-gray-300 bg-white py-3 ps-10 pe-11 text-sm text-[#15161d] placeholder-gray-400 focus:border-[#0077fe] focus:outline-none focus:ring-1 focus:ring-[#0077fe] disabled:bg-gray-50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute end-2 top-1/2 -translate-y-1/2 rounded p-2 text-gray-400 hover:text-[#15161d]"
                  aria-label={showPassword ? t("admin.login.hidePassword") : t("admin.login.showPassword")}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {status === "error" && (
              <div
                role="alert"
                className="rounded border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-700"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="flex w-full items-center justify-center gap-2 rounded bg-[#0077fe] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#005fc9] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> {t("admin.login.signingIn")}
                </>
              ) : (
                <>
                  <LogIn className="h-4 w-4" /> {t("admin.login.signInBtn")}
                </>
              )}
            </button>
          </form>

          <div className="mt-8 flex items-center justify-between text-xs">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-semibold text-gray-500 hover:text-[#0077fe]"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {t("admin.login.backToStore")}
            </Link>
            <span className="text-gray-400">{t("admin.login.secureAccess")}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
