import ServiceDirectory from "../ServiceDirectory";
import type { Metadata } from "next";
import BirthdayDecorationPage from "../../../components/services/BirthdayDecorationPage";
import { createPageMetadata } from "../../../lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Birthday Decoration | Balloon Setups",
  description:
    "Book birthday decoration for kids, first birthdays and surprise home parties with balloon arches, custom backdrops, lights and cake tables from Rs 1,999.",
  path: "/services/birthday-decoration",
  keywords: [
    "birthday decoration",
    "balloon decoration",
    "kids birthday decoration",
    "first birthday decoration",
    "surprise birthday decoration",
    "home decoration",
  ],
});

export default function Page() {
  return (
    <BirthdayDecorationPage>
      <ServiceDirectory service="birthday-decoration" />
    </BirthdayDecorationPage>
  );
}
