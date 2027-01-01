import ServiceDirectory from "../ServiceDirectory";
import type { Metadata } from "next";
import CarDecorationPage from "../../../components/services/CarDecorationPage";
import { createPageMetadata } from "../../../lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Car Boot & Car Decoration | Event Wala Dost",
  description:
    "Book car boot and car surprise decoration for birthdays, anniversaries and proposals with balloons, lights, flowers and custom themes from Rs 1,999.",
  path: "/services/car-decoration",
  keywords: [
    "car boot decoration",
    "car decoration",
    "birthday car decoration",
    "anniversary car decoration",
    "proposal car decoration",
    "romantic car surprise",
    "car boot surprise decoration",
  ],
});

export default function Page() {
  return (
    <CarDecorationPage>
      <ServiceDirectory service="car-decoration" />
    </CarDecorationPage>
  );
}
