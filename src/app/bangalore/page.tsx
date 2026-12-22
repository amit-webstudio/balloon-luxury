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

const Services = dynamic(() => import("../../components/home/Services"));
const Gallery = dynamic(() => import("../../components/home/Gallery"));
const Reviews = dynamic(() => import("../../components/home/Reviews"));
const BangaloreAreas = dynamic(() => import("./_components/BangaloreAreas"));
const FAQ = dynamic(() => import("../../components/home/FAQ"));
const CTA = dynamic(() => import("../../components/home/CTA"));

const content = cityContent["bangalore"];

export const metadata: Metadata = createPageMetadata({
  title: content.title,
  description: content.description,
  path: "/bangalore",
  keywords: [
    "Balloon Decoration in Bangalore",
    "Birthday Decoration Bangalore",
    "Anniversary Decoration Bangalore",
    "Baby Shower Decoration Bangalore",
    "Room Decoration Bangalore",
  ],
});

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/bangalore#localbusiness`,
  name: siteName,
  url: `${siteUrl}/bangalore`,
  image: new URL(ogImage, siteUrl).toString(),
  telephone: phoneNumber,
  priceRange: businessConfig.priceRange,
  description: content.description,
  areaServed: [{ "@type": "City", name: "Bangalore" }],
};

export default function BangalorePage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Hero city="Bangalore" heading={content.h1} />
      <Services city="Bangalore" />
      <Gallery city="Bangalore" />
      <Reviews city="Bangalore" />
      <BangaloreAreas />
      <FAQ city="Bangalore" faqs={content.faqs} />
      <CityContentSection slug="bangalore" />
      <CTA city="Bangalore" />
    </main>
  );
}
