import Image from "next/image";
import Link from "next/link";
import { getBlogImageDimensions } from "../../lib/blogImages.mjs";
import { cityLocalShowcases } from "../../lib/cityLocalShowcase";

export default function CityLocalShowcase({
  slug,
}: {
  slug: "jaipur" | "pune";
}) {
  const data = cityLocalShowcases[slug];

  return (
    <section
      id={`${slug}-lookbook`}
      className="bg-[#fffaf7] px-4 py-12 sm:px-6 md:py-16"
    >
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">
            {data.eyebrow}
          </p>
          <h2 className="mt-3 text-2xl font-black sm:text-4xl md:text-5xl gradient-heading">
            {data.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-gray-600 sm:text-base">
            {data.intro}
          </p>
        </div>

        {data.sections.map((section) => (
          <div
            key={section.id}
            id={`${slug}-${section.id}`}
            className="rounded-[28px] bg-white p-5 shadow-md shadow-purple-950/5 ring-1 ring-black/5 sm:p-7"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-pink-600">
                  {section.eyebrow}
                </p>
                <h3 className="mt-2 text-xl font-black text-gray-900 sm:text-2xl">
                  {section.heading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
                  {section.description}
                </p>
              </div>
              <Link
                href={section.href}
                className="shrink-0 text-sm font-semibold text-purple-700 underline underline-offset-4 hover:text-purple-900"
              >
                {section.linkLabel}
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {section.photos.map((photo) => {
                const [width, height] = getBlogImageDimensions(photo.src);
                return (
                  <figure
                    key={photo.src}
                    className="overflow-hidden rounded-[18px] bg-gray-100 ring-1 ring-black/5"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={width}
                      height={height}
                      loading="lazy"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                      className="aspect-[3/2] h-full w-full object-cover"
                    />
                  </figure>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
