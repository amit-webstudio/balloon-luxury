"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getServiceMedia } from "../../lib/cityMedia";
import { cities } from "../../lib/seo";
import { buildPageWhatsAppMessage, createWhatsAppUrl } from "../../lib/whatsapp";
import {
  trackBookNowClick,
  trackCitySelected,
  trackWhatsAppClick,
} from "../../lib/tracking";

const serviceLinks = getServiceMedia().map((service) => ({
  label: service.title,
  href: `/services/${service.slug}/`,
}));

export default function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const currentCitySlug = pathname.split("/").filter(Boolean)[0] ?? "";
  const currentCity = cities.find((city) => city.slug === currentCitySlug);
  const cityTriggerLabel = currentCity?.name ?? "Select City";

  const closeDropdowns = () => {
    setServicesOpen(false);
    setCityOpen(false);
    setMobileServicesOpen(false);
  };

  useEffect(() => {
    if (open) {
      const firstFocusable = mobileMenuRef.current?.querySelector<HTMLElement>(
        "a, button",
      );
      firstFocusable?.focus();
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDropdowns();
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        closeDropdowns();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  const closeMobileMenu = () => {
    closeDropdowns();
    setOpen(false);
    menuButtonRef.current?.focus();
  };

  const handleCityClick = (citySlug: string, source: string) => {
    trackCitySelected(citySlug, source);
    closeDropdowns();
  };

  return (
    <>
      <div
        className="border-b border-yellow-500/25 bg-black px-4 py-2 text-center text-xs font-semibold text-yellow-500 md:text-sm"
      >
        <span className="mx-auto block max-w-7xl leading-snug sm:whitespace-nowrap">
          📍 Same Day Setup Available In Jaipur • Ahmedabad • Delhi • Gurgaon •
          Chandigarh • Mumbai • Bangalore
        </span>
      </div>

      <header
        ref={headerRef}
        className="sticky top-0 z-50 w-full border-b border-black/5 bg-white/80 backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div className="min-w-0">
            <Link
              href="/"
              className="block"
              aria-label="Event Wala Dost home"
            >
              <Image
                src="/images/logo/event-wala-dost-logo.webp"
                alt="Event Wala Dost"
                width={122}
                height={70}
                priority
                className="h-10 w-auto object-contain sm:h-11"
              />
            </Link>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium text-gray-700 md:flex">
            <div className="relative">
              <button
                type="button"
                aria-expanded={servicesOpen}
                onClick={() => {
                  setServicesOpen((current) => !current);
                  setCityOpen(false);
                }}
                className="inline-flex items-center gap-1.5 transition hover:text-black focus:outline-none focus:text-black"
              >
                Services
                <span
                  aria-hidden="true"
                  className="mt-[-2px] h-1.5 w-1.5 rotate-45 border-b border-r border-current"
                />
              </button>

              <div
                className={`absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-2 transition ${
                  servicesOpen
                    ? "visible opacity-100"
                    : "invisible opacity-0"
                }`}
              >
                <div className="rounded-2xl border border-black/10 bg-white p-2 shadow-xl shadow-black/10">
                  <Link
                    href="/services/"
                    onClick={() => setServicesOpen(false)}
                    className="mb-1 block rounded-xl border-b border-black/5 px-4 py-2.5 text-sm font-semibold text-gray-900 transition hover:bg-[#fff4df] hover:text-black focus:bg-[#fff4df] focus:text-black focus:outline-none"
                  >
                    All Services
                  </Link>
                  {serviceLinks.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      onClick={() => setServicesOpen(false)}
                      className="block rounded-xl px-4 py-2.5 text-sm text-gray-700 transition hover:bg-[#fff4df] hover:text-black focus:bg-[#fff4df] focus:text-black focus:outline-none"
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link href="/#gallery" className="transition hover:text-black">
              Gallery
            </Link>

            <Link href="/#reviews" className="transition hover:text-black">
              Reviews
            </Link>

            <Link href="/#faq" className="transition hover:text-black">
              FAQ
            </Link>

            <div className="relative">
              <button
                type="button"
                aria-expanded={cityOpen}
                onClick={() => {
                  setCityOpen((current) => !current);
                  setServicesOpen(false);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-gray-700 outline-none transition hover:border-yellow-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
              >
                {cityTriggerLabel}
                <span
                  aria-hidden="true"
                  className="mt-[-2px] h-1.5 w-1.5 rotate-45 border-b border-r border-current"
                />
              </button>

              <div
                className={`absolute left-1/2 top-full z-50 w-52 -translate-x-1/2 pt-2 transition ${
                  cityOpen ? "visible opacity-100" : "invisible opacity-0"
                }`}
              >
                <div className="max-h-[22rem] overflow-y-auto rounded-2xl border border-black/10 bg-white p-2 shadow-xl shadow-black/10">
                  {cities.map((city) => (
                    <Link
                      key={city.slug}
                      href={`/${city.slug}/`}
                      onClick={() =>
                        handleCityClick(city.slug, "header_desktop")
                      }
                      className={`block rounded-xl px-4 py-2.5 text-sm transition hover:bg-[#fff4df] hover:text-black focus:bg-[#fff4df] focus:text-black focus:outline-none ${
                        currentCitySlug === city.slug
                          ? "bg-[#fff4df] font-semibold text-black"
                          : "text-gray-700"
                      }`}
                    >
                      {city.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="relative md:hidden">
              <button
                type="button"
                aria-expanded={cityOpen}
                onClick={() => {
                  setCityOpen((current) => !current);
                  setServicesOpen(false);
                }}
                className="inline-flex max-w-[8.75rem] items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-2 text-xs font-medium text-gray-700 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
              >
                {cityTriggerLabel}
                <span
                  aria-hidden="true"
                  className="mt-[-2px] h-1.5 w-1.5 rotate-45 border-b border-r border-current"
                />
              </button>

              <div
                className={`absolute right-0 top-full z-50 w-52 pt-2 transition ${
                  cityOpen ? "visible opacity-100" : "invisible opacity-0"
                }`}
              >
                <div className="max-h-[22rem] overflow-y-auto rounded-2xl border border-black/10 bg-white p-2 shadow-xl shadow-black/10">
                  {cities.map((city) => (
                    <Link
                      key={city.slug}
                      href={`/${city.slug}/`}
                      onClick={() =>
                        handleCityClick(city.slug, "header_mobile")
                      }
                      className={`block rounded-xl px-4 py-2.5 text-sm transition hover:bg-[#fff4df] hover:text-black focus:bg-[#fff4df] focus:text-black focus:outline-none ${
                        currentCitySlug === city.slug
                          ? "bg-[#fff4df] font-semibold text-black"
                          : "text-gray-700"
                      }`}
                    >
                      {city.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <a
              href={createWhatsAppUrl(buildPageWhatsAppMessage({ page: "home" }))}
              data-gtm-event="whatsapp_click"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackWhatsAppClick("header_book_now");
                trackBookNowClick("header_book_now");
              }}
              className="hidden rounded-full bg-black px-5 py-3 text-sm font-medium text-white transition hover:scale-105 md:block"
            >
              Book Now
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((current) => !current)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-xs font-bold text-black md:hidden"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {open ? (
          <div
            id="mobile-menu"
            ref={mobileMenuRef}
            className="border-t border-black/5 bg-white px-6 py-6 md:hidden"
          >
            <div className="flex flex-col gap-5 text-lg font-medium text-black">
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => {
                  setMobileServicesOpen((current) => !current);
                }}
                className="flex items-center justify-between text-left"
              >
                Services
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rotate-45 border-b border-r border-current"
                />
              </button>

              {mobileServicesOpen ? (
                <div className="-mt-2 flex flex-col gap-1 rounded-2xl border border-black/10 bg-gray-50 p-2">
                  <Link
                    href="/services/"
                    onClick={closeMobileMenu}
                    className="rounded-xl border-b border-black/5 px-3 py-2 text-sm font-semibold text-gray-900 transition hover:bg-[#fff4df] hover:text-black"
                  >
                    All Services
                  </Link>
                  {serviceLinks.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      onClick={closeMobileMenu}
                      className="rounded-xl px-3 py-2 text-sm text-gray-700 transition hover:bg-[#fff4df] hover:text-black"
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              ) : null}

              <Link href="/#gallery" onClick={closeMobileMenu}>
                Gallery
              </Link>

              <Link href="/#reviews" onClick={closeMobileMenu}>
                Reviews
              </Link>

              <Link href="/#faq" onClick={closeMobileMenu}>
                FAQ
              </Link>

              <a
                href={createWhatsAppUrl(buildPageWhatsAppMessage({ page: "home" }))}
                data-gtm-event="whatsapp_click"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackWhatsAppClick("mobile_menu_book_now");
                  trackBookNowClick("mobile_menu_book_now");
                  setOpen(false);
                }}
                className="mt-3 rounded-full bg-black px-6 py-4 text-center text-white"
              >
                Book On WhatsApp
              </a>
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}
