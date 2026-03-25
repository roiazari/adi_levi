"use client";

import { motion } from "framer-motion";
import { CodeXml, MonitorSmartphone, ImagePlus, ShieldCheck, LineChart, UserCheck } from "lucide-react";

const values = [
  {
    title: "אדריכלות קוד",
    description:
      "בנייה בקוד ללא 'משקל עודף' של תבניות כבדות. אתר מהיר, נקי ומאובטח בסטנדרט הנדסי גבוה.",
    icon: <CodeXml className="w-8 h-8" />,
  },
  {
    title: "עיצוב מודרני ורספונסיבי",
    description:
      "התאמה מושלמת לכל סוגי המכשירים - סמארטפונים, טאבלטים ומחשבים, כדי שהעסק שלכם ייראה מעולה מכל מקום.",
    icon: <MonitorSmartphone className="w-8 h-8" />,
  },
  {
    title: "כל המדיה במקום אחד",
    description:
      "ניהול והטמעה של כל הנכסים הוויזואליים: לוגו, תוכן שיווקי, מפות גוגל וסרטוני וידאו מקצועיים.",
    icon: <ImagePlus className="w-8 h-8" />,
  },
  {
    title: "עמידה ברגולציה",
    description:
      "הטמעה מלאה של תפריט נגישות והצהרת נגישות על פי החוק בישראל, כדי שהאתר יהיה פתוח ובטוח לכולם.",
    icon: <ShieldCheck className="w-8 h-8" />,
  },
  {
    title: "שליטה מלאה בנתונים",
    description:
      "חיבור ל-Google Analytics ו-Search Console. תקבלו דשבורד ברור שמראה בדיוק מי נכנס לאתר ומאיפה, בלי ניחושים.",
    icon: <LineChart className="w-8 h-8" />,
  },
  {
    title: "ליווי אישי מקצועי",
    description:
      "קשר ישיר מולי . בלי מוקדי מכירות ובלי 'טלפון שבור' - אני כאן לכל שאלה.",
    icon: <UserCheck className="w-8 h-8" />,
  },
];

export function Services() {
  return (
    <motion.section
      id="value"
      className="py-20 md:py-28 bg-white"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold text-slate-800 text-center mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          מה אתם מקבלים ממני?
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-sm text-right"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.05 * i }}
            >
              <div className="flex justify-start mb-4 text-primary-600">{value.icon}</div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2 text-right">{value.title}</h3>
              <p className="text-slate-600 leading-relaxed text-right">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
