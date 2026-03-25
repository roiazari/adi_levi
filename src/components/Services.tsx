"use client";

import { motion } from "framer-motion";
import {
  Handshake,
  Building2,
  Landmark,
  FileSignature,
  Gift,
  Calculator,
  ClipboardList,
  ScrollText,
} from "lucide-react";

const services = [
  {
    title: "ליווי עסקאות מכר יד שנייה",
    description:
      "ייצוג קונים ומוכרים, ביצוע בדיקות מקדמיות (טאבו, עירייה, הנדסה), ניהול משא ומתן על החוזה ורישום הזכויות.",
    icon: Handshake,
  },
  {
    title: "רכישת דירה מקבלן",
    description:
      "בדיקת חוזה המכר המורכב של הקבלן, הבטחת ערבויות חוק המכר, ושמירה על האינטרסים של הקונה אל מול הגוף הקבלני.",
    icon: Building2,
  },
  {
    title: 'התחדשות עירונית (תמ"א 38 ופינוי בינוי)',
    description:
      "ייצוג בעלי דירות או יזמים, ליווי מהשלב התכנוני ועד לקבלת המפתח, תוך הקפדה על קבלת בטוחות מקסימליות.",
    icon: Landmark,
  },
  {
    title: "הסכמי שכירות (למגורים ומסחרי)",
    description:
      "עריכת חוזים המגנים על בעלי נכסים או שוכרים, הסדרת ערבויות וסעיפי פינוי/אופציה.",
    icon: FileSignature,
  },
  {
    title: "העברת זכויות ללא תמורה (מתנה)",
    description:
      "ליווי משפטי בהעברת נכסים בתוך המשפחה, טיפול בהיבטי המיסוי ודיווח לרשויות המס.",
    icon: Gift,
  },
  {
    title: "מיסוי מקרקעין",
    description:
      "תכנון מס שבח, מס רכישה והיטלי השבחה – המטרה היא למזער עלויות עבור הלקוח באופן חוקי.",
    icon: Calculator,
  },
  {
    title: "רישום והסדרת מקרקעין",
    description:
      "רישום בתים משותפים, תיקון צווי רישום, העברת זכויות במינהל מקרקעי ישראל וחברות משכנות.",
    icon: ClipboardList,
  },
  {
    title: "ייפוי כוח מתמשך",
    description:
      "ליווי מקצועי בהכנת ייפוי כוח מתמשך, התאמה אישית לצורכי המשפחה והעתיד, והפקדה מסודרת בהתאם לדרישות הדין.",
    icon: ScrollText,
  },
];

export function Services() {
  return (
    <motion.section
      id="services"
      className="py-20 md:py-28 bg-black text-neutral-100 border-y border-primary-900/25"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold text-white text-center mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          השירותים שלי
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {services.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className="p-6 rounded-2xl bg-neutral-950/90 border border-primary-900/40 shadow-sm text-right"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.05 * Math.min(i, 7) }}
              >
                <div className="flex justify-start mb-4 text-primary-400">
                  <Icon className="w-8 h-8 shrink-0" strokeWidth={1.75} aria-hidden />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 text-right leading-snug">
                  {item.title}
                </h3>
                <p className="text-neutral-400 leading-relaxed text-right">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
