"use client";

import { useState, useEffect, useCallback } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as ScrollArea from "@radix-ui/react-scroll-area";
import { X } from "lucide-react";
import { siteConfig } from "@/constants/siteConfig";

const POLICY_CONTENT = {
  title: "מדיניות פרטיות",
  updated: "24.03.2026",
  sections: [
    {
      heading: "מבוא",
      body: "מדיניות זו מסבירה כיצד אנו מטפלים במידע בעת השימוש באתר. אנו מכבדים את פרטיות המשתמשים ופועלים בהתאם לעקרונות שקיפות.",
    },
    {
      heading: "איסוף נתונים ואנליטיקה",
      body: "האתר עשוי להשתמש ב-Google Analytics 4 (GA4) לאיסוף נתונים סטטיסטיים ואנונימיים ככל האפשר, לצורך הבנת תנועה ושימוש באתר. נתונים אלו עשויים לכלול מידע טכני כגון סוג דפדפן, מכשיר, דפים שנצפו ומשך ביקור — ולא נועדו למכור או לשתף מידע אישי מזהה.",
    },
    {
      heading: "עוגיות ושירותי תשתית",
      body: "האתר עשוי להשתמש בעוגיות (Cookies) לצורך תפקוד, ביצועים וניתוח שימוש. תכנים עשויים להוגש באמצעות שירותי צד ג׳ כגון Cloudflare לצורך אבטחה והגשה מהירה. שימוש זה אינו מהווה מכירת נתונים אישיים לצדדים שלישיים לצורכי פרסום.",
    },
    {
      heading: "אין מכירת נתונים אישיים",
      body: "איננו מוכרים, משכירים או מסחרים במידע אישי מזהה של משתמשי האתר לצדדים שלישיים.",
    },
    {
      heading: "יצירת קשר",
      body: "לשאלות בנוגע למדיניות פרטיות זו:",
      showContact: true,
    },
  ],
};

export function PrivacyPolicyModal() {
  const [open, setOpen] = useState(false);

  const handleOpen = useCallback(() => setOpen(true), []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.addEventListener("open-privacy-policy", handleOpen);
    return () => window.removeEventListener("open-privacy-policy", handleOpen);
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
              {POLICY_CONTENT.title}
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
              <div id="privacy-policy-content" className="p-4 sm:p-6 text-slate-200 text-sm leading-relaxed" dir="rtl">
                <p className="text-slate-400 text-xs mb-6">
                  עודכן לאחרונה: {POLICY_CONTENT.updated}
                </p>
                {POLICY_CONTENT.sections.map((section, i) => (
                  <div key={i} className="mb-6">
                    <h4 className="font-semibold text-white mb-2">{section.heading}</h4>
                    {"body" in section && section.body && (
                      <p className="text-right mb-2">{section.body}</p>
                    )}
                    {"showContact" in section && section.showContact && (
                      <div className="text-right space-y-2 mt-2">
                        <p>
                          <a href={`mailto:${siteConfig.email}`} className="text-primary-400 hover:underline">
                            דוא&quot;ל: {siteConfig.email}
                          </a>
                        </p>
                        <p>
                          <a href={`tel:${siteConfig.phoneE164}`} className="text-primary-400 hover:underline">
                            טלפון: {siteConfig.phoneDisplay}
                          </a>
                        </p>
                      </div>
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
