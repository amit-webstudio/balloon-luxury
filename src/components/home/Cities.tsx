import Image from "next/image";

import { getCityCardImage } from "../../lib/cityMedia";
import { cities } from "../../lib/seo";

const cityImageAlts: Partial<Record<(typeof cities)[number]["slug"], string>> = {
  jaipur: "Balloon decoration services in Jaipur",
  sikar: "Balloon decoration services available in Sikar",
  "delhi-ncr": "Balloon decoration services in Delhi NCR",
  gurgaon: "Balloon decoration services in Gurgaon",
  mumbai: "Balloon decoration services in Mumbai",
  ahmedabad: "Balloon decoration services in Ahmedabad",
  chandigarh: "Balloon decoration services in Chandigarh",
  bangalore: "Balloon decoration services in Bangalore",
  hyderabad: "Balloon decoration services in Hyderabad",
  udaipur: "Balloon decoration services in Udaipur",
  noida: "Balloon decoration services in Noida",
  pune: "Balloon decoration services in Pune",
  chennai: "Balloon decoration services in Chennai",
  kolkata: "Balloon decoration services in Kolkata",
};

const homepageCitySlugs = new Set([
  "jaipur",
  "delhi-ncr",
  "gurgaon",
  "mumbai",
  "ahmedabad",
  "chandigarh",
  "bangalore",
  "hyderabad",
  "chennai",
  "kolkata",
  "noida",
  "pune",
]);

const sliderPhotos: Partial<Record<(typeof cities)[number]["slug"], string>> = {
  pune: "/images/blog/ewd-blog-birthday-02.webp",
  noida: "/images/blog/ewd-blog-anniversary-02.webp",
};

// The slider's 4:3 crop is controlled by CSS, independently of the source size.
const homepageCities = cities
  .filter((city) => homepageCitySlugs.has(city.slug))
  .map((city) => {
    const src = sliderPhotos[city.slug] ?? getCityCardImage(city.slug);
    if (city.slug === "ahmedabad") return { ...city, src, width: 1200, height: 900 };
    if (city.slug === "delhi-ncr") return { ...city, src, width: 4949, height: 3299 };
    return { ...city, src, width: 1200, height: 800 };
  });

export default function Cities() {
  return (
    <section
      id="cities"
      className="overflow-hidden bg-gradient-to-b from-white via-blue-50 to-white px-4 py-10 sm:px-6 md:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl">

        {/* TOP */}
        <div className="mb-6 px-4 text-center sm:mb-8 sm:px-6">

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
            Our Cities
          </p>

          <h2
            className="mt-3 text-2xl sm:text-4xl md:text-5xl font-black"
            style={{
              background:
                "linear-gradient(90deg, #ff6b6b 0%, #ffa500 25%, #4ecdc4 50%, #ff1493 75%, #9d4edd 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            We Decorate Across India
          </h2>

        </div>

        {/* SLIDER */}
        <div className="relative">

          <div className="flex w-max animate-slider gap-3 pr-3 sm:gap-4 sm:pr-4">

            {[...homepageCities, ...homepageCities].map((city, index) => (
              <a
                key={index}
                aria-hidden={index >= homepageCities.length || undefined}
                tabIndex={index >= homepageCities.length ? -1 : undefined}
                href={`/${city.slug}/`}
                className="group relative aspect-[4/3] w-44 flex-shrink-0 overflow-hidden rounded-[22px] sm:w-52 md:w-60"
              >

                <Image
                  src={city.src}
                  alt={cityImageAlts[city.slug] ?? `Balloon decoration services in ${city.name}`}
                  width={city.width}
                  height={city.height}
                  sizes="(max-width: 640px) 78vw, (max-width: 1024px) 40vw, 25vw"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                <div className="absolute bottom-0 left-0 p-4 text-white">
                  <h3 className="text-xl font-black sm:text-2xl">{city.name}</h3>
                  <p className="mt-1 text-xs text-white/80 sm:text-sm">
                    Luxury Balloon Decoration
                  </p>
                </div>
              </a>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
}
