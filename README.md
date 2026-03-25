# Roi Studio — אתר תיק עבודות

אתר חד-עמוד מקצועי ל-**Roi Studio**, סטודיו לפיתוח אתרים לעסקים קטנים ופרילנסרים.

## טכנולוגיות

- **Next.js 14** (App Router, Static Export)
- **Tailwind CSS** (עיצוב, RTL)
- **Framer Motion** (אנימציות)
- **Heebo** (גופן עברי)

## הרצה מקומית

```bash
npm install
npm run dev
```

פתח [http://localhost:3000](http://localhost:3000).

## בנייה לפריסה (Static Export)

```bash
npm run build
```

התוצאה תהיה בתיקייה `out/` — ניתן להעלות לשרת סטטי (Vercel, Netlify, GitHub Pages וכו').

## התאמות לפני פרסום

1. **Formspree** — ב-`src/components/Contact.tsx` החלף את `FORMSPREE_PLACEHOLDER` ב-URL של הטופס שלך מ-[formspree.io](https://formspree.io) (קישור למייל roiazari148@gmail.com).
2. **WhatsApp** — ב-`src/components/WhatsAppButton.tsx` ובכפתור ב-Hero החלף את `972501234567` במספר הטלפון האמיתי (ללא +).
3. **תמונות תיק עבודות** — הוסף תמונות ב-`public/portfolio/` (fitcode.jpg, law-firm.jpg, exterminator.jpg) ועדכן את קומפוננטת `Portfolio` לשימוש ב-`next/image` אם תרצה.

## מבנה האתר

- **Hero** — כותרת, רקע (placeholder), CTA לוואטסאפ
- **אודות** — רקע רועי, משחק מילים ROI
- **תיק עבודות** — FitCode, משרד עורכי דין, מדביר
- **שירותים** — פיתוח אתרים, SEO, Analytics ו-Search Console
- **מחירים** — חבילת פתיחה 3,490 ₪
- **שאלות נפוצות** — אקורדיון
- **צור קשר** — טופס Formspree
- **Footer** — רשתות, אימייל, טלפון, הצהרת נגישות

## נגישות

- תמיכה ב-RTL מלאה
- תפריט נגישות (כיוון עברית) ב-navbar
- פוקוס ו-outline ללוח מקשים
- סמנטיקה ו-aria היכן שנדרש
"# roi-studio-portfolio" 
"# adi_levi" 
