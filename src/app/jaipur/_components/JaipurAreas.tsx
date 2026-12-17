"use client";

import Link from "next/link";
import { useState } from "react";

import { jaipurAreas } from "../areas";

export default function JaipurAreas() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="bg-gradient-to-b from-white via-yellow-50 to-white px-4 py-12 sm:px-6 md:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="overflow-hidden rounded-[28px] border border-yellow-100 bg-white/90 shadow-[0_20px_60px_rgba(120,53,15,0.08)] backdrop-blur">
          <div className="px-5 py-6 text-center sm:px-8 md:py-8">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-purple-600 sm:text-sm">
              JAIPUR COVERAGE
            </p>

            <h2 className="mt-3 text-2xl font-black text-gray-950 gradient-heading sm:text-4xl md:text-5xl">
              Service Areas In Jaipur
            </h2>

            <p className="mx-auto mt-4 max-w-4xl text-sm leading-relaxed text-gray-600 sm:text-base">
              Hum Jaipur ke kai ilaakon mein decoration karte hain: Malviya
              Nagar, Vaishali Nagar, Mansarovar, Jagatpura, Raja Park, C-Scheme,
              Tonk Road, Ajmer Road, Pratap Nagar, Jhotwara, Sodala, Sanganer,
              Durgapura, Vidhyadhar Nagar, Bani Park aur Sitapura. Ghar ho, flat
              ho, hotel ya party hall — aapka function jahan bhi ho, hum wahin
              sajawat kar dete hain. Agar aapka ilaaka is list mein nahi hai, to
              bhi ek baar pooch lijiye. Booking ke time bas apna poora address
              aur function ka time bata dijiye, taaki hum aapko sahi jaankari
              de saken.
            </p>

            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                aria-controls="jaipur-service-areas"
                aria-expanded={expanded}
                onClick={() => setExpanded((current) => !current)}
                className="rounded-full bg-gradient-to-r from-neutral-950 via-purple-950 to-amber-700 px-6 py-3 text-sm font-bold text-white shadow-[0_12px_30px_rgba(88,28,135,0.24)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(88,28,135,0.28)] active:scale-[0.98] sm:px-7"
              >
                {expanded ? "Hide Jaipur Areas" : "View Jaipur Areas"}
              </button>

              <Link
                href="/blog/balloon-decoration-service-areas-jaipur"
                className="rounded-full border border-purple-200 bg-white px-6 py-3 text-sm font-bold text-purple-800 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-purple-300 hover:bg-purple-50 sm:px-7"
              >
                Read Jaipur Area Guide
              </Link>
            </div>
          </div>

          <div
            id="jaipur-service-areas"
            className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
              expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="border-t border-yellow-100 bg-gradient-to-b from-yellow-50/70 to-white p-4 sm:p-6">
                <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
                  {jaipurAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-yellow-200 bg-yellow-50 px-3.5 py-2 text-xs font-semibold text-gray-800 transition hover:border-purple-200 hover:bg-purple-50 sm:text-sm"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                <p className="mx-auto mt-6 max-w-4xl rounded-3xl border border-purple-100 bg-purple-50/70 px-4 py-4 text-center text-sm leading-relaxed text-gray-700 sm:px-6 sm:text-base">
                  Looking for birthday decoration in Vaishali Nagar, anniversary
                  decoration in Mansarovar, room decoration in Malviya Nagar,
                  baby shower decoration in Jagatpura or balloon decoration near
                  Ajmer Road? Event Wala Dost offers customized balloon
                  decoration packages across Jaipur with same-day booking
                  support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
