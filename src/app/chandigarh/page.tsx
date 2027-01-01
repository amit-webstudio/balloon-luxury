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
import { chandigarhAreas } from "./areas";

const Services = dynamic(() => import("../../components/home/Services"));
const Gallery = dynamic(() => import("../../components/home/Gallery"));
const Reviews = dynamic(() => import("../../components/home/Reviews"));
const ChandigarhAreas = dynamic(() => import("./_components/ChandigarhAreas"));
const FAQ = dynamic(() => import("../../components/home/FAQ"));
const CTA = dynamic(() => import("../../components/home/CTA"));

const content = cityContent["chandigarh"];

export const metadata: Metadata = createPageMetadata({
  title: content.title,
  description: content.description,
  path: "/chandigarh",
  keywords: [content.h1],
});

const localBusinessSchema = {
  ...getCityReviewSchema("chandigarh"),
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/chandigarh/#localbusiness`,
  name: siteName,
  url: `${siteUrl}/chandigarh/`,
  image: new URL(ogImage, siteUrl).toString(),
  telephone: phoneNumber,
  priceRange: businessConfig.priceRange,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chandigarh",
    addressCountry: "IN",
  },
  openingHours: businessConfig.openingHours,
  description: content.description,
  areaServed: [
    { "@type": "City", name: "Chandigarh" },
    ...Array.from(new Set(["Mohali", "Panchkula", ...chandigarhAreas]))
      .filter((area) => area.toLowerCase() !== "chandigarh")
      .map((area) => ({ "@type": "Place", name: area })),
  ],
};

export default function ChandigarhPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Hero city="Chandigarh" heading={content.h1} />
      <Services city="Chandigarh" />
      <Gallery city="Chandigarh" />
      <Reviews city="Chandigarh" />
      <ChandigarhAreas />
      <FAQ city="Chandigarh" faqs={content.faqs} />
      <CityContentSection slug="chandigarh" />
      <CTA city="Chandigarh" />
    </main>
  );
}
