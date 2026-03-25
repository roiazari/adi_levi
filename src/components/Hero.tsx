"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SHOW_COOKIE_BANNER_EVENT } from "@/components/CookieBanner";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  const triggerUiReady = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("roi-ui-ready"));
    }
  };

  const handleScrollToAbout = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event(SHOW_COOKIE_BANNER_EVENT));
    }
    if (typeof document === "undefined") return;
    const el = document.getElementById("about");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    triggerUiReady();
  };

  useEffect(() => {
    const el = videoRef.current;
    if (el) {
      el.setAttribute("fetchpriority", "high");
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onScroll = () => {
      if (window.scrollY > 40) {
        triggerUiReady();
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <section
        id="hero"
        className="relative min-h-screen overflow-hidden bg-black"
      >
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        >
          <source
            src="https://assets.roistudio.co.il/hero-video.webm"
            type="video/webm"
            media="(min-width: 768px)"
          />
          <source
            src="https://assets.roistudio.co.il/hero-video_smartphone.webm"
            type="video/webm"
            media="(max-width: 767px)"
          />
        </video>
        <div className="absolute inset-0 bg-slate-900/65" />

        <div className="absolute left-1/2 bottom-[15%] -translate-x-1/2 z-10 px-4">
          <motion.button
            type="button"
            onClick={handleScrollToAbout}
            className="inline-flex flex-col items-center justify-center gap-3 rounded-full border border-white/60 bg-white/20 backdrop-blur-md px-7 py-4 text-white shadow-lg hover:bg-white/25 transition-colors"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold tracking-wide">
              אתר מקצועי לעסק שלך
            </span>
            <motion.span
              aria-hidden
              animate={{ y: [0, 6, 0], opacity: [1, 0.7, 1] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              className="text-white"
            >
              <ChevronDown className="w-5 h-5" />
            </motion.span>
          </motion.button>
        </div>
      </section>
    </>
  );
}
