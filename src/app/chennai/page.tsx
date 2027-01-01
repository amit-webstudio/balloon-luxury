import { getCityReviewSchema } from "../../lib/reviews";
import type { Metadata } from "next";
import dynamic from "next/dynamic";

import Hero from "../../components/home/Hero";
import CityContentSection from "../../components/city/CityContentSection";
import { businessConfig } from "../../lib/business";
import { cityContent } from "../../lib/cityContent";
import {
  createPageMetadata,
  ogImage,
  phoneNumber,
  siteName,
  siteUrl,
} from "../../lib/seo";
import { chennaiAreas } from "./_components/ChennaiAreas";

const Services = dynamic(() => import("../../components/home/Services"));
const Gallery = dynamic(() => import("../../components/home/Gallery"));
const Reviews = dynamic(() => import("../../components/home/Reviews"));
const ChennaiAreas = dynamic(() => import("./_components/ChennaiAreas"));
const FAQ = dynamic(() => import("../../components/home/FAQ"));
const CTA = dynamic(() => import("../../components/home/CTA"));

const content = cityContent["chennai"];

export const metadata: Metadata = createPageMetadata({
  title: content.title,
  description: content.description,
  path: "/chennai",
  keywords: [content.h1],
});

const localBusinessSchema = {
  ...getCityReviewSchema("chennai"),
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/chennai/#localbusiness`,
  name: siteName,
  url: `${siteUrl}/chennai/`,
  image: new URL(ogImage, siteUrl).toString(),
  telephone: phoneNumber,
  priceRange: businessConfig.priceRange,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressCountry: "IN",
  },
  openingHours: businessConfig.openingHours,
  description: content.description,
  areaServed: [
    { "@type": "City", name: "Chennai" },
    ...chennaiAreas
      .filter((area) => area.toLowerCase() !== "chennai")
      .map((area) => ({ "@type": "Place", name: area })),
  ],
};

export default function ChennaiPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Hero city="Chennai" heading={content.h1} />
      <Services city="Chennai" />
      <Gallery city="Chennai" />
      <Reviews city="Chennai" />
      <ChennaiAreas />
      <FAQ city="Chennai" faqs={content.faqs} />
      <CityContentSection slug="chennai" />
      <CTA city="Chennai" />
    </main>
  );
}
