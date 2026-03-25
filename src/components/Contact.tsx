"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mbdzzzga";

const MAPS_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3382.5827015963673!2d34.77007345990667!3d32.02641567409459!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1502b350bdabddad%3A0xe41a1106338ad70b!2z15TXqNeRINeZ16bXl9enINeU15zXldeZLCDXl9eV15zXldef!5e0!3m2!1siw!2sil!4v1774473545636!5m2!1siw!2sil";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setError(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError(false);

    try {
      const body = new FormData();
      body.append("name", name);
      body.append("email", email);
      body.append("phone", phone);
      body.append("message", message);

      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setSuccess(true);
        resetForm();
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-black border-y border-primary-900/25 text-neutral-100"
      dir="rtl"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold text-white text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          צור קשר
        </motion.h2>
        <motion.p
          className="text-neutral-400 text-center mb-10 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
        >
          רוצה להתחיל? השאר פרטים ואחזור אליך.
        </motion.p>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12 lg:items-start">
          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                className="text-right py-10 px-6 sm:px-8 rounded-2xl bg-primary-900/25 border border-primary-700/40 lg:col-span-2"
              >
                <p className="text-primary-200 font-medium text-lg">
                  ההודעה נשלחה בהצלחה! אחזור אליך בהקדם.
                </p>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="mt-4 text-sm text-primary-400 hover:text-white underline underline-offset-2"
                >
                  שלח הודעה נוספת
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="space-y-4 bg-neutral-950 p-6 sm:p-8 rounded-2xl shadow-sm border border-primary-900/40 text-right max-w-2xl mx-auto w-full lg:mx-0"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
              <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-neutral-300 mb-1">
                  שם
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-700 bg-neutral-900 text-white placeholder:text-neutral-500 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition"
                  placeholder="השם שלך"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-neutral-300 mb-1">
                  אימייל
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-700 bg-neutral-900 text-white placeholder:text-neutral-500 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-sm font-medium text-neutral-300 mb-1">
                  טלפון <span className="text-neutral-500 font-normal">(אופציונלי)</span>
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-700 bg-neutral-900 text-white placeholder:text-neutral-500 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition"
                  placeholder="050-0000000"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-neutral-300 mb-1">
                  הודעה
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-700 bg-neutral-900 text-white placeholder:text-neutral-500 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition resize-none"
                  placeholder="ספר בקצרה על הפרויקט או השאלה"
                />
              </div>

              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-sm text-amber-700 bg-amber-50 border border-amber-200/80 rounded-xl px-4 py-3"
                  >
                    אופס! קרתה תקלה, נסה שוב או פנה בוואטסאפ.
                  </motion.p>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={sending}
                className="w-full py-4 rounded-xl bg-primary-500 text-neutral-950 font-semibold hover:bg-primary-400 disabled:opacity-70 disabled:cursor-not-allowed transition-colors"
              >
                {sending ? "שולח..." : "שליחה"}
              </button>
            </motion.form>
            )}
          </AnimatePresence>

          {!success && (
            <motion.div
              className="w-full max-w-2xl mx-auto lg:max-w-none"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.08 }}
            >
              <p className="text-neutral-300 text-center lg:text-right mb-4 text-base sm:text-lg leading-relaxed">
                מוזמנים להגיע למשרדנו ברחוב יצחק הלוי חולון
              </p>
              <div className="relative w-full overflow-hidden rounded-2xl border border-primary-900/40 bg-neutral-950 shadow-sm aspect-[4/3] sm:aspect-[16/10] min-h-[240px] sm:min-h-[280px]">
                <iframe
                  src={MAPS_EMBED_SRC}
                  className="absolute inset-0 h-full w-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="מיקום המשרד — רחוב יצחק הלוי, חולון"
                />
              </div>

              <div className="mt-6 pt-6 border-t border-primary-900/40 text-center lg:text-right">
                <h3 className="text-lg font-semibold text-white mb-3">שעות פתיחה</h3>
                <ul className="space-y-2 text-neutral-300 text-sm sm:text-base leading-relaxed">
                  <li>ימים א&apos; - ה&apos; בין השעות 10:00-21:00</li>
                  <li>ימי ו&apos; - בין השעות 9:00-12:00</li>
                  <li>ימי שבת סגור</li>
                </ul>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
