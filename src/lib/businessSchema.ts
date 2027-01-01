import { businessConfig } from "./business";
import { getHomepageReviews } from "./reviews";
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
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: businessConfig.rating,
    reviewCount: getHomepageReviews().length,
    bestRating: 5,
  },
};

export const localBusinessSchema = {
  parentOrganization: brandOrganization,
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteName,
  description:
    "Luxury balloon decoration services for birthdays, anniversaries, baby showers, proposals and surprise celebrations across supported Event Wala Dost cities.",
  url: `${siteUrl}/`,
  openingHours: businessConfig.openingHours,
  image: new URL(ogImage, siteUrl).toString(),
  telephone: phoneNumber,
  priceRange: businessConfig.priceRange,
  areaServed: supportedCities.map((city) => ({
    "@type": "City",
    name: city.name,
  })),
  ...(socialProfileUrls.length > 0 ? { sameAs: socialProfileUrls } : {}),
};
