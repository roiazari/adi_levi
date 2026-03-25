"use client";

import { ExternalLink } from "lucide-react";

const PROJECTS = [
  {
    id: 1,
    title: "אתר תדמית לעורך דין",
    link: "https://roiazari.github.io/lawyer/",
    image: "https://assets.roistudio.co.il/pic2.png",
  },
  {
    id: 2,
    title: "אתר תדמית למדביר",
    link: "https://roiazari.github.io/rahamim_pest_control/",
    image: "https://assets.roistudio.co.il/pic1.png",
  },
  {
    id: 3,
    title: "אתר תרגילים בתכנות",
    link: "https://www.fitcode.co.il/",
    image: "https://assets.roistudio.co.il/pic3.png",
  },
] as const;

export function Portfolio() {
  return (
    <section
      id="portfolio"
      dir="rtl"
      className="py-20 bg-slate-50 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 text-center mb-10">
          דוגמאות
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PROJECTS.map((p) => (
            <div
              key={p.id}
              className="rounded-xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 overflow-hidden"
            >
              <div className="aspect-video w-full bg-slate-900 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover object-bottom select-none pointer-events-none transform scale-110 translate-x-2 translate-y-2"
                  loading="lazy"
                />
              </div>

              <div className="p-5 flex flex-col items-center text-center">
                <div className="font-bold text-slate-900 text-lg">
                  {p.title}
                </div>

                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-primary-600 text-white px-5 py-2.5 font-medium shadow-sm hover:bg-primary-700 transition-colors"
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

