import { useState, useEffect } from "react";
import { X, Cookie, ShieldCheck, BarChart3 } from "lucide-react";
import { useLocation } from "wouter";
import { applyConsentToPlatforms } from "@/lib/analytics";

const STORAGE_KEY = "nawins_cookie_consent";

type ConsentState = { analytics: boolean; marketing: boolean; decided: boolean };

function loadConsent(): ConsentState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ConsentState;
  } catch {
    return null;
  }
}

function saveConsent(state: ConsentState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const existing = loadConsent();
    if (existing?.decided) {
      applyConsentToPlatforms(existing);
    } else {
      const t = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(t);
    }
  }, []);

  const accept = () => {
    const state = { analytics: true, marketing: true, decided: true };
    saveConsent(state);
    applyConsentToPlatforms(state);
    setVisible(false);
  };

  const reject = () => {
    const state = { analytics: false, marketing: false, decided: true };
    saveConsent(state);
    applyConsentToPlatforms(state);
    setVisible(false);
  };

  const saveCustom = () => {
    const state = { analytics, marketing, decided: true };
    saveConsent(state);
    applyConsentToPlatforms(state);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-16 md:bottom-3 left-3 right-3 md:left-4 md:right-4 max-w-4xl mx-auto z-[9999] animate-in slide-in-from-bottom-4 duration-300"
      role="dialog"
      aria-modal="false"
      aria-label="Cookie consent"
    >
      <div className="rounded-xl bg-white/98 backdrop-blur-md border border-brand-hairline shadow-xl overflow-hidden">
        {!showSettings ? (
          <div className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-start sm:items-center gap-2.5 min-w-0">
              <Cookie className="w-4 h-4 text-accent shrink-0 mt-0.5 sm:mt-0" />
              <p className="text-xs text-muted-foreground leading-snug">
                We use cookies to improve site performance and analytics.{" "}
                <button
                  type="button"
                  onClick={() => {
                    setVisible(false);
                    setLocation("/cookies");
                  }}
                  className="text-accent underline underline-offset-2 hover:text-brand-ink cursor-pointer"
                >
                  Cookie Policy
                </button>
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
              <button
                type="button"
                onClick={accept}
                className="rounded-lg bg-accent hover:bg-[#0C6B6E] text-white text-xs font-semibold py-1.5 px-3 transition-colors cursor-pointer"
              >
                Accept
              </button>
              <button
                type="button"
                onClick={reject}
                className="rounded-lg border border-brand-hairline bg-white text-brand-ink text-xs font-semibold py-1.5 px-3 hover:bg-brand-subtle transition-colors cursor-pointer"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => setShowSettings(true)}
                className="rounded-lg border border-brand-hairline bg-white text-muted-foreground text-xs font-medium py-1.5 px-2.5 hover:bg-brand-subtle transition-colors cursor-pointer"
              >
                Settings
              </button>
              <button
                type="button"
                onClick={reject}
                className="rounded-lg p-1 text-muted-foreground hover:bg-brand-subtle hover:text-brand-ink transition-colors cursor-pointer"
                aria-label="Decline and close"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-brand-hairline pb-2">
              <p className="font-bold text-xs text-brand-ink">Cookie Preferences · www.nawinseducation.com</p>
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                className="text-xs text-muted-foreground hover:text-brand-ink cursor-pointer"
              >
                Back
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-brand-subtle">
                <span className="inline-flex items-center gap-1.5 font-semibold text-brand-ink">
                  <ShieldCheck className="w-3.5 h-3.5 text-accent" /> Necessary
                </span>
                <span className="text-[10px] font-bold text-accent">Always On</span>
              </div>
              <label className="flex items-center justify-between p-2.5 rounded-lg bg-brand-subtle cursor-pointer">
                <span className="inline-flex items-center gap-1.5 font-semibold text-brand-ink">
                  <BarChart3 className="w-3.5 h-3.5 text-accent" /> Analytics
                </span>
                <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
              </label>
              <label className="flex items-center justify-between p-2.5 rounded-lg bg-brand-subtle cursor-pointer">
                <span className="inline-flex items-center gap-1.5 font-semibold text-brand-ink">
                  <Cookie className="w-3.5 h-3.5 text-accent" /> Marketing
                </span>
                <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
              </label>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={reject}
                className="rounded-lg border border-brand-hairline px-3 py-1.5 text-xs font-semibold text-brand-ink cursor-pointer"
              >
                Reject All
              </button>
              <button
                type="button"
                onClick={saveCustom}
                className="rounded-lg bg-accent hover:bg-[#0C6B6E] px-4 py-1.5 text-xs font-semibold text-white cursor-pointer"
              >
                Save Preferences
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
