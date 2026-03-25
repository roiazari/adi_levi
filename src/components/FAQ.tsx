"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqData = [
  {
    question: "אילו בדיקות חובה לבצע לפני חתימה על חוזה לקניית דירה?",
    answer:
      "חובה לבדוק את “נסח הטאבו” (לוודא בעלות והעדר עיקולים), בדיקה תכנונית בעירייה (לוודא שאין חריגות בנייה) ובדיקת תיק הבית המשותף. מומלץ לוודא גם את המצב הפיזי של הנכס באמצעות חוות דעת הנדסית.",
  },
  {
    question: 'מה זה "הערת אזהרה" ולמה היא כל כך חשובה?',
    answer:
      'זוהי הערה שנרשמת בטאבו מיד לאחר חתימת החוזה. מטרתה היא למנוע מהמוכר לבצע עסקה נוגדת (למכור את הדירה למישהו אחר) ולהבטיח את זכויות הקונה עד לרישום המלא.',
  },
  {
    question: "מי משלם מס רכישה ובאילו מקרים יש פטור?",
    answer:
      "מס רכישה משולם על ידי הקונה. גובה המס נקבע לפי מדרגות המתעדכנות מדי שנה. קונה של “דירה יחידה” זכאי לפטור מלא עד לתקרה מסוימת, בעוד שמשקיעים (בעלי דירה נוספת) משלמים מס החל מהשקל הראשון.",
  },
  {
    question: "מהו מס שבח ומי חייב בתשלומו?",
    answer:
      "מס שבח חל על המוכר והוא משולם על הרווח (ה“שבח”) שנוצר בין מחיר הקנייה למחיר המכירה. ישנם פטורים שונים, כמו פטור על מכירת דירה מזכה אחת ל-18 חודשים (בכפוף לתנאים), וחשוב לבצע תכנון מס מקדים.",
  },
  {
    question: 'מה ההבדל בין קניית דירה "על הנייר" מקבלן לדירה יד שנייה?',
    answer:
      "בקנייה מקבלן החוזה הוא אחיד ומוכתב לרוב על ידי היזם, ויש לשים דגש על ערבויות חוק המכר והצמדה למדד תשומות הבנייה. ביד שנייה, הנכס קיים והבדיקות מתמקדות יותר במצב המשפטי והפיזי הנוכחי שלו.",
  },
  {
    question: "האם עורך דין אחד יכול לייצג את שני הצדדים בעסקה?",
    answer:
      "בחוק מותר, אך לא מומלץ. לכל צד יש אינטרסים מנוגדים (המוכר רוצה את הכסף מהר, הקונה רוצה ביטחון ברישום). ייצוג נפרד מבטיח שכל עורך דין יילחם עבור האינטרס הבלעדי של הלקוח שלו.",
  },
  {
    question: 'מה זה "היטל השבחה" ומתי הוא חל?',
    answer:
      "זהו תשלום לרשות המקומית בעקבות אישור תוכנית שהעלתה את ערך המקרקעין. התשלום מתבצע בדרך כלל בעת מימוש הזכויות (מכירה או קבלת היתר בנייה). כדאי לסכם מראש בחוזה מי מהצדדים נושא בעלות זו.",
  },
  {
    question:
      "מהן הסכנות ברכישת דירה שאינה רשומה בטאבו (למשל רשומה במינהל או בחברה משכנת)?",
    answer:
      "הרישום בטאבו הוא הרישום הסופי והחזק ביותר. נכסים שאינם רשומים שם דורשים בדיקות נוספות (“אישור זכויות”) ולעיתים הבנקים מקשים על מתן משכנתא עבורם.",
  },
  {
    question: "מה חשוב לבדוק בחוזה שכירות ארוך טווח?",
    answer:
      "יש לוודא קיומה של “אופציית הארכה”, מנגנון עליית מחיר ידוע מראש, הגדרת אחריות לתיקונים (בלאי סביר מול נזק באשמה) ואפשרויות יציאה מוקדמת לשני הצדדים.",
  },
  {
    question:
      "למה צריך עורך דין לליווי פרויקט תמ\"א 38/פינוי בינוי?",
    answer:
      "מדובר בעסקאות מורכבות שבהן הדיירים עומדים מול יזם חזק. עורך הדין מבטיח שהדיירים יקבלו ערבויות בנקאיות מתאימות, לוחות זמנים מחייבים, ותמורה הוגנת שתואמת את שווי השוק.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 md:py-28 bg-black border-y border-primary-900/25">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold text-white text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          שאלות נפוצות
        </motion.h2>
        <div className="space-y-3">
          {faqData.map((faq, i) => (
            <motion.div
              key={i}
              className="border border-primary-900/40 rounded-xl overflow-hidden bg-neutral-950/90 backdrop-blur-sm"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i * 0.04, 0.4), duration: 0.35 }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-right hover:bg-neutral-900/80 transition-colors"
                aria-expanded={openIndex === i}
              >
                <span className="font-semibold text-neutral-100 text-right flex-1">{faq.question}</span>
                <motion.span
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 text-primary-400"
                >
                  <ChevronDown className="w-5 h-5" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-neutral-300 leading-relaxed border-t border-primary-900/40 text-right whitespace-pre-line">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
