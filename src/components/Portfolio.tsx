"use client";

import { ExternalLink } from "lucide-react";

const PLACEHOLDER_IMAGE = "/adi_levi_logo.jpg";

const PROJECTS = [
  {
    id: 1,
    title: "אתר תדמית לעורך דין",
    link: "https://roiazari.github.io/lawyer/",
    image: PLACEHOLDER_IMAGE,
  },
  {
    id: 2,
    title: "אתר תדמית למדביר",
    link: "https://roiazari.github.io/rahamim_pest_control/",
    image: PLACEHOLDER_IMAGE,
  },
  {
    id: 3,
    title: "אתר תרגילים בתכנות",
    link: "https://www.fitcode.co.il/",
    image: PLACEHOLDER_IMAGE,
  },
] as const;

export function Portfolio() {
  return (
    <section
      id="portfolio"
      dir="rtl"
      className="py-20 bg-primary-100 overflow-hidden border-y border-primary-200/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 text-center mb-10">
          דוגמאות
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PROJECTS.map((p) => (
            <div
              key={p.id}
              className="rounded-xl border border-primary-200/80 bg-white shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 overflow-hidden"
            >
              <div className="aspect-video w-full bg-neutral-950 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover object-bottom select-none pointer-events-none transform scale-110 translate-x-2 translate-y-2"
                  loading="lazy"
                />
              </div>

              <div className="p-5 flex flex-col items-center text-center">
                <div className="font-bold text-neutral-950 text-lg">
                  {p.title}
                </div>

                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-neutral-950 text-primary-300 px-5 py-2.5 font-medium shadow-sm border border-primary-700/50 hover:bg-black hover:text-white transition-colors"
                >
                  <span>לצפייה באתר</span>
                  <ExternalLink className="w-4 h-4" aria-hidden />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

