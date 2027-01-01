import { businessConfig } from "./business";
import {
  ogImage,
  phoneNumber,
  siteName,
  siteUrl,
  socialProfileUrls,
  supportedCities,
} from "./seo";

export const brandOrganizationBase = {
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: siteName,
  url: `${siteUrl}/`,
};

export const brandOrganization = {
  ...brandOrganizationBase,
};

export const localBusinessSchema = {
  parentOrganization: brandOrganization,
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#localbusiness`,
  name: siteName,
  description:
    "Luxury balloon decoration services for birthdays, anniversaries, baby showers, proposals and surprise celebrations across supported Event Wala Dost cities.",
  url: `${siteUrl}/`,
  openingHours: businessConfig.openingHours,
  image: new URL(ogImage, siteUrl).toString(),
  telephone: phoneNumber,
  priceRange: businessConfig.priceRange,
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  areaServed: supportedCities.map((city) => ({
    "@type": "City",
    name: city.name,
  })),
  ...(socialProfileUrls.length > 0 ? { sameAs: socialProfileUrls } : {}),
};
