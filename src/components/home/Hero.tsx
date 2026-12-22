"use client";

import Image from "next/image";
import { getCityHero, getCitySlug, getHomeHero } from "../../lib/cityMedia";
import { trackBookingClick, trackWhatsAppClick } from "../../lib/tracking";
import { buildPageWhatsAppMessage, createWhatsAppUrl } from "../../lib/whatsapp";

const homeHeroStats = [
  { icon: "⭐", label: "4.7 Rating" },
  { icon: "👥", label: "2 Lakh+ Happy Customers" },
  { icon: "⚡", label: "Same Day Setup" },
];

const homeBenefitChips = [
  "Professional Decorators",
  "Premium Decoration Experts",
  "Custom Themes",
];

export default function Hero({
  city = "India",
  backgroundImage,
  heading,
}: {
  city?: string;
  backgroundImage?: string;
  heading?: string;
}) {
  const isHomepageHero = city === "India" && !backgroundImage;
  const homeHero = getHomeHero();
  const cityHero = getCityHero(getCitySlug(city));
  const heroImage = backgroundImage || (isHomepageHero ? homeHero.src : cityHero.src);
  const mobileHeroImage =
    (isHomepageHero ? homeHero.mobileSrc : cityHero.mobileSrc) || heroImage;
  const heroAlt = isHomepageHero ? homeHero.alt : cityHero.alt;
  const whatsappMessage = buildPageWhatsAppMessage(
    isHomepageHero ? { page: "home" } : { page: "city", city },
  );

  return (
    <section className="relative isolate overflow-hidden bg-[#130d08] text-white">
      <div className="absolute inset-0">
        {isHomepageHero ? (
          <>
            <Image
              src={mobileHeroImage}
              alt={heroAlt}
              fill
              sizes="100vw"
              fetchPriority="high"
              className="block scale-[1.02] object-cover object-[center_30%] blur-[0.25px] brightness-[0.76] saturate-[1.02] transform-gpu sm:hidden"
            />
            <Image
              src={heroImage}
              alt={heroAlt}
              fill
              sizes="100vw"
              fetchPriority="high"
              className="hidden scale-[1.02] object-cover object-[center_42%] blur-[0.25px] brightness-[0.74] saturate-[1.02] transform-gpu sm:block"
            />
          </>
        ) : (
          <>
            <Image
              src={mobileHeroImage}
              alt={heroAlt}
              fill
              sizes="100vw"
              className="block scale-[1.03] object-cover object-[center_34%] blur-[0.5px] brightness-[0.84] saturate-[1.02] transform-gpu sm:hidden"
            />
            <Image
              src={heroImage}
              alt={heroAlt}
              fill
              sizes="100vw"
              className="hidden scale-[1.03] object-cover object-[center_34%] blur-[0.5px] brightness-[0.84] saturate-[1.02] transform-gpu sm:block sm:scale-[1.02] sm:object-center sm:blur-[0.75px] sm:brightness-[0.82]"
            />
          </>
        )}
      </div>

      <div className="absolute inset-0 bg-black/22"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/52 via-black/14 to-black/46"></div>
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/46 via-black/18 to-transparent sm:h-56"></div>
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/52 via-black/16 to-transparent sm:h-72"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.1)_48%,rgba(0,0,0,0.3)_100%)]"></div>

      <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-yellow-400/20 blur-[130px]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_22%,rgba(245,158,11,0.24)_0%,rgba(245,158,11,0.11)_30%,transparent_62%)]"></div>

      <div className="relative z-10 mx-auto flex min-h-[560px] max-w-7xl flex-col items-center justify-center px-4 py-9 text-center sm:min-h-[600px] sm:px-6 sm:py-10 md:min-h-[590px] md:py-8 lg:min-h-[610px]">
        <div className="mb-3 inline-flex max-w-full items-center gap-2 rounded-full border border-[#f4c95d]/30 bg-black/24 px-3 py-1.5 text-xs font-medium text-[#fff8e7] shadow-[0_8px_26px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:mb-4 sm:px-5 sm:py-2 sm:text-sm">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#f6c34a] shadow-[0_0_10px_rgba(246,195,74,0.55)]"></span>
          Premium Decoration Experiences Across India
        </div>

        <h1 className="w-full max-w-[19rem] break-words text-[2.15rem] font-black leading-[0.94] tracking-tight drop-shadow-[0_10px_30px_rgba(0,0,0,0.78)] min-[430px]:max-w-[23rem] min-[430px]:text-[2.55rem] sm:max-w-5xl sm:text-6xl sm:leading-[0.9] md:text-[4.8rem] lg:text-[5.7rem] xl:text-[6.5rem]">
          {isHomepageHero ? (
            <>
              <span className="block bg-gradient-to-r from-[#ffd21f] via-[#f4b63d] to-[#fff0a8] bg-clip-text text-[2.45rem] leading-[0.88] text-transparent min-[430px]:text-[2.9rem] sm:text-[4.7rem] md:text-[5.4rem] lg:text-[6rem]">
                India&rsquo;s Trusted
              </span>
              <span className="block bg-gradient-to-r from-[#ffd21f] via-[#f4b63d] to-[#fff0a8] bg-clip-text text-[1.65rem] leading-[0.94] text-transparent min-[430px]:text-[2rem] sm:text-[3.4rem] md:text-[4rem] lg:text-[4.45rem]">
                Luxury Balloon Decoration
              </span>
              <span className="block bg-gradient-to-r from-[#ffd21f] via-[#f4b63d] to-[#fff0a8] bg-clip-text text-[1.65rem] leading-[0.94] text-transparent min-[430px]:text-[2rem] sm:text-[3.4rem] md:text-[4rem] lg:text-[4.45rem]">
                Platform
              </span>
            </>
          ) : heading ? (
            <span className="block bg-gradient-to-r from-[#ffd21f] via-[#f4b63d] to-[#fff0a8] bg-clip-text text-[1.9rem] leading-[1.08] text-transparent min-[430px]:text-[2.2rem] sm:text-5xl sm:leading-[1.04] md:text-[3.5rem] lg:text-[4rem]">
              {heading}
            </span>
          ) : (
            <>
              <span className="block bg-gradient-to-r from-[#ffd21f] via-[#f4b63d] to-[#fff0a8] bg-clip-text text-[2.1rem] leading-[0.9] text-transparent min-[430px]:text-[2.5rem] sm:text-[4.6rem] md:text-[5.1rem] lg:text-[5.6rem]">
                Luxury Balloon
              </span>
              <span className="block bg-gradient-to-r from-[#ffd21f] via-[#f4b63d] to-[#fff0a8] bg-clip-text text-[1.8rem] leading-[0.94] text-transparent min-[430px]:text-[2.15rem] sm:text-[3.7rem] md:text-[4.2rem] lg:text-[4.65rem]">
                Decoration in {city}
              </span>
            </>
          )}
        </h1>

        <div className="mt-3 flex w-full max-w-[20rem] flex-wrap justify-center gap-1.5 text-left min-[430px]:max-w-[23rem] sm:mt-4 sm:max-w-4xl sm:gap-2">
          {homeHeroStats.map((stat) => (
            <div
              key={stat.label}
              className={
                isHomepageHero
                  ? "inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/20 px-2.5 py-1.5 text-[0.68rem] font-bold leading-none text-white shadow-[0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-md sm:px-3 sm:py-2 sm:text-xs md:text-sm"
                  : "inline-flex items-center gap-1.5 rounded-full border border-yellow-500/30 bg-black/20 px-2.5 py-1.5 text-[0.68rem] font-bold leading-none text-white shadow-[0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-md sm:px-3 sm:py-2 sm:text-xs md:text-sm"
              }
            >
              <span className="text-[0.82rem] leading-none sm:text-sm" aria-hidden="true">
                {stat.icon}
              </span>
              <span className="whitespace-nowrap">
                {stat.label.includes("Happy") ? (
                  <>
                    <span className="text-[#f7d36a]">2 Lakh+</span> Happy Customers
                  </>
                ) : (
                  stat.label
                )}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-2.5 w-full max-w-[18rem] text-[17px] font-medium leading-[1.55] text-white/90 drop-shadow-[0_4px_16px_rgba(0,0,0,0.78)] sm:max-w-2xl sm:text-lg md:mt-2 md:text-[21px] lg:text-[22px]">
          {isHomepageHero ? (
            <>
              Premium balloon decoration services for birthdays, anniversaries,
              baby showers, proposals and surprise celebrations across India.
            </>
          ) : (
            <>
              Trusted premium balloon decoration services in {city} for
              birthdays, anniversaries, baby showers, proposals and surprise
              celebrations.
            </>
          )}
        </p>

        <div className="mt-2 flex w-full max-w-[21rem] flex-wrap justify-center gap-1.5 sm:max-w-3xl sm:gap-2 md:mt-1.5">
          {homeBenefitChips.map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center gap-1.5 rounded-full border border-yellow-500/35 bg-black/20 px-2.5 py-1 text-[0.68rem] font-semibold leading-none text-yellow-500 shadow-[0_6px_18px_rgba(0,0,0,0.18)] backdrop-blur-md sm:px-3 sm:py-1.5 sm:text-xs"
            >
              <span className="text-yellow-500" aria-hidden="true">
                {"\u2713"}
              </span>
              {chip}
            </span>
          ))}
        </div>

        <p className="mt-2.5 w-full max-w-[18rem] text-xs font-medium leading-relaxed tracking-wide text-yellow-300 drop-shadow-[0_3px_12px_rgba(0,0,0,0.62)] sm:max-w-2xl sm:text-sm md:mt-2 md:text-base lg:text-lg">
          Jaipur {"\u2022"} Delhi NCR {"\u2022"} Mumbai {"\u2022"} Bangalore{" "}
          {"\u2022"} Ahmedabad {"\u2022"} Chandigarh {"\u2022"} Chennai
        </p>

        <div className="mt-4 flex w-full flex-col items-center justify-center gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3 md:mt-2.5">
          <a
            href={createWhatsAppUrl(whatsappMessage)}
            data-gtm-event="whatsapp_click"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackWhatsAppClick(`hero_book_${city}`);
              trackBookingClick(`hero_book_${city}`);
            }}
            className="w-full max-w-[16rem] rounded-full bg-yellow-500 px-4 py-2.5 text-sm font-semibold text-black transition duration-300 hover:scale-105 hover:bg-white sm:w-auto sm:text-base"
          >
            Book Your Decoration
          </a>

          <a
            href="#services"
            className="w-full max-w-[16rem] rounded-full border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition duration-300 hover:border-yellow-500 hover:bg-yellow-500 hover:text-black sm:w-auto sm:text-base"
          >
            Explore Decorations
          </a>
        </div>

      </div>
    </section>
  );
}
