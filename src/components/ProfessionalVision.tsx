"use client";

import { motion } from "framer-motion";

const VIDEO_SRC = "/adi_levi_vid.mp4";

const values = [
  {
    title: "יחס אישי וזמינות",
    text: "ליווי צמוד מהפגישה הראשונה ועד לחתימת החוזה ורישום הזכויות.",
  },
  {
    title: "שקיפות מלאה",
    text: "הסבר פשוט וברור של התהליך המשפטי המורכב.",
  },
  {
    title: "נחישות והגנה על זכויות הלקוח",
    text: "ניהול משא ומתן חכם השומר על האינטרסים שלכם בכל שלב.",
  },
];

export function ProfessionalVision() {
  return (
    <section
      id="vision"
      className="py-20 md:py-28 bg-black text-neutral-100 border-y border-primary-900/25"
      dir="rtl"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="rounded-2xl border border-primary-900/40 bg-neutral-950/95 overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
        >
          <div className="p-6 sm:p-8">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
              {/* Text column (right in RTL) */}
              <div className="text-right order-1 lg:order-2 space-y-6">
                <motion.h2
                  className="text-2xl sm:text-3xl font-bold text-white leading-snug"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                >
                  הערכים שמובילים אותנו:
                </motion.h2>

                <ul className="space-y-4 text-base sm:text-lg text-neutral-300 leading-relaxed">
                  {values.map((item) => (
                    <li key={item.title} className="text-right">
                      <span className="font-semibold text-primary-200">{item.title}: </span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>

                <motion.blockquote
                  className="border-r-4 border-primary-500 pr-4 py-1 text-neutral-300 italic leading-relaxed text-base sm:text-lg"
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.1 }}
                >
                  &quot;החזון שלי הוא להפוך את עולם המקרקעין לנגיש ובטוח עבור כל לקוח, תוך מתן מעטפת משפטית מקצועית המותאמת אישית לצרכים שלכם.&quot;
                </motion.blockquote>
              </div>

              {/* Video column (left) */}
              <div className="order-2 lg:order-1">
                <div className="mx-auto w-full max-w-2xl">
                  <div className="relative w-full min-h-[min(22rem,55vh)] sm:min-h-[min(26rem,58vh)] md:min-h-[min(30rem,60vh)] lg:min-h-[min(32rem,62vh)] overflow-hidden rounded-2xl border border-primary-900/50 bg-neutral-900 shadow-sm">
                    <video
                      preload="metadata"
                      controls
                      muted
                      loop
                      playsInline
                      autoPlay
                      className="absolute inset-0 h-full w-full object-cover"
                    >
                      <source src={VIDEO_SRC} type="video/mp4" />
                      הדפדפן שלך לא תומך בהפעלת וידאו.
                    </video>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
