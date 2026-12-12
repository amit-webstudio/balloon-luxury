import type { Metadata } from "next";
import Services from "../../components/home/Services";
import { createPageMetadata } from "../../lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Decoration Services | Event Wala Dost",
  description:
    "Explore Event Wala Dost decoration services for birthdays, anniversaries, baby showers, room decoration, car surprises, weddings, corporate events and custom themes.",
  path: "/services",
  keywords: [
    "decoration services",
    "balloon decoration services",
    "birthday decoration services",
    "anniversary decoration services",
    "baby shower decoration services",
    "room decoration services",
  ],
});

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white text-black">
      <Services />
    </main>
  );
}
