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
      className="bg-[#0B192C] text-white border-t border-amber-500/20 border-b-2 border-b-orange-500 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-3.5 flex items-start justify-between gap-3 sm:gap-4">
        <div className="flex items-start gap-3 min-w-0">
          <div
            className="mt-0.5 p-2 rounded-lg bg-orange-600/90 border border-orange-400/40 text-white shrink-0 shadow-xs"
            aria-hidden="true"
          >
            <CalendarClock className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>

          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-orange-400">
                ANNUAL SHUTDOWN NOTICE
              </p>
              <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-amber-300/60" aria-hidden="true" />
              <span className="hidden sm:inline text-[11px] font-medium text-amber-200/90">
                2026 – 2027 Seasonal Schedule
              </span>
            </div>

            <p className="text-xs sm:text-sm text-white leading-relaxed">
              Proquanic (Pvt) Ltd is currently observing its annual shutdown. Normal business operations will resume on{" "}
              <span className="font-semibold text-orange-300 whitespace-nowrap">Monday, 11 January 2027</span>.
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
          className="shrink-0 mt-0.5 p-1.5 rounded border border-slate-700/80 bg-slate-900/60 hover:bg-orange-600 hover:border-orange-500 text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
