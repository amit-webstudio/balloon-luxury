import Link from "next/link";
import { businessConfig } from "../lib/business";
import { buildPageWhatsAppMessage, createWhatsAppUrl } from "../lib/whatsapp";

const whatsappHref = businessConfig.whatsappNumber
  ? createWhatsAppUrl(
      buildPageWhatsAppMessage({
        page: "general",
        message:
          "I need help finding the right Event Wala Dost decoration page.",
      }),
    )
  : undefined;

export default function NotFound() {
  return (
    <main className="min-h-[70vh] bg-[#fffaf7] px-4 py-16 text-gray-950 sm:px-6 md:py-24">
      <section className="mx-auto max-w-4xl rounded-[32px] border border-black/5 bg-white p-8 text-center shadow-xl shadow-purple-950/5 sm:p-10 md:p-14">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">
          Event Wala Dost
        </p>
        <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
          The page you are looking for may have moved or may no longer be
          available. Explore decoration services, choose your city or contact
          the team for assistance.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href="/"
            className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
            aria-label="Go to Event Wala Dost home page"
          >
            Home
          </Link>
          <Link
            href="/city"
            className="rounded-full border border-purple-200 bg-purple-50 px-6 py-3 text-sm font-semibold text-purple-700 transition hover:border-purple-400 hover:bg-purple-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
            aria-label="Select a supported Event Wala Dost city"
          >
            Select City
          </Link>
          <Link
            href="/#services"
            className="rounded-full border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            aria-label="View Event Wala Dost decoration services"
          >
            Services
          </Link>
          {whatsappHref ? (
            <a
              href={whatsappHref}
              data-gtm-event="whatsapp_click"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
              aria-label="Contact Event Wala Dost on WhatsApp"
            >
              WhatsApp
            </a>
          ) : null}
        </div>
      </section>
    </main>
  );
}
