"use client";

import { Phone, Mail, Facebook, Instagram, Linkedin } from "lucide-react";
import { siteConfig } from "@/constants/siteConfig";

function openAccessibilityStatement() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("open-accessibility-statement"));
  }
}

function openPrivacyPolicy() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("open-privacy-policy"));
  }
}

const PHONE = siteConfig.phoneE164;
const WA_URL = siteConfig.whatsappUrl;
const EMAIL = siteConfig.email;

function WhatsAppIcon({ className, ...props }: React.SVGAttributes<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const iconLinks = [
  { href: `tel:${PHONE}`, label: "טלפון", icon: Phone, hoverClass: "hover:text-primary-300" },
  { href: WA_URL, label: "WhatsApp", icon: WhatsAppIcon, hoverClass: "hover:text-[#25D366]", external: true },
  { href: `mailto:${EMAIL}`, label: "אימייל", icon: Mail, hoverClass: "hover:text-primary-300", external: true },
  { href: "https://instagram.com", label: "Instagram", icon: Instagram, hoverClass: "hover:text-[#E4405F]", external: true },
  { href: "https://facebook.com", label: "Facebook", icon: Facebook, hoverClass: "hover:text-[#1877F2]", external: true },
  { href: "https://linkedin.com", label: "LinkedIn", icon: Linkedin, hoverClass: "hover:text-[#0A66C2]", external: true },
];

export function Footer() {
  return (
    <footer className="bg-black text-neutral-300 border-t border-primary-900/35">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 flex flex-col items-center gap-8 text-center">
        <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto max-w-[280px] sm:max-w-none">
          {iconLinks.map(({ href, label, icon: Icon, hoverClass, external }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className={`flex items-center justify-center min-w-[44px] min-h-[44px] w-12 h-12 sm:w-auto sm:h-auto sm:p-2 rounded-full text-neutral-500 transition-colors duration-300 hover:bg-primary-950/60 active:bg-primary-950/80 ${hoverClass}`}
              aria-label={label}
            >
              <Icon className="w-6 h-6 sm:w-5 sm:h-5" strokeWidth={1.5} aria-hidden />
            </a>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm" dir="rtl">
          <button
            type="button"
            onClick={openPrivacyPolicy}
            className="text-neutral-500 hover:text-primary-200 hover:underline underline-offset-2 transition-colors"
          >
            מדיניות פרטיות
          </button>
          <span className="text-neutral-600 select-none" aria-hidden>
            |
          </span>
          <button
            type="button"
            onClick={openAccessibilityStatement}
            className="text-neutral-500 hover:text-primary-200 hover:underline underline-offset-2 transition-colors"
          >
            הצהרת נגישות
          </button>
        </div>

        <p className="text-xs text-neutral-600">
          © 2026 {siteConfig.siteName} | כל הזכויות שמורות
        </p>
      </div>
    </footer>
  );
}
