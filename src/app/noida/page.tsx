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
import { noidaAreas } from "./_components/NoidaAreas";

const Services = dynamic(() => import("../../components/home/Services"));
const Gallery = dynamic(() => import("../../components/home/Gallery"));
const Reviews = dynamic(() => import("../../components/home/Reviews"));
const NoidaAreas = dynamic(() => import("./_components/NoidaAreas"));
const FAQ = dynamic(() => import("../../components/home/FAQ"));
const CTA = dynamic(() => import("../../components/home/CTA"));

const content = cityContent["noida"];

export const metadata: Metadata = createPageMetadata({
  title: content.title,
  description: content.description,
  path: "/noida",
  keywords: [content.h1],
});

const localBusinessSchema = {
  ...getCityReviewSchema("noida"),
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/noida/#localbusiness`,
  name: siteName,
  url: `${siteUrl}/noida/`,
  image: new URL(ogImage, siteUrl).toString(),
  telephone: phoneNumber,
  priceRange: businessConfig.priceRange,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Noida",
    addressCountry: "IN",
  },
  openingHours: businessConfig.openingHours,
  description: content.description,
  areaServed: [
    { "@type": "City", name: "Noida" },
    ...noidaAreas
      .filter((area) => area.toLowerCase() !== "noida")
      .map((area) => ({ "@type": "Place", name: area })),
  ],
};

export default function NoidaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Hero city="Noida" heading={content.h1} />
      <Services city="Noida" />
      <Gallery city="Noida" />
      <Reviews city="Noida" />
      <NoidaAreas />
      <FAQ city="Noida" faqs={content.faqs} />
      <CityContentSection slug="noida" />
      <CTA city="Noida" />
    </main>
  );
}
