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
      // Show banner after a short delay so it doesn't flash immediately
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
      className="fixed bottom-20 md:bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-[9999] animate-in slide-in-from-bottom-4 duration-500"
      role="dialog"
      aria-modal="true"
      aria-label="Cookie consent"
    >
      <div className="rounded-2xl bg-white border border-brand-hairline shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-brand-hairline">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
              <Cookie className="w-4 h-4 text-[#FAF8F5]" />
            </div>
            <div>
              <p className="font-bold text-sm text-brand-ink">Cookie Preferences</p>
              <p className="text-[11px] text-muted-foreground">Nawins Education · www.nawinseducation.com</p>
            </div>
          </div>
          <button
            onClick={reject}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-brand-subtle hover:text-brand-ink transition-colors"
            aria-label="Decline and close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-5 py-4">
          {!showSettings ? (
            <>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                We use cookies to improve your browsing experience, analyse site traffic, and show relevant content.
                You can customise your preferences or accept all cookies.
                See our{" "}
                <button
                  onClick={() => { setVisible(false); setLocation("/cookies"); }}
                  className="text-accent underline underline-offset-2 hover:text-brand-ink transition-colors"
                >
                  Cookie Policy
                </button>{" "}
                to learn more.
              </p>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={accept}
                  className="flex-1 min-w-[120px] rounded-xl bg-accent hover:bg-[#0C6B6E] text-white text-sm font-semibold py-2.5 px-4 transition-colors"
                >
                  Accept All
                </button>
                <button
                  onClick={reject}
                  className="flex-1 min-w-[90px] rounded-xl border border-brand-hairline bg-white text-brand-ink text-sm font-semibold py-2.5 px-4 hover:bg-brand-subtle transition-colors"
                >
                  Reject All
                </button>
                <button
                  onClick={() => setShowSettings(true)}
                  className="w-full rounded-xl border border-brand-hairline bg-white text-muted-foreground text-xs font-medium py-2 px-4 hover:bg-brand-subtle transition-colors mt-0.5"
                >
                  Cookie Settings
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="text-sm text-muted-foreground mb-4">
                Choose which cookies you'd like to allow. Strictly necessary cookies are always active.
              </p>

              {/* Always on */}
              <div className="flex items-start gap-3 mb-3 p-3 rounded-xl bg-brand-subtle">
                <ShieldCheck className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-0.5">
                    <p className="text-sm font-semibold text-brand-ink">Strictly Necessary</p>
                    <span className="text-[10px] bg-accent/15 text-accent font-semibold px-2 py-0.5 rounded-full">Always On</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Essential for the website to function. Cannot be disabled.</p>
                </div>
              </div>

              {/* Analytics toggle */}
              <div className="flex items-start gap-3 mb-3 p-3 rounded-xl bg-brand-subtle">
                <BarChart3 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-0.5">
                    <p className="text-sm font-semibold text-brand-ink">Analytics</p>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={analytics}
                        onChange={e => setAnalytics(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-[#CBE6E4] peer-focus:ring-2 peer-focus:ring-accent/30 rounded-full peer peer-checked:after:translate-x-4 peer-checked:bg-accent after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all" />
                    </label>
                  </div>
                  <p className="text-xs text-muted-foreground">Help us understand how visitors use our site.</p>
                </div>
              </div>

              {/* Marketing toggle */}
              <div className="flex items-start gap-3 mb-4 p-3 rounded-xl bg-brand-subtle">
                <Cookie className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-0.5">
                    <p className="text-sm font-semibold text-brand-ink">Marketing</p>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={marketing}
                        onChange={e => setMarketing(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-[#CBE6E4] peer-focus:ring-2 peer-focus:ring-accent/30 rounded-full peer peer-checked:after:translate-x-4 peer-checked:bg-accent after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all" />
                    </label>
                  </div>
                  <p className="text-xs text-muted-foreground">Used to show you relevant study abroad content.</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={saveCustom}
                  className="flex-1 rounded-xl bg-accent hover:bg-[#0C6B6E] text-white text-sm font-semibold py-2.5 px-4 transition-colors"
                >
                  Save Preferences
                </button>
                <button
                  onClick={() => setShowSettings(false)}
                  className="rounded-xl border border-brand-hairline bg-white text-muted-foreground text-sm font-medium py-2.5 px-4 hover:bg-brand-subtle transition-colors"
                >
                  Back
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
