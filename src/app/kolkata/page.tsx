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
const KolkataAreas = dynamic(() => import("./_components/KolkataAreas"));
const FAQ = dynamic(() => import("../../components/home/FAQ"));
const CTA = dynamic(() => import("../../components/home/CTA"));

const content = cityContent["kolkata"];

export const metadata: Metadata = createPageMetadata({
  title: content.title,
  description: content.description,
  path: "/kolkata",
  keywords: [
    "Balloon Decoration in Kolkata",
    "Birthday Decoration Kolkata",
    "Anniversary Decoration Kolkata",
    "Baby Shower Decoration Kolkata",
    "Room Decoration Kolkata",
  ],
});

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/kolkata#localbusiness`,
  name: siteName,
  url: `${siteUrl}/kolkata`,
  image: new URL(ogImage, siteUrl).toString(),
  telephone: phoneNumber,
  priceRange: businessConfig.priceRange,
  description: content.description,
  areaServed: [{ "@type": "City", name: "Kolkata" }],
};

export default function KolkataPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Hero city="Kolkata" heading={content.h1} />
      <Services city="Kolkata" />
      <Gallery city="Kolkata" />
      <Reviews city="Kolkata" />
      <KolkataAreas />
      <FAQ city="Kolkata" faqs={content.faqs} />
      <CityContentSection slug="kolkata" />
      <CTA city="Kolkata" />
    </main>
  );
}
