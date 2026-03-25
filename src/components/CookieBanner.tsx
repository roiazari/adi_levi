"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";

export const SHOW_COOKIE_BANNER_EVENT = "show-cookie-banner";

const STORAGE_KEY = "roistudio-cookie-consent";

export function CookieBanner() {
  const [show, setShow] = useState(false);

  const tryShow = useCallback(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "accepted") return;
    } catch {
      /* private mode — still allow banner */
    }
    setShow(true);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.addEventListener(SHOW_COOKIE_BANNER_EVENT, tryShow);
    const t = setTimeout(tryShow, 2000);
    return () => {
      clearTimeout(t);
      window.removeEventListener(SHOW_COOKIE_BANNER_EVENT, tryShow);
    };
  }, [tryShow]);

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {
      /* ignore */
    }
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="dialog"
          aria-label="הודעת עוגיות"
          dir="rtl"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 32, stiffness: 380 }}
          className="fixed inset-x-0 bottom-0 z-[90] border-t border-white/10 bg-slate-950/80 backdrop-blur-md shadow-[0_-8px_32px_rgba(0,0,0,0.35)]"
        >
          <div className="mx-auto flex max-w-5xl flex-row items-center justify-between gap-3 px-4 py-2.5 sm:px-6 sm:py-3">
            <p className="min-w-0 flex-1 text-right text-[11px] leading-snug text-slate-200 sm:text-xs">
              אנחנו משתמשים בעוגיות כדי להבטיח שתקבלו את החוויה הטובה ביותר באתר שלנו.
            </p>
            <button
              type="button"
              onClick={accept}
              className="shrink-0 rounded-lg bg-primary-500/95 px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-primary-500"
            >
              אישור
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
