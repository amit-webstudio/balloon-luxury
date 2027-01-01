"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { getCitySlug, getServiceMedia } from "../../lib/cityMedia";
import { trackServiceCardClick } from "../../lib/tracking";
import FallbackImage from "./FallbackImage";

// Intrinsic dimensions for card photos that differ from the standard 1200 × 800.
const cardSizes: Partial<Record<string, [number, number]>> = {
  "/images/blog/ewd-blog-anniversary-06.webp": [736, 980],
  "/images/blog/ewd-blog-anniversary-07.webp": [735, 894],
  "/images/blog/ewd-blog-backdrop-05.webp": [736, 981],
  "/images/blog/ewd-blog-backdrop-06.webp": [735, 801],
  "/images/blog/ewd-blog-backdrop-07.webp": [736, 1104],
  "/images/blog/ewd-blog-birthday-06.webp": [556, 552],
  "/images/blog/ewd-blog-birthday-07.webp": [964, 864],
  "/images/blog/ewd-blog-car-06.webp": [720, 1280],
  "/images/blog/ewd-blog-car-07.webp": [735, 842],
  "/images/blog/ewd-blog-car-08.webp": [736, 981],
  "/images/blog/ewd-blog-home-02.webp": [1200, 900],
  "/images/blog/ewd-blog-romantic-room-01.webp": [1200, 1208],
  "/images/blog/ewd-blog-romantic-room-03.webp": [736, 981],
  "/images/blog/ewd-blog-romantic-room-04.webp": [736, 589],
  "/images/blog/ewd-blog-romantic-room-06.webp": [564, 846],
  "/images/blog/ewd-blog-romantic-room-08.webp": [736, 860],
  "/images/services/ahmedabad/anniversary-balloon-decoration-ahmedabad.webp": [960, 1200],
  "/images/services/ahmedabad/baby-shower-balloon-decoration-ahmedabad.webp": [900, 1200],
  "/images/services/ahmedabad/birthday-balloon-decoration-ahmedabad.webp": [736, 736],
  "/images/services/ahmedabad/bride-to-be-wedding-decoration-ahmedabad.webp": [736, 981],
  "/images/services/ahmedabad/car-boot-birthday-decoration-ahmedabad.webp": [736, 981],
  "/images/services/ahmedabad/office-corporate-event-decoration-ahmedabad.webp": [900, 1200],
  "/images/services/ahmedabad/surprise-room-balloon-decoration-ahmedabad.webp": [416, 420],
};

export type ServiceImageKey = `/services/${string}`;
export type ServiceCityImages =
  | Partial<Record<ServiceImageKey, string>>
  | string[];

function getServicePath(slug: string, city?: string) {
  const href = `/services/${slug}`;
  if (!city) return href;

  return `/${getCitySlug(city)}${href}`;
}

function getServiceTitle(
  service: ReturnType<typeof getServiceMedia>[number],
  city?: string,
) {
  if (!city) return service.title;

  return `${service.cityTitle} in ${city}`;
}

