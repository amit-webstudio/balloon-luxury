import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";

import AreaList from "../../components/city/AreaList";
import Hero from "../../components/home/Hero";
import CityContentSection from "../../components/city/CityContentSection";
import { brandOrganizationBase } from "../../lib/businessSchema";
import { businessConfig, packagePrices } from "../../lib/business";
import { getCityContent } from "../../lib/cityContent";
import {
  createPageMetadata,
  newCities,
  ogImage,
  phoneNumber,
  siteName,
  siteUrl,
} from "../../lib/seo";

const Services = dynamic(() => import("../../components/home/Services"));
const Gallery = dynamic(() => import("../../components/home/Gallery"));
const Reviews = dynamic(() => import("../../components/home/Reviews"));
const FAQ = dynamic(() => import("../../components/home/FAQ"));
const CTA = dynamic(() => import("../../components/home/CTA"));

export function generateStaticParams() {
  return newCities.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const content = getCityContent(city);

  if (!content) notFound();

  return createPageMetadata({
    title: content.title,
    description: content.description,
    path: `/${content.slug}`,
    keywords: [content.h1],
  });
}

export default async function NewCityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const content = getCityContent(city);

  if (!content) notFound();

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/${content.slug}/#localbusiness`,
    name: `${siteName} - Balloon Decoration ${content.name}`,
    parentOrganization: brandOrganizationBase,
    url: `${siteUrl}/${content.slug}/`,
    image: new URL(ogImage, siteUrl).toString(),
    telephone: phoneNumber,
    openingHours: businessConfig.openingHours,
    priceRange: businessConfig.priceRange,
    address: {
      "@type": "PostalAddress",
      addressLocality: content.name,
      addressCountry: "IN",
    },
    description: content.description,
    areaServed: [
      {
        "@type": "City",
        name: content.name,
      },
      { "@type": "Country", name: "India" },
    ],
  };

  const cityServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl}/${content.slug}/#service`,
    name: `Balloon Decoration in ${content.name}`,
    serviceType: "Balloon Decoration",
    url: `${siteUrl}/${content.slug}/`,
    description: content.description,
    image: new URL(ogImage, siteUrl).toString(),
    provider: {
      "@id": `${siteUrl}/${content.slug}/#localbusiness`,
    },
    areaServed: {
      "@type": "City",
      name: content.name,
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: packagePrices.silver.replace(/\D/g, ""),
      highPrice: packagePrices.luxury.replace(/\D/g, ""),
      offerCount: 3,
      url: `${siteUrl}/${content.slug}/`,
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(cityServiceSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Hero city={content.name} heading={content.h1} />
      <Services city={content.name} />
      <Gallery city={content.name} />
      <Reviews />
      {content.areas && <AreaList city={content.name} areas={content.areas} />}
      <FAQ city={content.name} faqs={content.faqs} />
      <CityContentSection slug={content.slug} />
      <CTA city={content.name} />
    </main>
  );
}
