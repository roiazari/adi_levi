"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import dynamic from "next/dynamic";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";

const ANIMATION_DELAY_MS = 150;

const ThreeScene = dynamic(() => import("./ThreeScene").then((m) => ({ default: m.ThreeScene })), {
  ssr: false,
});

const ThreeFallback = () => (
  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-100/80 via-slate-100/80 to-primary-50/80">
    <span className="text-4xl font-bold text-primary-200/60 select-none">RS</span>
  </div>
);

/** Starts the entrance animation only after the 3D scene has mounted and had time to compile shaders. */
function ThreeSceneWithDelay({
  onReady,
  delayMs,
}: {
  onReady: () => void;
  delayMs: number;
}) {
  useEffect(() => {
    const t = setTimeout(onReady, delayMs);
    return () => clearTimeout(t);
  }, [onReady, delayMs]);
  return <ThreeScene />;
}

const POPOVER_WIDTH = 224;
const primaryTitle = "Roi Studio";
const secondaryTitle = "בונים אתר שמקדם את העסק שלכם";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

const letterVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

const TEL_LINK = "tel:+972542412474";
const WA_LINK = "https://wa.me/972542412474?text=היי%2C%20אני%20מעוניין%2Fת%20בשיחת%20ייעוץ%20לגבי%20בניית%20אתר";

type PopoverPosition = { left: number; top: number } | null;
type OpenContactPopoverDetail = {
  anchorRect?: { left: number; right: number; top: number; bottom: number };
};

export function About() {
  const [contactOpen, setContactOpen] = useState(false);
  const [popoverPosition, setPopoverPosition] = useState<PopoverPosition>(null);
  const [animationReady, setAnimationReady] = useState(false);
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
    <section id="about" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top row: 3D (left) + main text (right), vertically balanced */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-2 order-2 lg:order-2 flex justify-center lg:justify-start">
            <motion.div
              className="relative w-full aspect-[4/3] lg:aspect-square max-w-md lg:max-w-none rounded-2xl overflow-hidden bg-gradient-to-br from-primary-100/90 via-slate-100/90 to-primary-50/90 touch-none"
              style={{ willChange: "transform" }}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={
                animationReady
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.98 }
              }
              transition={{ duration: 0.6 }}
            >
              <Suspense fallback={<ThreeFallback />}>
                <ThreeSceneWithDelay
                  onReady={() => setAnimationReady(true)}
                  delayMs={ANIMATION_DELAY_MS}
                />
              </Suspense>
            </motion.div>
          </div>

          <div className="lg:col-span-3 order-1 lg:order-1 text-right">
            <motion.h2
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 mb-4 flex justify-center md:justify-end"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <span dir="ltr" className="inline-block">
                {primaryTitle.split("").map((char, i) => (
                  <motion.span
                    key={i}
                    variants={letterVariants}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    className="inline-block"
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </span>
            </motion.h2>

            <motion.p
              className="text-xl sm:text-2xl md:text-3xl font-semibold text-primary-600 mb-10 text-center md:text-right"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              {secondaryTitle}
            </motion.p>

            <motion.div
              className="space-y-6 text-slate-700 text-base sm:text-lg leading-relaxed text-right"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <p className="text-right">
                אתר טוב הוא נכס דיגיטלי שצריך להזרים לכם לקוחות לעסק ולייצר לכם רווחים. בין אם אתם עורכי דין, רואי חשבון, אדריכלים, בעלי קליניקות לרפואה משלימה, חשמלאים, מוסכים או מכוני יופי – המטרה שלי היא אחת: לייצר לכם נוכחות דיגיטלית סמכותית שתופסת את העין וממירה גולשים ללקוחות.
              </p>
              <p className="text-right">
                אני בונה את האתר שלכם בקוד בטכנולוגיות המתקדמות ביותר. זה מאפשר לי שליטה מוחלטת בכל פרט קטן בעיצוב ובביצועים, כדי שהכל ייראה אלגנטי ומדויק, ויעבוד מהר ונוח למשתמש גם מהנייד וגם מהמחשב.
              </p>
              <p className="text-right">
                חשוב לי שתדעו בדיוק מה קורה באתר שלכם. אני מחבר כל פרויקט לכלי המחקר של Google Analytics, כדי שנוכל לראות יחד מאיפה מגיעים הלקוחות, מה מעניין אותם ואיך אפשר למקסם את הפניות והרווחים.
              </p>
              <p className="text-right">
                כדי שהאתר יביא תנועה, הוא חייב להיבנות נכון מהיסוד. אני דואג שהתשתית הטכנית תהיה מותאמת למנועי החיפוש מהרגע הראשון, מה שיעזור ללקוחות שלכם למצוא אתכם בקלות.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Bottom row: full-width CTA box with copy + button */}
        <motion.div
          className="mt-14 lg:mt-16 w-full max-w-4xl mx-auto rounded-2xl bg-gradient-to-br from-primary-50/90 to-primary-100/50 border border-primary-100/80 p-6 sm:p-8 shadow-sm"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.25 }}
        >
          <div className="flex flex-col items-center gap-4 text-center">
            <p className="text-primary-800 font-semibold text-lg sm:text-xl leading-relaxed text-center">
              אצלי אתם לא עוד מספר במערכת. אתם עובדים ישירות מולי – מי שבאמת בונה ומעצב לכם את האתר. אני כאן כדי להקשיב, לייעץ וללוות אתכם לכל אורך הדרך עד שהאתר באוויר ומתחיל לייצר תוצאות.
            </p>
            <button
              ref={buttonRef}
              type="button"
              onClick={handleContactToggle}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-primary-600 text-white font-medium text-base shadow-lg hover:bg-primary-700 transition-colors touch-manipulation"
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
                  className="fixed w-56 rounded-xl bg-white/95 backdrop-blur-md border border-primary-200/80 shadow-2xl overflow-hidden"
                  style={{
                    left: popoverPosition.left,
                    top: popoverPosition.top,
                    zIndex: 9999,
                  }}
                >
                  <p className="text-xs text-slate-500 px-4 pt-3 pb-2 text-right border-b border-slate-100">
                    מענה ישיר מרועי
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
