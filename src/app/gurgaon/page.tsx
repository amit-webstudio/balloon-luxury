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
import { gurgaonAreas } from "./_components/GurgaonAreas";

const Services = dynamic(() => import("../../components/home/Services"));
const Gallery = dynamic(() => import("../../components/home/Gallery"));
const Reviews = dynamic(() => import("../../components/home/Reviews"));
const GurgaonAreas = dynamic(() => import("./_components/GurgaonAreas"));
const FAQ = dynamic(() => import("../../components/home/FAQ"));
const CTA = dynamic(() => import("../../components/home/CTA"));

const content = cityContent["gurgaon"];

export const metadata: Metadata = createPageMetadata({
  title: content.title,
  description: content.description,
  path: "/gurgaon",
  keywords: [content.h1],
});

const localBusinessSchema = {
  ...getCityReviewSchema("gurgaon"),
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/gurgaon/#localbusiness`,
  name: siteName,
  url: `${siteUrl}/gurgaon/`,
  image: new URL(ogImage, siteUrl).toString(),
  telephone: phoneNumber,
  priceRange: businessConfig.priceRange,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gurgaon",
    addressCountry: "IN",
  },
  openingHours: businessConfig.openingHours,
  description: content.description,
  areaServed: [
    { "@type": "City", name: "Gurgaon" },
    ...gurgaonAreas
      .filter((area) => area.toLowerCase() !== "gurgaon")
      .map((area) => ({ "@type": "Place", name: area })),
  ],
};

export default function GurgaonPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Hero city="Gurgaon" heading={content.h1} />
      <Services city="Gurgaon" />
      <Gallery city="Gurgaon" />
      <Reviews city="Gurgaon" />
      <GurgaonAreas />
      <FAQ city="Gurgaon" faqs={content.faqs} />
      <CityContentSection slug="gurgaon" />
      <CTA city="Gurgaon" />
    </main>
  );
}
