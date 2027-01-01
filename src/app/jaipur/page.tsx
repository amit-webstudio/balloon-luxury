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
import { jaipurAreas } from "./areas";

const Services = dynamic(() => import("../../components/home/Services"));
const Gallery = dynamic(() => import("../../components/home/Gallery"));
const Reviews = dynamic(() => import("../../components/home/Reviews"));
const JaipurAreas = dynamic(() => import("./_components/JaipurAreas"));
const FAQ = dynamic(() => import("../../components/home/FAQ"));
const CTA = dynamic(() => import("../../components/home/CTA"));

const content = cityContent["jaipur"];

export const metadata: Metadata = createPageMetadata({
  title: content.title,
  description: content.description,
  path: "/jaipur",
  keywords: [content.h1],
});

const localBusinessSchema = {
  ...getCityReviewSchema("jaipur"),
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/jaipur/#localbusiness`,
  name: siteName,
  url: `${siteUrl}/jaipur/`,
  openingHours: businessConfig.openingHours,
  image: new URL(ogImage, siteUrl).toString(),
  telephone: phoneNumber,
  priceRange: businessConfig.priceRange,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jaipur",
    addressCountry: "IN",
  },
  description: content.description,
  areaServed: [
    { "@type": "City", name: "Jaipur" },
    ...Array.from(new Set(jaipurAreas))
      .filter((area) => area.toLowerCase() !== "jaipur")
      .map((area) => ({ "@type": "Place", name: area })),
  ],
};

export default function JaipurPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Hero city="Jaipur" heading={content.h1} />
      <Services city="Jaipur" />
      <Gallery city="Jaipur" />
      <CityLocalShowcase slug="jaipur" />
      <Reviews city="Jaipur" />
      <JaipurAreas />
      <FAQ city="Jaipur" faqs={content.faqs} />
      <CityContentSection slug="jaipur" />
      <CTA city="Jaipur" />
    </main>
  );
}
