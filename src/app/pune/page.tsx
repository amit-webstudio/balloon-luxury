import { getCityReviewSchema } from "../../lib/reviews";
import type { Metadata } from "next";
import dynamic from "next/dynamic";

import Hero from "../../components/home/Hero";
import CityContentSection from "../../components/city/CityContentSection";
import CityLocalShowcase from "../../components/city/CityLocalShowcase";
import { businessConfig } from "../../lib/business";
import { cityContent } from "../../lib/cityContent";
import {
  createPageMetadata,
  ogImage,
  phoneNumber,
  siteName,
  siteUrl,
} from "../../lib/seo";
import { puneAreas } from "./_components/PuneAreas";

const Services = dynamic(() => import("../../components/home/Services"));
const Gallery = dynamic(() => import("../../components/home/Gallery"));
const Reviews = dynamic(() => import("../../components/home/Reviews"));
const PuneAreas = dynamic(() => import("./_components/PuneAreas"));
const FAQ = dynamic(() => import("../../components/home/FAQ"));
const CTA = dynamic(() => import("../../components/home/CTA"));

const content = cityContent["pune"];

export const metadata: Metadata = createPageMetadata({
  title: content.title,
  description: content.description,
  path: "/pune",
  keywords: [content.h1],
});

const localBusinessSchema = {
  ...getCityReviewSchema("pune"),
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/pune/#localbusiness`,
  name: siteName,
  url: `${siteUrl}/pune/`,
  image: new URL(ogImage, siteUrl).toString(),
  telephone: phoneNumber,
  priceRange: businessConfig.priceRange,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressCountry: "IN",
  },
  openingHours: businessConfig.openingHours,
  description: content.description,
  areaServed: [
    { "@type": "City", name: "Pune" },
    ...puneAreas
      .filter((area) => area.toLowerCase() !== "pune")
      .map((area) => ({ "@type": "Place", name: area })),
  ],
};

export default function PunePage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Hero city="Pune" heading={content.h1} />
      <Services city="Pune" />
      <Gallery city="Pune" />
      <CityLocalShowcase slug="pune" />
      <Reviews city="Pune" />
      <PuneAreas />
      <FAQ city="Pune" faqs={content.faqs} />
      <CityContentSection slug="pune" />
      <CTA city="Pune" />
    </main>
  );
}
