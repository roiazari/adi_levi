"use client";

import { motion } from "framer-motion";
import { getMediaUrl } from "@/lib/media";

export function ProfessionalVision() {
  const webmUrl = getMediaUrl("rs_model.webm");
  const mp4Url = getMediaUrl("rs_model.mp4");

  return (
    <section
      id="vision"
      className="py-20 md:py-28 bg-slate-50 text-slate-900 border-y border-slate-200/80"
      dir="rtl"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-[0_18px_60px_rgba(2,6,23,0.08)]"
        >
          <div className="p-6 sm:p-8">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              {/* Text column (right in RTL) */}
              <div className="text-right order-1 lg:order-2">
            <motion.h2
              className="text-2xl sm:text-3xl font-bold text-slate-900 leading-snug"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              הופכים קליקים ללקוחות. בניית אתרי פרימיום לעסקים שרוצים... פשוט לגדול ✨
            </motion.h2>
              </div>

              {/* Video column (left) */}
              <div className="order-2 lg:order-1">
                <div className="mx-auto w-full max-w-2xl">
                  <div className="aspect-video overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
                    <video
                      preload="metadata"
                      controls
                      muted
                      loop
                      playsInline
                      autoPlay
                      className="h-full w-full object-cover"
                    >
                      <source src={webmUrl} type="video/webm" />
                      <source src={mp4Url} type="video/mp4" />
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

