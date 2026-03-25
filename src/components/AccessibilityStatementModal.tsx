"use client";

import { useState, useEffect, useCallback } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as ScrollArea from "@radix-ui/react-scroll-area";
import { X } from "lucide-react";
import { siteConfig } from "@/constants/siteConfig";

const STATEMENT_CONTENT = {
  title: "הצהרת נגישות",
  updated: "17.03.2026",
  sections: [
    {
      heading: "מבוא",
      body: `משרד עו"ד ${siteConfig.siteName} רואה חשיבות עליונה בהנגשת אתר האינטרנט שלנו לאנשים עם מוגבלויות, על מנת לאפשר לכלל האוכלוסייה, לרבות אנשים עם מוגבלויות, לגלוש בו בקלות ובנוחות. האתר הונגש בהתאם להוראות חוק שוויון זכויות לאנשים עם מוגבלות (התשנ\"ח-1998) והתקנות שהותקנו מכוחו.`,
    },
    {
      heading: "רמת הנגישות",
      body: "האתר עומד בדרישות תקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע\"ג-2013. התאמות הנגישות בוצעו עפ\"י המלצות התקן הישראלי (ת\"י 5568) לנגישות תכנים באינטרנט ברמת AA ומסמך WCAG2.0 הבינלאומי.",
    },
    {
      heading: "התאמות שבוצעו באתר",
      items: [
        "ניווט: האתר מאפשר ניווט פשוט וברור באמצעות מקלדת בלבד",
        "תוכן: התכנים באתר כתובים בשפה פשוטה וברורה",
        "תצוגה: האתר מותאם לצפייה בדפדפנים מודרניים ובגדלי מסך שונים (רספונסיבי)",
        "תמונות: לתמונות באתר נוסף טקסט חלופי (alt text) עבור טכנולוגיות מסייעות",
        "תפריט נגישות: באתר מוצב תפריט נגישות המאפשר, בין היתר, שינוי גודל גופן, מעבר למצב ניגודיות גבוהה, גווני אפור ועוד",
      ],
    },
    {
      heading: "דרכי פנייה לבקשות והצעות שיפור בנושא נגישות",
      body: "אנו ממשיכים להשקיע מאמצים בשיפור נגישות האתר כחלק ממחויבותנו לאפשר שימוש בו עבור כלל האוכלוסייה, כולל אנשים עם מוגבלויות. אם נתקלתם בבעיית נגישות או יש לכם הצעה לשיפור, נשמח לקבל את פנייתכם.",
    },
    {
      heading: "פרטי רכז הנגישות",
      contact: { name: siteConfig.contactName, email: siteConfig.email },
    },
  ],
};

export function AccessibilityStatementModal() {
  const [open, setOpen] = useState(false);

  const handleOpen = useCallback(() => setOpen(true), []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.addEventListener("open-accessibility-statement", handleOpen);
    return () => window.removeEventListener("open-accessibility-statement", handleOpen);
  }, [handleOpen]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100]" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-[101] w-[calc(100vw-2rem)] max-w-2xl max-h-[85vh] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-slate-800/95 backdrop-blur-md border border-slate-600/80 shadow-2xl overflow-hidden flex flex-col focus:outline-none"
          aria-describedby={undefined}
        >
          <div className="flex items-center justify-between shrink-0 p-4 sm:p-5 border-b border-slate-600/80">
            <Dialog.Title className="text-lg font-semibold text-white" dir="rtl">
              {STATEMENT_CONTENT.title}
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                aria-label="סגור"
              >
                <X className="w-5 h-5" />
              </button>
            </Dialog.Close>
          </div>

          <ScrollArea.Root className="flex-1 min-h-0">
            <ScrollArea.Viewport className="h-full max-h-[calc(85vh-8rem)] w-full">
              <div id="accessibility-statement-content" className="p-4 sm:p-6 text-slate-200 text-sm leading-relaxed" dir="rtl">
                <p className="text-slate-400 text-xs mb-6">
                  עודכן לאחרונה: {STATEMENT_CONTENT.updated}
                </p>
                {STATEMENT_CONTENT.sections.map((section, i) => (
                  <div key={i} className="mb-6">
                    <h4 className="font-semibold text-white mb-2">{section.heading}</h4>
                    {"body" in section && section.body && (
                      <p className="text-right mb-2">{section.body}</p>
                    )}
                    {"items" in section && section.items && (
                      <ul className="list-disc list-inside text-right space-y-1 pr-2">
                        {section.items.map((item, j) => (
                          <li key={j}>{item}</li>
                        ))}
                      </ul>
                    )}
                    {"contact" in section && section.contact && (
                      <p className="text-right">
                        שם: {section.contact.name}
                        <br />
                        <a href={`mailto:${section.contact.email}`} className="text-primary-400 hover:underline">
                          דוא&quot;ל: {section.contact.email}
                        </a>
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea.Viewport>
            <ScrollArea.Scrollbar className="flex w-2 touch-none select-none rounded-full bg-slate-700/50 p-0.5" orientation="vertical">
              <ScrollArea.Thumb className="relative flex-1 rounded-full bg-slate-500 min-h-[40px]" />
            </ScrollArea.Scrollbar>
          </ScrollArea.Root>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
