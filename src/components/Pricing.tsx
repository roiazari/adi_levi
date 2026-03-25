"use client";

import { motion } from "framer-motion";

type PricingCard = {
  title: string;
  bullets: string[];
  price: string;
};

const cards: PricingCard[] = [
  {
    title: "בדיקת נסח וייעוץ מקדמי",
    bullets: ["הפקת נסח", "בדיקת שיעבודים", "שיחת ייעוץ"],
    price: "₪450 + מע\"מ",
  },
  {
    title: "עריכת הסכם שכירות",
    bullets: ["הגנה משפטית למשכיר/שוכר", "ניסוח סעיפי בטוחות", "ניהול מו\"מ"],
    price: "₪1,500 + מע\"מ",
  },
  {
    title: "העברת דירה במתנה",
    bullets: ["דיווח למיסוי מקרקעין", "תצהירים משפטיים", "רישום בטאבו"],
    price: "₪3,500 + מע\"מ",
  },
  {
    title: "ייצוג בעסקת מכר/קנייה",
    bullets: ["ליווי מלא", "בדיקות עומק תכנוניות", "תכנון מס", "רישום בעלות"],
    price: "0.5% משווי העסקה",
  },
];

export function Pricing() {
  return (
    <section
      id="pricing"
      className="py-20 md:py-28 bg-primary-100 border-y border-primary-200/70 text-neutral-950"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-right">
        <motion.h2
          className="text-3xl sm:text-4xl font-extrabold text-neutral-950 mb-10 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          מחירון שירותים
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              className="p-6 rounded-2xl bg-white/95 border border-primary-200/80 shadow-sm text-right flex flex-col min-h-[260px]"
              initial={{ opacity: 0, y: 18, scale: 0.99 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: 0.05 * i }}
              whileHover={{ y: -3 }}
            >
              <h3 className="text-xl font-bold text-neutral-900 leading-snug">{c.title}</h3>

              <ul className="mt-5 space-y-2 text-neutral-700 text-sm leading-relaxed">
                {c.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary-600 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <div className="text-primary-800 font-extrabold text-lg">{c.price}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-xs text-neutral-600 text-center">
          *המחירים עשויים להשתנות בהתאם למורכבות העסקה.
        </p>
      </div>
    </section>
  );
}