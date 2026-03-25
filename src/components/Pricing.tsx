"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Check, Phone } from "lucide-react";

type OpenContactPopoverDetail = {
  anchorRect?: { left: number; right: number; top: number; bottom: number };
};

const features = [
  "עיצוב מודרני מותאם אישית לעסק",
  "לוגו לעסק במידה ואין לכם",
  "כתיבת תוכן שיווקי",
  "קוד QR לסריקה מהנייד",
  "דשבורד נתונים (Google Analytics) - תובנות תנועה בזמן אמת",
  "ליווי אישי לכל אורך התהליך - קשר ישיר מול המהנדס",
  "SEO מלא - קוד מותאם לגוגל ולביצועים מהירים",
  "התאמה מלאה למחשב ולנייד",
  "תפריט נגישות והצהרת נגישות על פי החוק",
  "הטמעת מפה (גוגל מפות) ודרכי יצירת קשר",
];

export function Pricing() {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleContactToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = buttonRef.current?.getBoundingClientRect();
    const detail: OpenContactPopoverDetail | undefined = rect
      ? {
          anchorRect: {
            left: rect.left,
            right: rect.right,
            top: rect.top,
            bottom: rect.bottom,
          },
        }
      : undefined;

    window.dispatchEvent(new CustomEvent<OpenContactPopoverDetail>("open-contact-popover", { detail }));
  };

  return (
    <section id="pricing" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-right">
        <motion.h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-10 text-center">
          אתר תדמית מלא במחיר מבצע!
        </motion.h2>

        <div className="relative bg-white border border-primary-200 rounded-2xl pt-16 px-8 pb-8 shadow-lg" dir="rtl">
          {/* Limited time offer banner */}
          <div className="absolute top-0 left-0 right-0 z-10 bg-emerald-600 text-white font-bold text-center px-4 py-3 rounded-t-2xl">
            מבצע לזמן מוגבל: שנה ראשונה ללא דמי ניהול!
          </div>
          {/* ... שאר התוכן של הכרטיס (מבצע, מחיר, פיצ'רים) ... */}
          
          <h3 className="text-xl font-bold mb-6 text-center">אתר תדמית מלא לעסק</h3>

          <div className="mb-8">
            {/* Main price */}
            <div className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-2">
                <span className="text-slate-400 line-through text-base sm:text-[15px]" dir="ltr">
                  3,990 ₪
                </span>
              </div>

              <div className="text-primary-600 font-bold text-4xl sm:text-5xl leading-none" dir="ltr">
                3,490 ₪
              </div>
              <div className="text-slate-500 text-sm">תשלום חד פעמי</div>
            </div>

            {/* Monthly breakdown */}
            <div className="mt-4 flex flex-col items-center gap-1">
              <div className="text-slate-400 line-through text-base" dir="rtl">
                + 249 ₪ תשלום חודשי קבוע
              </div>
              <div className="text-emerald-700 font-bold text-base sm:text-[16px]">
                0 ₪ לשנה הראשונה!
              </div>
              <div className="text-slate-500 text-sm">(אחסון + דומיין)</div>
            </div>
          </div>

          <ul className="space-y-3 mb-8">
            {features.map((f, i) => (
              <li key={i} className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary-600" />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <div className="flex justify-center">
            <button
              ref={buttonRef}
              type="button"
              onClick={handleContactToggle}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary-600 text-white font-medium shadow-lg hover:bg-primary-700 transition-all cursor-pointer touch-manipulation select-none"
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
              <span>בואו נתחיל!</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}