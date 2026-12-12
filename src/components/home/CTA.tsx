"use client";

import {
  trackBookingClick,
  trackCallClick,
  trackWhatsAppClick,
} from "../../lib/tracking";
import { businessConfig } from "../../lib/business";
import { buildPageWhatsAppMessage, createWhatsAppUrl } from "../../lib/whatsapp";

export default function CTA({
  city = "major cities in India",
}: {
  city?: string;
}) {
  const isHomepage = city === "major cities in India";

  return (
    <section className={`bg-gradient-to-b from-white to-gray-50 px-4 sm:px-6 ${
      isHomepage ? "py-10 md:py-12 lg:py-14" : "py-12 md:py-16 lg:py-20"
    }`}>

      <div className={`mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-gradient-to-br from-yellow-500 via-yellow-400 to-yellow-600 text-black shadow-lg ${
        isHomepage ? "p-5 sm:p-6 md:p-8" : "p-6 sm:p-8 md:p-12"
      }`}>

        <div className="max-w-4xl">

          <p className="text-sm font-bold uppercase tracking-[0.3em] text-black/70">
            Book Your Decoration
          </p>

          <h2 className={`${isHomepage ? "mt-3" : "mt-4"} text-3xl font-black leading-tight text-black sm:text-4xl md:text-5xl`}>
            Make Your{" "}
            <span className="bg-gradient-to-r from-orange-700 via-fuchsia-700 to-red-950 bg-clip-text text-transparent">
              Celebration
            </span>
            <br />
            Truly Unforgettable
          </h2>

          <p className={`${isHomepage ? "mt-3 sm:mt-4" : "mt-4 sm:mt-6"} max-w-2xl text-sm leading-relaxed text-black/70 sm:text-base md:text-lg`}>
            Premium balloon decoration services with same-day availability
            checked across {city}.
          </p>

          {/* BUTTONS */}
          <div className={`${isHomepage ? "mt-5" : "mt-8"} flex flex-wrap gap-3 sm:gap-4`}>

            <a
              href={createWhatsAppUrl(
                buildPageWhatsAppMessage({
                  page: city === "major cities in India" ? "home" : "city",
                  city,
                }),
              )}
              data-gtm-event="whatsapp_click"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackWhatsAppClick(`cta_whatsapp_${city}`);
                trackBookingClick(`cta_whatsapp_${city}`);
              }}
              className={`rounded-full bg-black px-6 text-sm font-semibold text-white transition hover:scale-105 hover:shadow-lg sm:px-8 sm:text-base ${
                isHomepage ? "py-3" : "py-3 sm:py-4"
              }`}
            >
              WhatsApp Now
            </a>

            <a
              href={businessConfig.telHref}
              data-gtm-event="call_click"
              onClick={() => trackCallClick(`cta_call_${city}`)}
              className={`rounded-full border-2 border-black px-4 text-sm font-semibold text-black transition hover:bg-black hover:text-white sm:px-8 sm:text-base ${
                isHomepage ? "py-2.5 sm:py-3" : "py-2.5 sm:py-4"
              }`}
            >
              Call Now
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}
