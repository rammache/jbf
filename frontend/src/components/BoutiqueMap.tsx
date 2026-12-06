import React from "react";
import { MapPin, ExternalLink, Clock } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { resolveWorkingHours } from "../utils/workingHours";
import { BOUTIQUE_MAPS_URL, getBoutiqueMapEmbedUrl } from "../utils/boutiqueMap";

export { BOUTIQUE_MAPS_URL, BOUTIQUE_COORDS, getBoutiqueMapEmbedUrl } from "../utils/boutiqueMap";

interface BoutiqueMapProps {
  variant?: "full" | "compact";
  className?: string;
}

export const BoutiqueMap: React.FC<BoutiqueMapProps> = ({
  variant = "full",
  className = ""
}) => {
  const { t, language } = useLanguage();
  const { settings } = useSettings();

  const embedUrl = getBoutiqueMapEmbedUrl(language);
  const displayWorkingHours = resolveWorkingHours(
    settings.workingHours,
    t("pages.contact.hoursWeekdays")
  );
  const fullAddress = [settings.address, settings.city].filter(Boolean).join(", ");

  if (variant === "compact") {
    return (
      <div className={`space-y-4 ${className}`}>
        <div className="w-full h-64 rounded-xl overflow-hidden border border-gray-200 bg-gray-100">
          <iframe
            src={embedUrl}
            title="Jabour Phone - Google Maps"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <div>
          <a
            href={BOUTIQUE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#15161d] hover:bg-[#0077fe] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition shadow-sm"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>{t("shop.openInMaps")}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <section
      aria-label={t("shop.mapTitle")}
      className={`bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden ${className}`}
    >
      <div className="p-6 sm:p-8 border-b border-gray-100 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0077fe] uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" /> {t("shop.mapBadge")}
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-[#15161d] tracking-tight uppercase">
            {t("shop.mapTitle")}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 max-w-2xl leading-relaxed">
            {t("shop.mapSubtitle")}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-xs text-gray-600">
            {fullAddress && (
              <span className="inline-flex items-center gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#0077fe] flex-shrink-0" />
                {fullAddress}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Clock className="w-3.5 h-3.5 text-[#0077fe] flex-shrink-0" />
              {displayWorkingHours}
            </span>
          </div>
        </div>

        <div className="flex-shrink-0">
          <a
            href={BOUTIQUE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#15161d] hover:bg-[#0077fe] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition shadow"
          >
            <MapPin className="w-4 h-4" />
            <span>{t("shop.openInMaps")}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="w-full h-72 sm:h-80 lg:h-96 bg-gray-100">
        <iframe
          src={embedUrl}
          title={t("shop.mapTitle")}
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  );
};
