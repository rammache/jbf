import React, { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";
import { LogoMotion3D } from "./LogoMotion3D";
import { useLanguage } from "../context/LanguageContext";

const SESSION_KEY = "jabour-intro-played";
export const REPLAY_INTRO_EVENT = "jabour:replay-intro";

export const LogoIntroOverlay: React.FC = () => {
  const { language } = useLanguage();
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      if (typeof window === "undefined") return false;
      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return false;
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });
  const [exiting, setExiting] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [textReveal, setTextReveal] = useState(false);

  const dismiss = useCallback(() => {
    setExiting(true);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore storage errors
    }
    window.setTimeout(() => {
      setVisible(false);
      setExiting(false);
      setTextReveal(false);
    }, 520);
  }, []);

  // Trigger synchronized brand text reveal right after 3D impact (0.78s)
  useEffect(() => {
    if (!visible) return;
    setTextReveal(false);
    const timer = window.setTimeout(() => {
      setTextReveal(true);
    }, 780);
    // Safety hard-timeout in case tab was backgrounded
    const safetyTimer = window.setTimeout(() => {
      dismiss();
    }, 4200);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(safetyTimer);
    };
  }, [visible, replayKey, dismiss]);

  // Listen for manual full-screen replay requests from Hero / Navbar
  useEffect(() => {
    const handleReplay = () => {
      setExiting(false);
      setTextReveal(false);
      setReplayKey((k) => k + 1);
      setVisible(true);
    };
    window.addEventListener(REPLAY_INTRO_EVENT, handleReplay);
    return () => window.removeEventListener(REPLAY_INTRO_EVENT, handleReplay);
  }, []);

  if (!visible) return null;

  const skipLabel = language === "ar" ? "تخطي" : "Passer";
  const tagline =
    language === "ar"
      ? "هواتف ذكية أصلية • ضمان رسمي"
      : "SMARTPHONES AUTHENTIQUES • GARANTIE OFFICIELLE";

  return (
    <div
      role="dialog"
      aria-label="Jabour Phone 3D Intro"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#040710] transition-all duration-500 ease-out ${
        exiting ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      {/* Ambient studio radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(0, 119, 254, 0.22) 0%, rgba(14, 165, 233, 0.08) 32%, rgba(4, 7, 16, 0.98) 72%)",
        }}
      />

      {/* Subtle studio grid lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(56,189,248,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.12) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(circle at center, black 25%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(circle at center, black 25%, transparent 75%)",
        }}
      />

      {/* Skip button */}
      <button
        type="button"
        onClick={dismiss}
        className="absolute top-5 right-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-gray-300 backdrop-blur-md transition hover:border-[#0077fe]/60 hover:bg-[#0077fe]/20 hover:text-white"
      >
        <span>{skipLabel}</span>
        <X className="h-3.5 w-3.5" />
      </button>

      {/* 3D Motion Graphic Canvas */}
      <div className="relative z-10 w-full max-w-[540px] h-[340px] sm:h-[420px] px-4">
        <LogoMotion3D
          mode="intro"
          replayTrigger={replayKey}
          onIntroComplete={dismiss}
        />
      </div>

      {/* Synchronized Brand Typography Reveal */}
      <div
        dir="ltr"
        className={`relative z-10 -mt-3 flex flex-col items-center text-center transition-all duration-500 ease-out ${
          textReveal
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-4 scale-95"
        }`}
      >
        <div className="flex items-baseline text-3xl sm:text-4xl font-black uppercase tracking-tight">
          <span className="text-white drop-shadow-[0_2px_12px_rgba(255,255,255,0.2)]">
            JABOUR
          </span>
          <span className="ml-2 text-[#0077fe] drop-shadow-[0_0_20px_rgba(0,119,254,0.85)]">
            PHONE
          </span>
          <span className="ml-0.5 text-[#38bdf8]">.</span>
        </div>

        {/* Sweeping electric accent line */}
        <div className="mt-2.5 h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
          <div
            className={`h-full bg-gradient-to-r from-[#0077fe] via-[#38bdf8] to-[#0077fe] transition-transform duration-700 ease-out ${
              textReveal ? "translate-x-0" : "-translate-x-full"
            }`}
          />
        </div>

        <p className="mt-2.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.26em] text-sky-200/75">
          {tagline}
        </p>
      </div>
    </div>
  );
};
