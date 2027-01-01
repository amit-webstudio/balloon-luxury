import { businessConfig, packagePrices } from "../../lib/business";
import { getServiceCardMedia, getServiceHeroMedia } from "../../lib/cityMedia";
import { getOgImagePath, phoneNumber, siteName, siteUrl } from "../../lib/seo";
import { serviceBrief } from "../../lib/serviceBriefs";

type CityServiceSchemaProps = {
  citySlug: string;
  cityName: string;
  serviceSlug: string;
  fallbackDescription: string;
};

export default function CityServiceSchema({
  citySlug,
  cityName,
  serviceSlug,
  fallbackDescription,
}: CityServiceSchemaProps) {
  const url = `${siteUrl}/${citySlug}/services/${serviceSlug}/`;
  const cityUrl = `${siteUrl}/${citySlug}/`;
  const homeUrl = `${siteUrl}/`;
  const serviceName = getServiceCardMedia(citySlug, serviceSlug).cityTitle;
  const brief = serviceBrief(citySlug, serviceSlug);
  const name = brief?.title ?? `${serviceName} in ${cityName}`;
  const description = brief
    ? `${brief.title} from Rs ${packagePrices.silver}. ${brief.question} Compare three packages.`
    : fallbackDescription;
  const hero = getServiceHeroMedia(citySlug, serviceSlug);
  const imageUrl =
    hero.src && !hero.src.includes("placeholder")
      ? new URL(hero.src, siteUrl).toString()
      : undefined;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType: serviceName,
    url,
    description,
    ...(imageUrl ? { image: imageUrl } : {}),
    provider: {
      "@type": "LocalBusiness",
      "@id": `${cityUrl}#localbusiness`,
      name: siteName,
      url: cityUrl,
      image: new URL(getOgImagePath(url.replace(siteUrl, "")), siteUrl).toString(),
      telephone: phoneNumber,
      priceRange: businessConfig.priceRange,
      openingHours: businessConfig.openingHours,
      address: {
        "@type": "PostalAddress",
        addressLocality: cityName,
        addressCountry: "IN",
      },
    },
    areaServed: {
      "@type": "City",
      name: cityName,
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: packagePrices.silver.replace(/\D/g, ""),
      highPrice: packagePrices.luxury.replace(/\D/g, ""),
      offerCount: 3,
      url,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: homeUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: cityName,
        item: cityUrl,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: serviceName,
        item: url,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
