"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const navLinks = [
  { href: "#about", label: "אודות" },
  { href: "#services", label: "השירותים שלי" },
  { href: "#reviews", label: "לקוחות מספרים" },
  { href: "#vision", label: "החזון המקצועי" },
  { href: "#articles", label: "מאמרים ומדריכים" },
  { href: "#faq", label: "שאלות נפוצות" },
  { href: "#pricing", label: "מחירון שירותים" },
  { href: "#contact", label: "צור קשר" },
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dir = "rtl";
    document.body.setAttribute("dir", "rtl");
  }, []);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="fixed top-0 left-0 right-0 z-50 bg-black backdrop-blur-md shadow-md border-b border-primary-900/40 transition-shadow duration-300"
      >
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" dir="rtl">
          <div className="flex flex-row items-center justify-between h-16 md:h-20 w-full">
            <a
              href="#about"
              className="text-xl md:text-2xl font-bold text-white hover:text-primary-300 transition-colors tracking-tight"
            >
              עדי לוי
            </a>

            <div className="hidden md:flex items-center gap-8 text-right">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-medium text-white hover:text-primary-300 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-white hover:text-primary-300 hover:bg-white/10"
                aria-label="תפריט"
              >
                {isMobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="fixed inset-0 bg-black/20 z-40 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25, ease: "easeOut" }}
              style={{ willChange: "transform, opacity" }}
              className="fixed top-0 right-0 bottom-0 w-72 bg-black/98 backdrop-blur-lg border-l border-primary-900/40 shadow-xl z-50 p-6 md:hidden"
            >
              <div className="flex justify-end items-center mb-6">
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-lg text-white hover:text-primary-300 hover:bg-white/10 transition-all duration-300"
                  aria-label="סגור תפריט"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="flex flex-col space-y-6 text-right">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setIsMobileMenuOpen(false);
                      const el = document.querySelector(link.href);
                      el?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className="block text-white hover:text-primary-300 hover:bg-white/10 active:text-primary-200 font-medium py-3 px-4 rounded-xl transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
