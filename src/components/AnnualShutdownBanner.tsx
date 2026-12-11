import React, { useState } from "react";
import { CalendarClock, X } from "lucide-react";

const SHUTDOWN_DISMISSED_SESSION_KEY = "proquanic_annual_shutdown_notice_v2_dismissed";

export const AnnualShutdownBanner: React.FC = () => {
  const [dismissed, setDismissed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.sessionStorage.getItem(SHUTDOWN_DISMISSED_SESSION_KEY) === "true";
    } catch {
      return false;
    }
  });

  if (dismissed) {
    return null;
  }

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(SHUTDOWN_DISMISSED_SESSION_KEY, "true");
    } catch {
      // Ignore storage access restrictions; React state keeps banner dismissed across SPA navigation.
    }
  };

  return (
    <div
      role="region"
      aria-label="Annual Shutdown Notice"
      className="relative overflow-hidden bg-gradient-to-r from-[#0B192C] via-[#102D28] to-[#0B192C] text-white border-t border-amber-400/45 border-b-2 border-b-orange-500 shadow-md print:hidden"
    >
      {/* Subtle seasonal warm glow and restrained evergreen/gold corner ornaments on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(245,158,11,0.12),transparent_45%),radial-gradient(ellipse_at_bottom_right,rgba(16,185,129,0.12),transparent_45%)]"
      />

      <svg
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute left-3 top-1/2 -translate-y-1/2 w-12 h-12 text-amber-300/25"
        viewBox="0 0 64 64"
        fill="none"
      >
        <path
          d="M12 52C18 36 28 24 44 16M16 40C20 35 26 32 32 32M22 30C24 24 28 20 34 18M28 42C34 40 40 41 44 45"
          stroke="#34D399"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M46 10L47.8 14.2L52 16L47.8 17.8L46 22L44.2 17.8L40 16L44.2 14.2L46 10Z"
          fill="currentColor"
        />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex items-start justify-between gap-3 sm:gap-5">
        <div className="flex items-start gap-3 sm:gap-4 min-w-0">
          <div
            className="mt-0.5 p-2 sm:p-2.5 rounded-lg bg-gradient-to-br from-orange-500 to-amber-600 border border-amber-300/50 text-white shrink-0 shadow-sm"
            aria-hidden="true"
          >
            <CalendarClock className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>

          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <p className="text-xs sm:text-[13px] font-extrabold uppercase tracking-wider text-amber-300">
                ANNUAL SHUTDOWN NOTICE
              </p>
              <span className="hidden sm:inline text-amber-300/60" aria-hidden="true">
                ·
              </span>
              <span className="text-[11px] sm:text-xs font-semibold text-emerald-200">
                Season&apos;s Greetings · Resuming Monday, 11 January 2027
              </span>
            </div>

            <p className="text-xs sm:text-sm text-white leading-relaxed">
              Proquanic (Pvt) Ltd is currently observing its annual shutdown. Normal business operations will resume on{" "}
              <span className="font-bold text-amber-300 whitespace-nowrap">Monday, 11 January 2027</span>.
            </p>

            <p className="text-xs text-slate-200 leading-relaxed">
              Website enquiries and quotation requests remain open and will be attended to when normal business
              operations resume.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close Annual Shutdown Notice"
          title="Dismiss notice"
          className="shrink-0 mt-0.5 min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-md border border-amber-400/35 bg-slate-900/70 hover:bg-orange-600 hover:border-orange-400 text-amber-100 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
