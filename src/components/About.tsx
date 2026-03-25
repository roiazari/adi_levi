"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/constants/siteConfig";

const POPOVER_WIDTH = 224;

const TEL_LINK = `tel:${siteConfig.phoneE164}`;
const WA_LINK = `${siteConfig.whatsappUrl}?text=${encodeURIComponent(
  "היי, אשמח לתאם שיחת ייעוץ בנושא מקרקעין ונדל״ן",
)}`;

type PopoverPosition = { left: number; top: number } | null;
type OpenContactPopoverDetail = {
  anchorRect?: { left: number; right: number; top: number; bottom: number };
};

export function About() {
  const [contactOpen, setContactOpen] = useState(false);
  const [popoverPosition, setPopoverPosition] = useState<PopoverPosition>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const updatePopoverPosition = () => {
    const btn = buttonRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const left = Math.max(16, rect.right - POPOVER_WIDTH);
    const top = rect.bottom + 8;
    setPopoverPosition({ left, top });
  };

  const handleContactToggle = () => {
    if (!contactOpen) {
      updatePopoverPosition();
    } else {
      setPopoverPosition(null);
    }
    setContactOpen((v) => !v);
  };

  useEffect(() => {
    if (!contactOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        buttonRef.current &&
        !popoverRef.current.contains(e.target as Node) &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        setContactOpen(false);
        setPopoverPosition(null);
      }
    };
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, [contactOpen]);

  useEffect(() => {
    if (!contactOpen) return;

    const close = () => {
      setContactOpen(false);
      setPopoverPosition(null);
    };

    // Close on scroll/resize so the menu doesn't "follow" the page
    window.addEventListener("scroll", close, { passive: true });
    window.addEventListener("resize", close);
    window.addEventListener("touchmove", close, { passive: true });
    window.addEventListener("wheel", close, { passive: true });

    return () => {
      window.removeEventListener("scroll", close);
      window.removeEventListener("resize", close);
      window.removeEventListener("touchmove", close);
      window.removeEventListener("wheel", close);
    };
  }, [contactOpen]);

  useEffect(() => {
    const openFromElsewhere = (e: Event) => {
      const ce = e as CustomEvent<OpenContactPopoverDetail>;
      const rect = ce.detail?.anchorRect;

      if (rect) {
        const left = Math.max(16, rect.right - POPOVER_WIDTH);
        const top = rect.bottom + 8;
        setPopoverPosition({ left, top });
        setContactOpen(true);
        return;
      }

      // Fallback: anchor to the About CTA button
      updatePopoverPosition();
      setContactOpen(true);
    };
    window.addEventListener("open-contact-popover", openFromElsewhere as EventListener);
    return () =>
      window.removeEventListener("open-contact-popover", openFromElsewhere as EventListener);
  }, []);

  return (
    <section id="about" className="py-20 md:py-28 bg-primary-100 overflow-hidden border-b border-primary-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top row: photo (left) + main text (right), vertically balanced */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-2 order-2 lg:order-2 flex justify-center lg:justify-start">
            <motion.div
              className="relative w-full aspect-[4/3] lg:aspect-square max-w-md lg:max-w-none rounded-2xl overflow-hidden bg-neutral-200 ring-1 ring-primary-900/10 shadow-md"
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <Image
                src="/adi_levi_pic.jpg"
                alt="עדי לוי"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
            </motion.div>
          </div>

          <div className="lg:col-span-3 order-1 lg:order-1 text-right">
            <motion.h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-950 mb-4 text-center md:text-right"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
            >
              אודות עורכת הדין עדי לוי
            </motion.h2>

            <motion.p
              className="text-xl sm:text-2xl md:text-3xl font-semibold text-primary-700 mb-8 text-center md:text-right leading-snug"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              מומחיות בליווי עסקאות מקרקעין ודיני מקרקעין
            </motion.p>

            <motion.div
              className="space-y-6 text-neutral-800 text-base sm:text-lg leading-relaxed text-right"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <p className="text-right">
                משרד עו&quot;ד עדי לוי מתמחה בליווי משפטי מקיף ומקצועי בעולם הנדל&quot;ן והמקרקעין. המשרד הוקם מתוך מטרה להעניק ללקוחותיו ביטחון ושקט נפשי באחת הצמתים הכלכליים המשמעותיים ביותר בחייהם – רכישה, מכירה או ניהול של נכסי מקרקעין.
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-neutral-950 pt-2 text-right">
                ניסיון ומקצועיות
              </h3>
              <p className="text-right">
                עם ניסיון עשיר בליווי עסקאות מכר יד שנייה, פרויקטים של קבלן (דירה מקבלן), התחדשות עירונית (תמ&quot;א 38 ופינוי בינוי) ורישום זכויות, המשרד מקפיד על בחינה משפטית מדוקדקת של כל פרט ופרט. אנו מאמינים כי תכנון נכון ובדיקות מקדמיות קפדניות הם המפתח לעסקה בטוחה ומוצלחת.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Bottom row: full-width CTA box with copy + button */}
        <motion.div
          className="mt-14 lg:mt-16 w-full max-w-4xl mx-auto rounded-2xl bg-neutral-950 border border-primary-600/45 p-6 sm:p-8 shadow-xl"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.25 }}
        >
          <div className="flex flex-col items-center gap-4 text-center">
            <p className="text-primary-100/95 font-semibold text-lg sm:text-xl leading-relaxed text-center">
              לשיחת ייעוץ וליווי משפטי בעסקת הנדל&quot;ן – צרו קשר. נשמח לעמוד לרשותכם בכל שלבי העסקה.
            </p>
            <button
              ref={buttonRef}
              type="button"
              onClick={handleContactToggle}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-primary-500 text-neutral-950 font-semibold text-base shadow-lg hover:bg-primary-400 transition-colors touch-manipulation"
            >
              <motion.span
                animate={{
                  rotate: [0, -12, 12, -8, 8, 0],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
                className="inline-flex"
              >
                <Phone className="w-5 h-5" />
              </motion.span>
              <span>קבע שיחת ייעוץ</span>
            </button>
          </div>
        </motion.div>

        {typeof document !== "undefined" &&
          createPortal(
            <AnimatePresence>
              {contactOpen && popoverPosition ? (
                <motion.div
                  key="contact-popover"
                  ref={popoverRef}
                  dir="rtl"
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className="fixed w-56 rounded-xl bg-white/95 backdrop-blur-md border border-primary-300/50 shadow-2xl overflow-hidden"
                  style={{
                    left: popoverPosition.left,
                    top: popoverPosition.top,
                    zIndex: 9999,
                  }}
                >
                  <p className="text-xs text-neutral-600 px-4 pt-3 pb-2 text-right border-b border-neutral-100">
                    {`מענה ישיר מ${siteConfig.siteName}`}
                  </p>
                  <div className="py-2">
                    <a
                      href={TEL_LINK}
                      onClick={() => {
                        setContactOpen(false);
                        setPopoverPosition(null);
                      }}
                      className="flex items-center gap-3 w-full px-4 py-3 text-right text-slate-700 hover:bg-primary-50/80 hover:text-primary-700 transition-colors"
                    >
                      <Phone className="w-5 h-5 text-primary-600 flex-shrink-0" aria-hidden />
                      <span className="flex-1 text-right">שיחת טלפון</span>
                    </a>
                    <a
                      href={WA_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        setContactOpen(false);
                        setPopoverPosition(null);
                      }}
                      className="flex items-center gap-3 w-full px-4 py-3 text-right text-slate-700 hover:bg-primary-50/80 hover:text-primary-700 transition-colors"
                    >
                      <MessageCircle className="w-5 h-5 text-primary-600 flex-shrink-0" aria-hidden />
                      <span className="flex-1 text-right">הודעת WhatsApp</span>
                    </a>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body
          )}
      </div>
    </section>
  );
}
