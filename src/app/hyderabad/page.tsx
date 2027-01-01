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
import { hyderabadAreas } from "./_components/HyderabadAreas";

const Services = dynamic(() => import("../../components/home/Services"));
const Gallery = dynamic(() => import("../../components/home/Gallery"));
const Reviews = dynamic(() => import("../../components/home/Reviews"));
const HyderabadAreas = dynamic(() => import("./_components/HyderabadAreas"));
const FAQ = dynamic(() => import("../../components/home/FAQ"));
const CTA = dynamic(() => import("../../components/home/CTA"));

const content = cityContent["hyderabad"];

export const metadata: Metadata = createPageMetadata({
  title: content.title,
  description: content.description,
  path: "/hyderabad",
  keywords: [content.h1],
});

const localBusinessSchema = {
  ...getCityReviewSchema("hyderabad"),
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/hyderabad/#localbusiness`,
  name: siteName,
  url: `${siteUrl}/hyderabad/`,
  image: new URL(ogImage, siteUrl).toString(),
  telephone: phoneNumber,
  priceRange: businessConfig.priceRange,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressCountry: "IN",
  },
  openingHours: businessConfig.openingHours,
  description: content.description,
  areaServed: [
    { "@type": "City", name: "Hyderabad" },
    ...hyderabadAreas
      .filter((area) => area.toLowerCase() !== "hyderabad")
      .map((area) => ({ "@type": "Place", name: area })),
  ],
};

export default function HyderabadPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Hero city="Hyderabad" heading={content.h1} />
      <Services city="Hyderabad" />
      <Gallery city="Hyderabad" />
      <Reviews city="Hyderabad" />
      <HyderabadAreas />
      <FAQ city="Hyderabad" faqs={content.faqs} />
      <CityContentSection slug="hyderabad" />
      <CTA city="Hyderabad" />
    </main>
  );
}
