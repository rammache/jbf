import React, { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle } from "lucide-react";
import { SEO } from "../components/SEO";
import { useSettings } from "../context/SettingsContext";
import { useLanguage } from "../context/LanguageContext";

export const Contact: React.FC = () => {
  const { settings } = useSettings();
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const legacyDefaultHours = new Set([
    "Lun - Sam: 09:00 - 20:00",
    "Mon - Sat: 9:00 AM - 8:00 PM"
  ]);
  const displayWorkingHours =
    settings.workingHours && !legacyDefaultHours.has(settings.workingHours.trim())
      ? settings.workingHours
      : t("pages.contact.hoursWeekdays");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setPhone("");
    setSubject("");
    setMessage("");
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 py-12 space-y-12">
      <SEO
        title={t("pages.contact.title")}
        description={t("pages.contact.subtitle")}
      />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold text-[#0077fe] uppercase tracking-wider">
          {t("pages.contact.badge")}
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-[#15161d] tracking-tight uppercase">
          {t("pages.contact.title")}
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
          {t("pages.contact.subtitle")}
        </p>
      </div>

      {/* Contact Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0077fe] flex items-center justify-center">
            <Phone className="w-5 h-5" />
          </div>
          <h2 className="text-sm font-black uppercase text-[#15161d]">{t("pages.contact.phoneTitle")}</h2>
          <p className="text-xs text-gray-500">{t("pages.contact.phoneDesc")}</p>
          <a
            href={`tel:${settings.phone.replace(/\s+/g, "")}`}
            className="block text-sm font-bold text-[#15161d] hover:text-[#0077fe] transition font-mono"
          >
            {settings.phone}
          </a>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-lg bg-green-50 text-green-600 flex items-center justify-center">
            <MessageCircle className="w-5 h-5" />
          </div>
          <h2 className="text-sm font-black uppercase text-[#15161d]">{t("pages.contact.whatsappTitle")}</h2>
          <p className="text-xs text-gray-500">{t("pages.contact.whatsappDesc")}</p>
          <a
            href={`https://wa.me/${settings.whatsapp.replace(/[^\d]/g, "")}?text=Hello%20${encodeURIComponent(settings.storeName)},%20I%20have%20an%20inquiry.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-bold text-green-600 hover:text-green-700 transition"
          >
            {t("pages.contact.whatsappTitle")} &rarr;
          </a>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <Mail className="w-5 h-5" />
          </div>
          <h2 className="text-sm font-black uppercase text-[#15161d]">{t("pages.contact.emailTitle")}</h2>
          <p className="text-xs text-gray-500">{t("pages.contact.emailDesc")}</p>
          <a
            href={`mailto:${settings.email}`}
            className="block text-sm font-bold text-[#15161d] hover:text-[#0077fe] transition"
          >
            {settings.email}
          </a>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-lg bg-gray-100 text-gray-800 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
          <h2 className="text-sm font-black uppercase text-[#15161d]">{t("pages.contact.hoursTitle")}</h2>
          <p className="text-xs font-semibold text-gray-800">
            {displayWorkingHours}
          </p>
        </div>
      </div>

      {/* Main Grid: Inquiry Form + Store Location */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Contact Form */}
        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm space-y-6">
          <div>
            <h2 className="text-xl font-black uppercase tracking-tight text-[#15161d]">
              {t("pages.contact.formTitle")}
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              {t("pages.contact.formSubtitle")}
            </p>
          </div>

          {submitted ? (
            <div className="p-6 bg-green-50 border border-green-200 rounded-xl text-center space-y-3">
              <CheckCircle className="w-12 h-12 text-green-600 mx-auto" />
              <h3 className="text-base font-bold text-green-900">{t("pages.contact.successMsg")}</h3>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 text-xs font-bold uppercase tracking-wider text-green-900 underline"
              >
                {t("pages.contact.formTitle")}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                    {t("pages.contact.nameLabel")}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex M."
                    className="w-full px-3.5 py-2.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0077fe] bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                    {t("pages.contact.emailLabel")}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@example.com"
                    className="w-full px-3.5 py-2.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0077fe] bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                    {t("pages.contact.phoneLabel")}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+212 6 00 00 00 00"
                    className="w-full px-3.5 py-2.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0077fe] bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                    {t("pages.contact.subjectLabel")}
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Phone Availability"
                    className="w-full px-3.5 py-2.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0077fe] bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                  {t("pages.contact.messageLabel")}
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can our team assist you today?"
                  className="w-full px-3.5 py-2.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0077fe] bg-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#15161d] hover:bg-[#0077fe] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition flex items-center justify-center gap-2 shadow"
              >
                <Send className="w-4 h-4 rtl:rotate-180" /> {t("pages.contact.sendBtn")}
              </button>
            </form>
          )}
        </div>

        {/* Store Location Card */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0077fe] flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-black uppercase text-[#15161d]">{t("pages.contact.showroomTitle")}</h2>
                <p className="text-xs text-gray-500">{settings.address || "Casablanca, Morocco"}</p>
              </div>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed">
              {t("pages.about.pillar2Desc")}
            </p>

            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 text-xs space-y-2">
              <p className="font-bold text-gray-800">{t("features.shippingTitle")}:</p>
              <p className="text-gray-600">
                {t("features.shippingDesc")}
              </p>
            </div>

            <div className="pt-2">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold uppercase tracking-wider rounded-lg transition"
              >
                <MapPin className="w-3.5 h-3.5" /> Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
