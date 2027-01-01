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
import { udaipurAreas } from "./_components/UdaipurAreas";

const Services = dynamic(() => import("../../components/home/Services"));
const Gallery = dynamic(() => import("../../components/home/Gallery"));
const Reviews = dynamic(() => import("../../components/home/Reviews"));
const UdaipurAreas = dynamic(() => import("./_components/UdaipurAreas"));
const FAQ = dynamic(() => import("../../components/home/FAQ"));
const CTA = dynamic(() => import("../../components/home/CTA"));

const content = cityContent["udaipur"];

export const metadata: Metadata = createPageMetadata({
  title: content.title,
  description: content.description,
  path: "/udaipur",
  keywords: [content.h1],
});

const localBusinessSchema = {
  ...getCityReviewSchema("udaipur"),
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/udaipur/#localbusiness`,
  name: siteName,
  url: `${siteUrl}/udaipur/`,
  image: new URL(ogImage, siteUrl).toString(),
  telephone: phoneNumber,
  priceRange: businessConfig.priceRange,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Udaipur",
    addressCountry: "IN",
  },
  openingHours: businessConfig.openingHours,
  description: content.description,
  areaServed: [
    { "@type": "City", name: "Udaipur" },
    ...udaipurAreas
      .filter((area) => area.toLowerCase() !== "udaipur")
      .map((area) => ({ "@type": "Place", name: area })),
  ],
};

export default function UdaipurPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Hero city="Udaipur" heading={content.h1} />
      <Services city="Udaipur" />
      <Gallery city="Udaipur" />
      <Reviews city="Udaipur" />
      <UdaipurAreas />
      <FAQ city="Udaipur" faqs={content.faqs} />
      <CityContentSection slug="udaipur" />
      <CTA city="Udaipur" />
    </main>
  );
}
