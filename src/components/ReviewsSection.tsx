"use client";

const GOOGLE_PROFILE_URL = "https://share.google/KpoQ5BMmrJfXwNf25";

function GoogleGIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      aria-hidden
      focusable="false"
    >
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.07 1.53 7.46 2.8l5.12-5.12C33.4 4.22 29.13 2 24 2 14.73 2 6.87 7.28 3.12 14.98l6.01 4.67C10.99 13.1 16.99 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.2 24.5c0-1.57-.14-3.08-.4-4.5H24v8.52h12.52c-.54 2.9-2.17 5.36-4.62 7.02l7.07 5.49c4.13-3.81 6.23-9.42 6.23-16.53z"
      />
      <path
        fill="#FBBC05"
        d="M9.13 28.35A14.58 14.58 0 0 1 8.4 24c0-1.5.26-2.95.73-4.35l-6.01-4.67A22 22 0 0 0 2 24c0 3.56.85 6.93 2.36 9.98l6.77-5.63z"
      />
      <path
        fill="#34A853"
        d="M24 46c5.13 0 9.4-1.7 12.53-4.62l-7.07-5.49c-1.96 1.32-4.48 2.1-5.46 2.1-7.01 0-13.01-3.6-14.87-10.15l-6.77 5.63C6.87 40.72 14.73 46 24 46z"
      />
      <path fill="none" d="M0 0h48v48H0z" />
    </svg>
  );
}

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="py-20 md:py-28 bg-slate-950 text-slate-100 border-y border-slate-800/80"
      dir="rtl"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <p className="text-xs tracking-[0.25em] text-sky-300/80 uppercase">
            Google Reviews
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
            לקוחות מספרים
          </h2>
          <p className="mt-3 text-slate-300 max-w-2xl">
            בזמן ש-Google Reviews עדיין מתעדכנים בפרופיל העסק החדש, אפשר לצפות בפרופיל העסק ישירות בגוגל.
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/40 backdrop-blur-md p-8 sm:p-10 text-center shadow-[0_18px_60px_rgba(0,0,0,0.4)]">
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 border border-white/10 transition-colors hover:bg-white/10 hover:border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/60"
              aria-label="פתחו את פרופיל העסק ב-Google"
            >
              <GoogleGIcon className="h-10 w-10" />
            </a>
            <p className="text-slate-200 text-base sm:text-lg">
              לצפייה בפרופיל העסק בגוגל :
            </p>
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center justify-center rounded-xl border border-sky-400/25 bg-slate-950/40 px-5 py-3 text-sm sm:text-base font-semibold text-sky-200 hover:text-white hover:border-sky-300/40 hover:bg-slate-900/60 transition-colors"
            >
              פתחו את הפרופיל ב-Google
            </a>
            <p className="mt-4 text-xs text-slate-400">
              (בקרוב נציג כאן את 5 הביקורות האחרונות ישירות מה-API)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

