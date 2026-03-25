"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Accessibility, Minus, Plus, RotateCcw } from "lucide-react";

const STORAGE_KEY = "roi-acc-settings";

const FONT_MIN = 90;
const FONT_MAX = 130;
const FONT_STEP = 10;

type AccState = {
  fontSizePercent: number;
  contrast: boolean;
  grayscale: boolean;
  invertColors: boolean;
  readableFont: boolean;
  underlineLinks: boolean;
  highlightLinks: boolean;
  reduceMotion: boolean;
};

const defaultState: AccState = {
  fontSizePercent: 100,
  contrast: false,
  grayscale: false,
  invertColors: false,
  readableFont: false,
  underlineLinks: false,
  highlightLinks: false,
  reduceMotion: false,
};

function loadState(): AccState {
  if (typeof window === "undefined") return defaultState;
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    if (s) return { ...defaultState, ...JSON.parse(s) };
  } catch (_) {}
  return defaultState;
}

function saveState(s: AccState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch (_) {}
}

const MAIN_CONTENT_ID = "main-content";

function applyToBody(s: AccState) {
  const main = typeof document !== "undefined" ? document.getElementById(MAIN_CONTENT_ID) : null;
  const filterClasses = ["acc-contrast", "acc-grayscale", "acc-invert"];
  filterClasses.forEach((cls) => {
    document.body.classList.remove(cls);
    main?.classList.remove(cls);
  });
  if (main) {
    if (s.contrast) main.classList.add("acc-contrast");
    if (s.grayscale) main.classList.add("acc-grayscale");
    if (s.invertColors) main.classList.add("acc-invert");
  } else {
    if (s.contrast) document.body.classList.add("acc-contrast");
    if (s.grayscale) document.body.classList.add("acc-grayscale");
    if (s.invertColors) document.body.classList.add("acc-invert");
  }
  const bodyClasses = ["acc-readable-font", "acc-underline-links", "acc-highlight-links", "acc-reduce-motion"];
  bodyClasses.forEach((cls) => document.body.classList.remove(cls));
  document.body.style.fontSize = "";
  if (s.fontSizePercent !== 100) document.body.style.fontSize = `${s.fontSizePercent}%`;
  if (s.readableFont) document.body.classList.add("acc-readable-font");
  if (s.underlineLinks) document.body.classList.add("acc-underline-links");
  if (s.highlightLinks) document.body.classList.add("acc-highlight-links");
  if (s.reduceMotion) document.body.classList.add("acc-reduce-motion");
}

export function AccessibilityMenu() {
  const [open, setOpen] = useState(false);
  const [uiReady, setUiReady] = useState(false);
  const [state, setState] = useState<AccState>(defaultState);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const s = loadState();
    setState(s);
    applyToBody(s);
  }, []);

  useEffect(() => {
    applyToBody(state);
    saveState(state);
  }, [state]);

  const show = useCallback(() => setUiReady(true), []);
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.scrollY > 40) show();
    window.addEventListener("roi-ui-ready", show);
    return () => window.removeEventListener("roi-ui-ready", show);
  }, [show]);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (panelRef.current?.contains(target) || triggerRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [open]);

  const reset = () => {
    setState(defaultState);
    setOpen(false);
  };

  const openStatement = () => {
    setOpen(false);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("open-accessibility-statement"));
    }
  };

  const fontDown = () => setState((s) => ({ ...s, fontSizePercent: Math.max(FONT_MIN, s.fontSizePercent - FONT_STEP) }));
  const fontUp = () => setState((s) => ({ ...s, fontSizePercent: Math.min(FONT_MAX, s.fontSizePercent + FONT_STEP) }));

  const toggles: { key: Exclude<keyof AccState, "fontSizePercent">; label: string }[] = [
    { key: "contrast", label: "ניגודיות גבוהה" },
    { key: "grayscale", label: "גווני אפור" },
    { key: "invertColors", label: "היפוך צבעים" },
    { key: "readableFont", label: "גופן קריא" },
    { key: "underlineLinks", label: "קו תחתון לקישורים" },
    { key: "highlightLinks", label: "הדגשת קישורים" },
    { key: "reduceMotion", label: "עצירת אנימציות" },
  ];

  return (
    <>
      <motion.button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-6 left-6 z-[60] flex items-center justify-center w-14 h-14 rounded-full bg-slate-700 text-white shadow-lg hover:bg-slate-600 transition-colors"
        aria-label="תפריט נגישות"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={uiReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.3 }}
        style={!uiReady ? { pointerEvents: "none" } : undefined}
      >
        <Accessibility className="w-6 h-6" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="fixed bottom-6 left-6 z-[60] w-[320px] rounded-xl bg-slate-800 text-slate-200 shadow-2xl overflow-hidden border border-slate-600"
            role="dialog"
            aria-label="תפריט נגישות"
          >
              <div className="p-4 border-b border-slate-600 text-right">
                <h3 className="font-semibold text-white">תפריט נגישות</h3>
                <p className="text-slate-400 text-xs mt-1">התאם את תצוגת האתר לצרכים שלך.</p>
              </div>

              <div className="p-4 space-y-4 text-right text-sm">
                <div>
                  <p className="text-slate-300 mb-2">גודל גופן</p>
                  <div className="flex items-center justify-center gap-3" dir="ltr">
                    <button
                      type="button"
                      onClick={fontDown}
                      disabled={state.fontSizePercent <= FONT_MIN}
                      className="flex items-center justify-center w-9 h-9 rounded-full bg-primary-500 text-white hover:bg-primary-600 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                      aria-label="הקטן גופן"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="min-w-[3rem] text-center text-white font-medium">{state.fontSizePercent}%</span>
                    <button
                      type="button"
                      onClick={fontUp}
                      disabled={state.fontSizePercent >= FONT_MAX}
                      className="flex items-center justify-center w-9 h-9 rounded-full bg-primary-500 text-white hover:bg-primary-600 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                      aria-label="הגדל גופן"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {toggles.map(({ key, label }) => (
                  <label key={key} className="flex items-center justify-between gap-3 cursor-pointer">
                    <span>{label}</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={state[key] as boolean}
                      onClick={() => setState((s) => ({ ...s, [key]: !(s[key] as boolean) }))}
                      className={`relative w-10 h-6 rounded-full transition-colors shrink-0 ${(state[key] as boolean) ? "bg-primary-500" : "bg-slate-600"}`}
                    >
                      <motion.span
                        className="absolute top-1 left-1 w-4 h-4 rounded-full bg-white"
                        animate={{ x: (state[key] as boolean) ? 16 : 0 }}
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    </button>
                  </label>
                ))}
              </div>

              <p className="px-4 pb-2 text-slate-500 text-xs text-right">ההגדרות נשמרות לכניסה הבאה שלך</p>

              <div className="p-4 border-t border-slate-600 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={openStatement}
                  className="w-full py-2.5 rounded-lg text-primary-300 hover:text-primary-200 hover:bg-slate-700 text-sm font-medium underline-offset-2 hover:underline"
                >
                  הצהרת נגישות
                </button>
                <button
                  type="button"
                  onClick={reset}
                  className="w-full py-2.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-sm flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  איפוס הגדרות
                </button>
              </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
