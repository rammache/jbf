import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Loader2, Phone, Mail, MapPin, Clock } from "lucide-react";
import { useCategories } from "../context/CategoryContext";
import { useSettings } from "../context/SettingsContext";
import { useLanguage } from "../context/LanguageContext";
import { resolveWorkingHours } from "../utils/workingHours";
import { BOUTIQUE_MAPS_URL } from "./BoutiqueMap";
import { BrandLogo } from "./BrandLogo";

export const Footer: React.FC = () => {
  const { categories } = useCategories();
  const { settings } = useSettings();
  const { t, tCategory } = useLanguage();
  const displayWorkingHours = resolveWorkingHours(
    settings.workingHours,
    t("pages.contact.hoursWeekdays")
  );
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setMessage(t("footer.newsletterSuccess"));
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error || "Subscription failed.");
      }
    } catch {
      setStatus("error");
      setMessage("Could not connect to server.");
    }
  };

  return (
    <footer className="bg-[#15161d] text-gray-300 pt-14 pb-10 border-t border-[#2b2d42] w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand info */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <BrandLogo variant="light" size="md" />
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              {t("footer.aboutStore")}
            </p>
            <div className="space-y-2 pt-1 text-xs text-gray-400">
              <div className="flex items-start gap-2.5">
                <Phone className="w-3.5 h-3.5 text-[#0077fe] flex-shrink-0 mt-0.5" />
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  dir="ltr"
                  className="hover:text-[#0077fe] transition-colors"
                >
                  {settings.phone}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-3.5 h-3.5 text-[#0077fe] flex-shrink-0 mt-0.5" />
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-[#0077fe] transition-colors break-all"
                >
                  {settings.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#0077fe] flex-shrink-0 mt-0.5" />
                <a
                  href={BOUTIQUE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0077fe] transition-colors"
                >
                  {settings.address}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-3.5 h-3.5 text-[#0077fe] flex-shrink-0 mt-0.5" />
                <span>{displayWorkingHours}</span>
              </div>
            </div>
          </div>

          {/* Quick shop */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">{t("footer.quickLinks")}</h3>
            <ul className="space-y-2.5 text-xs">
              {categories.length > 0 ? (
                categories.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      to={`/shop?category=${encodeURIComponent(cat.slug || cat.name)}`}
                      className="hover:text-[#0077fe] transition-colors inline-block"
                    >
                      {tCategory(cat.name)}
                    </Link>
                  </li>
                ))
              ) : (
                <li>
                  <Link to="/shop" className="hover:text-[#0077fe] transition-colors inline-block">
                    {t("nav.shop")}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Customer Service & Policies */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">{t("footer.customerService")}</h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/track" className="hover:text-[#0077fe] transition-colors font-semibold text-gray-200 inline-block">
                  {t("nav.track")}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#0077fe] transition-colors inline-block">
                  {t("nav.contact")}
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#0077fe] transition-colors inline-block">
                  {t("nav.faq")}
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="hover:text-[#0077fe] transition-colors inline-block">
                  {t("nav.shipping")}
                </Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-[#0077fe] transition-colors inline-block">
                  {t("nav.returns")}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#0077fe] transition-colors inline-block">
                  {t("nav.about")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">{t("footer.newsletterTitle")}</h3>
            <p className="text-xs text-gray-400 mb-3 leading-relaxed">
              {t("footer.newsletterDesc")}
            </p>

            {status === "success" ? (
              <div className="flex items-center gap-2 text-green-400 text-xs font-semibold py-2">
                <Check className="w-4 h-4 flex-shrink-0" /> {message}
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex w-full">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t("footer.newsletterPlaceholder")}
                    className="min-w-0 flex-1 bg-[#1e1f29] text-xs px-3 py-2.5 rounded-l rtl:rounded-l-none rtl:rounded-r text-white placeholder-gray-500 border border-gray-700 focus:outline-none focus:border-[#0077fe]"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="shrink-0 whitespace-nowrap bg-[#0077fe] hover:bg-[#005fc9] text-white text-xs font-bold uppercase px-4 py-2.5 rounded-r rtl:rounded-r-none rtl:rounded-l transition flex items-center justify-center"
                  >
                    {status === "loading" ? <Loader2 className="w-4 h-4 animate-spin" /> : t("footer.subscribe")}
                  </button>
                </div>
                {status === "error" && (
                  <p className="text-xs text-red-400">{message}</p>
                )}
              </form>
            )}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#2b2d42] flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <div className="space-y-1 text-center md:text-start">
            <p>© 2026 {settings.storeName || "Jabour Phone"}. {t("footer.copyright")}</p>
            <p className="text-[11px] text-gray-500">
              Theme base inspired by <a href="https://colorlib.com" target="_blank" rel="noopener noreferrer" className="hover:underline text-gray-400">Colorlib</a> (CC BY 3.0). Full-stack platform custom developed for Jabour Phone.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-4 gap-y-2 shrink-0">
            <Link to="/privacy" className="text-gray-400 hover:text-[#0077fe] transition-colors">
              {t("nav.privacy")}
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/terms" className="text-gray-400 hover:text-[#0077fe] transition-colors">
              {t("nav.terms")}
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/about" className="text-gray-400 hover:text-[#0077fe] transition-colors">
              {t("nav.about")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
