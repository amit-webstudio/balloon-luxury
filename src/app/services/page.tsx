import ServiceDirectory from "./ServiceDirectory";
import type { Metadata } from "next";
import Services from "../../components/home/Services";
import { createPageMetadata } from "../../lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Decoration Services | Event Wala Dost",
  description:
    "Compare eight decoration services from Event Wala Dost, starting at Rs 1,999. Choose a setup for your home, car, office or wedding venue.",
  path: "/services",
  keywords: ["decoration services"],
});

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white text-black">
      <Services headingTag="h1" />
      <ServiceDirectory />
    </main>
  );
}