export default function Services({
  city = "",
  cityImages,
  headingTag: Heading = "h2",
}: {
  city?: string;
  cityImages?: ServiceCityImages;
  headingTag?: "h1" | "h2";
}) {
  const isHomepage = !city;
  const CardHeading = Heading === "h1" ? "h2" : "h3";
  const citySlug = getCitySlug(city);
  const services = getServiceMedia(citySlug).map((service, index) => {
    const defaultHref = `/services/${service.slug}` as ServiceImageKey;
    const href = getServicePath(service.slug, city);
    const legacyImage = Array.isArray(cityImages)
      ? cityImages[index]
      : cityImages?.[defaultHref];

    const image = legacyImage || service.image;
    const [width, height] = cardSizes[image] ?? [1200, 800];

    return {
      title: getServiceTitle(service, city),
      description: service.description,
      href,
      image,
      width,
      height,
      alt: legacyImage
        ? `${getServiceTitle(service, city)} by Event Wala Dost${
            city ? ` in ${city}` : ""
          }`
        : city
          ? service.alt.trim()
            ? service.alt.toLowerCase().includes(city.toLowerCase())
              ? service.alt
              : service.alt.replace(/\.$/, "") + ` in ${city}`
            : ""
          : service.alt,
    };
  });

  return (
    <section
      id="services"
      className={`bg-gradient-to-b from-white via-blue-50 to-white px-4 sm:px-6 ${
        isHomepage ? "py-10 md:py-12 lg:py-14" : "py-12 md:py-16 lg:py-20"
      }`}
    >
      <div className="mx-auto max-w-7xl">

        {/* TOP */}
        <div className={`text-center ${isHomepage ? "mb-6 sm:mb-8" : "mb-8 sm:mb-10 md:mb-12"}`}>

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">
            Decoration Categories
          </p>

          <Heading className="mt-3 text-2xl font-black sm:text-4xl md:text-5xl gradient-heading">
            {Heading === "h1"
              ? "Balloon Decoration Services Across India"
              : city ? `Decoration Services in ${city}` : "Our Decoration Services"}
          </Heading>

          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-gray-600 sm:text-base">
            {city
              ? `From birthdays and anniversaries to car surprises, baby showers and luxury event setups - Event Wala Dost creates beautiful balloon decorations in ${city} for every celebration.`
              : "From birthdays and anniversaries to car surprises, baby showers and luxury event setups - Event Wala Dost creates beautiful balloon decorations for every celebration."}
          </p>

        </div>

        {/* GRID */}
        <div className={`grid items-stretch sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${
          isHomepage ? "gap-3 lg:gap-4" : "gap-4 lg:gap-5"
        }`}>

          {services.map((service) => (

            <motion.div
              key={service.href}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              viewport={{ once: true, amount: 0.2 }}
              className="h-full"
            >

              <Link
                href={service.href}
                onClick={() =>
                  trackServiceCardClick(service.href.split("/").at(-1) ?? "", {
                    city_slug: citySlug || undefined,
                  })
                }
                className={`group flex h-full flex-col overflow-hidden border border-white/80 bg-white shadow-md shadow-purple-950/5 ring-1 ring-black/5 transition duration-300 hover:-translate-y-1.5 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-950/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                  isHomepage ? "rounded-[22px]" : "rounded-[28px]"
                }`}
              >
                <div className={`relative overflow-hidden ${isHomepage ? "h-40 sm:h-44" : "h-48 sm:h-56"}`}>

                  <FallbackImage
                    src={service.image}
                    alt={service.alt}
                    width={service.width}
                    height={service.height}
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />

                </div>

                <div className={`flex flex-1 flex-col ${isHomepage ? "p-4 sm:p-5" : "p-5 sm:p-6"}`}>
                  <div className="flex items-start justify-between gap-3">
                    <CardHeading className={`${isHomepage ? "text-base sm:text-lg" : "text-lg sm:text-xl"} font-bold leading-snug text-gray-900`}>
                      {service.title}
                    </CardHeading>

                    <span
                      aria-hidden="true"
                      className={`${isHomepage ? "h-8 w-8" : "h-9 w-9"} mt-1 inline-flex shrink-0 items-center justify-center rounded-full bg-purple-50 text-purple-700 transition duration-300 group-hover:bg-purple-600 group-hover:text-white`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                      >
                        <path d="M5 12h14" />
                        <path d="m13 6 6 6-6 6" />
                      </svg>
                    </span>
                  </div>

                  <p className={`${isHomepage ? "mt-2 leading-6" : "mt-3 leading-relaxed"} text-sm text-gray-600`}>
                    {service.description}
                  </p>
                </div>

              </Link>

            </motion.div>

          ))}

        </div>
      </div>

    </section>
  );
}
