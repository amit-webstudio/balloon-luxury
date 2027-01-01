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
import { mumbaiAreas } from "./_components/MumbaiAreas";

const Services = dynamic(() => import("../../components/home/Services"));
const Gallery = dynamic(() => import("../../components/home/Gallery"));
const Reviews = dynamic(() => import("../../components/home/Reviews"));
const MumbaiAreas = dynamic(() => import("./_components/MumbaiAreas"));
const FAQ = dynamic(() => import("../../components/home/FAQ"));
const CTA = dynamic(() => import("../../components/home/CTA"));

const content = cityContent["mumbai"];

export const metadata: Metadata = createPageMetadata({
  title: content.title,
  description: content.description,
  path: "/mumbai",
  keywords: [content.h1],
});

const localBusinessSchema = {
  ...getCityReviewSchema("mumbai"),
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/mumbai/#localbusiness`,
  name: siteName,
  url: `${siteUrl}/mumbai/`,
  image: new URL(ogImage, siteUrl).toString(),
  telephone: phoneNumber,
  priceRange: businessConfig.priceRange,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mumbai",
    addressCountry: "IN",
  },
  openingHours: businessConfig.openingHours,
  description: content.description,
  areaServed: [
    { "@type": "City", name: "Mumbai" },
    ...mumbaiAreas
      .filter((area) => area.toLowerCase() !== "mumbai")
      .map((area) => ({ "@type": "Place", name: area })),
  ],
};

export default function MumbaiPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Hero city="Mumbai" heading={content.h1} />
      <Services city="Mumbai" />
      <Gallery city="Mumbai" />
      <Reviews city="Mumbai" />
      <MumbaiAreas />
      <FAQ city="Mumbai" faqs={content.faqs} />
      <CityContentSection slug="mumbai" />
      <CTA city="Mumbai" />
    </main>
  );
}
