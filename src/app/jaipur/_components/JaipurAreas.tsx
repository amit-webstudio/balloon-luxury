"use client";

import Link from "next/link";
import { useState } from "react";

import { jaipurAreas } from "../areas";

type JaipurArea = (typeof jaipurAreas)[number];

const featured: JaipurArea[] = [
  "Vaishali Nagar", "Mansarovar", "Malviya Nagar", "Jagatpura",
  "Ajmer Road", "Tonk Road", "Pratap Nagar", "Jhotwara",
  "C-Scheme", "Raja Park", "Sodala", "Sanganer",
];
const areas = [...new Set([...featured, ...jaipurAreas])];

function areaGuide(area: JaipurArea) {
  if (area === "Sanganer") return "/blog/balloon-decoration-service-areas-jaipur/";
  const slug = area.toLowerCase().replaceAll(" ", "-");
  return `/blog/balloon-decoration-in-${slug}-jaipur/`;
}

export default function JaipurAreas({ tip }: { tip?: string }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="bg-gradient-to-b from-white via-yellow-50 to-white px-4 py-12 sm:px-6 md:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="overflow-hidden rounded-[28px] border border-yellow-100 bg-white/90 shadow-[0_20px_60px_rgba(120,53,15,0.08)] backdrop-blur">
          <div className="px-5 py-6 text-center sm:px-8 md:py-8">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-purple-600 sm:text-sm">
              Jaipur coverage
            </p>

            <h2 className="mt-3 text-2xl font-black text-gray-950 gradient-heading sm:text-4xl md:text-5xl">
              Service Areas In Jaipur
            </h2>

            <p className="mx-auto mt-4 max-w-4xl text-sm leading-relaxed text-gray-600 sm:text-base">
              {tip ?? "Share your locality, venue type and event time to check setup availability in Jaipur."}
            </p>

            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                aria-controls="jaipur-service-areas"
                aria-expanded={expanded}
                onClick={() => setExpanded((current) => !current)}
                className="rounded-full bg-gradient-to-r from-neutral-950 via-purple-950 to-amber-700 px-6 py-3 text-sm font-bold text-white shadow-[0_12px_30px_rgba(88,28,135,0.24)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(88,28,135,0.28)] active:scale-[0.98] sm:px-7"
              >
                {expanded ? "View Less" : "View More"}
              </button>

              <Link className="text-purple-700 underline" href="/blog/balloon-decoration-in-jaipur-near-me/">Finding a nearby decorator</Link>
            </div>
          </div>

          <div
            id="jaipur-service-areas"
            className="grid"
          >
            <div className="min-h-0 overflow-hidden">
              <div className="border-t border-yellow-100 bg-gradient-to-b from-yellow-50/70 to-white p-4 sm:p-6">
                <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
                  {areas.map((area, index) => {
                    const style = `${!expanded && index >= 8 ? "hidden" : ""} rounded-full border px-3.5 py-2 text-xs sm:text-sm`;
                    return featured.includes(area) ? (
                      <Link
                        key={area}
                        href={areaGuide(area)}
                        className={`${style} border-purple-200 bg-purple-50 font-bold text-purple-800 hover:underline`}
                      >
                        {area}
                      </Link>
                    ) : (
                      <span key={area} className={`${style} border-yellow-200 bg-yellow-50 text-gray-800`}>
                        {area}
                      </span>
                    );
                  })}
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
