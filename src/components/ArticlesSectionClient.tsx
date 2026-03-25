"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";

export type Article = {
  id: number | string;
  slug?: string;
  title: string;
  description: string;
  content: string;
};

function Modal({
  open,
  article,
  onClose,
}: {
  open: boolean;
  article: Article | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && article ? (
        <motion.div
          className="fixed inset-0 z-[120] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <button
            type="button"
            aria-label="סגור"
            className="absolute inset-0 bg-black/60"
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            dir="rtl"
            initial={{ scale: 0.98, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="relative w-full max-w-3xl rounded-2xl bg-neutral-950 text-neutral-100 shadow-2xl border border-primary-900/40 overflow-hidden"
          >
            <div className="flex items-center justify-between gap-3 p-4 sm:p-5 border-b border-primary-900/35">
              <h3 className="text-lg sm:text-xl font-bold text-neutral-100">
                {article.title}
              </h3>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg text-neutral-300 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="סגור"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[72vh] overflow-y-auto p-4 sm:p-6 whitespace-pre-line leading-relaxed text-neutral-200">
              {article.content}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function ArticlesSectionClient({ articles }: { articles: Article[] }) {
  const [selected, setSelected] = useState<Article | null>(null);
  const open = useMemo(() => selected !== null, [selected]);

  return (
    <>
      <motion.section
        id="articles"
        className="py-20 md:py-28 bg-primary-100 border-y border-primary-200/70"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold text-neutral-950 text-center mb-12"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            מאמרים ומדריכים
          </motion.h2>

          {articles.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((a, idx) => (
                <motion.div
                  key={a.id}
                  className="p-6 rounded-2xl bg-white/95 border border-primary-200/80 shadow-sm text-right flex flex-col min-h-[220px] cursor-pointer"
                  role="button"
                  tabIndex={0}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.02 * idx }}
                  whileHover={{ y: -3 }}
                  onClick={() => setSelected(a)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setSelected(a);
                  }}
                >
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-neutral-900 mb-3 leading-snug">
                      {a.title}
                    </h3>
                    <p className="text-neutral-600 leading-relaxed">
                      {a.description}
                    </p>
                  </div>

                  <div className="pt-6">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setSelected(a);
                      }}
                      className="w-full inline-flex items-center justify-between gap-2 rounded-xl border border-primary-300/70 bg-primary-50/80 hover:bg-primary-100 hover:border-primary-500/50 text-neutral-900 px-4 py-3 transition-colors"
                      aria-label={`קרא עוד: ${a.title}`}
                    >
                      <span className="font-medium">קרא עוד</span>
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-neutral-600 text-center py-12">
              לא נמצאו מאמרים להצגה.
            </div>
          )}
        </div>
      </motion.section>

      <Modal open={open} article={selected} onClose={() => setSelected(null)} />
    </>
  );
}

