import React, { useState, useEffect } from "react";
import { useSettings } from "../context/SettingsContext";
import { useLanguage } from "../context/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";

export const AnnouncementBar: React.FC = () => {
  const { settings, formatPrice } = useSettings();
  const { t, language } = useLanguage();
  const [index, setIndex] = useState(0);

  const announcements = [
    language === "ar"
      ? t("announcements.freeShipping")
      : (settings.announcement || `Livraison express gratuite dès ${formatPrice(settings.freeShippingThreshold)}`),
    t("announcements.genuine"),
    `${t("announcements.whatsapp")} ${settings.whatsapp}`
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % announcements.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [announcements.length]);

  return (
    <div className="bg-[#15161d] text-white py-1.5 border-b border-gray-800 text-xs font-medium tracking-wide">
      <div className="w-full px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
        <div className="flex-1 min-w-0 text-center transition-opacity duration-500 overflow-hidden text-ellipsis whitespace-nowrap">
          <span>{announcements[index]}</span>
        </div>
        {/* Hidden on desktop (lg:hidden) because Navbar header displays LanguageSwitcher */}
        <div className="flex-shrink-0 ms-1 lg:hidden">
          <LanguageSwitcher variant="dark" />
        </div>
      </div>
      </div>
      );
};
