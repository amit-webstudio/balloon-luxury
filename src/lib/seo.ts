import { serviceBrief } from "./serviceBriefs";
import type { Metadata } from "next";
import { businessConfig, packagePrices } from "./business";

export const siteUrl = businessConfig.siteUrl;
export const siteName = businessConfig.siteName;
export const phoneNumber = businessConfig.phoneNumber;
export const ogImage = businessConfig.ogImage;
export const socialProfileUrls = [
  businessConfig.instagramUrl,
  businessConfig.facebookUrl,
].filter((url): url is string => Boolean(url));

export const existingCities = [
  { slug: "jaipur", name: "Jaipur" },
  { slug: "sikar", name: "Sikar" },
  { slug: "delhi-ncr", name: "Delhi NCR" },
  { slug: "gurgaon", name: "Gurgaon" },
  { slug: "mumbai", name: "Mumbai" },
  { slug: "ahmedabad", name: "Ahmedabad" },
  { slug: "chandigarh", name: "Chandigarh" },
  { slug: "bangalore", name: "Bangalore" },
  { slug: "hyderabad", name: "Hyderabad" },
  { slug: "udaipur", name: "Udaipur" },
  { slug: "noida", name: "Noida" },
  { slug: "pune", name: "Pune" },
  { slug: "chennai", name: "Chennai" },
  { slug: "kolkata", name: "Kolkata" },
] as const;

export const newCities = [
  { slug: "agra", name: "Agra" },
  { slug: "amritsar", name: "Amritsar" },
  { slug: "aurangabad", name: "Aurangabad" },
  { slug: "bhopal", name: "Bhopal" },
  { slug: "bhubaneswar", name: "Bhubaneswar" },
  { slug: "coimbatore", name: "Coimbatore" },
  { slug: "dehradun", name: "Dehradun" },
  { slug: "dhanbad", name: "Dhanbad" },
  { slug: "faridabad", name: "Faridabad" },
  { slug: "ghaziabad", name: "Ghaziabad" },
  { slug: "goa", name: "Goa" },
  { slug: "guwahati", name: "Guwahati" },
  { slug: "indore", name: "Indore" },
  { slug: "jamshedpur", name: "Jamshedpur" },
  { slug: "jodhpur", name: "Jodhpur" },
  { slug: "kanpur", name: "Kanpur" },
  { slug: "kochi", name: "Kochi" },
  { slug: "lucknow", name: "Lucknow" },
  { slug: "ludhiana", name: "Ludhiana" },
  { slug: "mangalore", name: "Mangalore" },
  { slug: "meerut", name: "Meerut" },
  { slug: "mysore", name: "Mysore" },
  { slug: "nagpur", name: "Nagpur" },
  { slug: "nashik", name: "Nashik" },
  { slug: "patna", name: "Patna" },
  { slug: "prayagraj", name: "Prayagraj" },
  { slug: "raipur", name: "Raipur" },
  { slug: "rajkot", name: "Rajkot" },
  { slug: "ranchi", name: "Ranchi" },
  { slug: "siliguri", name: "Siliguri" },
  { slug: "solapur", name: "Solapur" },
  { slug: "surat", name: "Surat" },
  { slug: "thiruvananthapuram", name: "Thiruvananthapuram" },
  { slug: "vadodara", name: "Vadodara" },
  { slug: "varanasi", name: "Varanasi" },
  { slug: "vijayawada", name: "Vijayawada" },
  { slug: "visakhapatnam", name: "Visakhapatnam" },
] as const;

export const cities = [...existingCities, ...newCities] as const;

export const supportedCities = cities;

export type SupportedCitySlug = (typeof supportedCities)[number]["slug"];

export function getSupportedCityName(slug: string) {
  return supportedCities.find((city) => city.slug === slug)?.name;
}

export function getSupportedCityStaticParams() {
  return supportedCities.map((city) => ({ city: city.slug }));
}

type PageMetadataInput = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
};

export function createPageMetadata({
  title: inputTitle,
  description,
  path = "/",
  keywords = [],
}: PageMetadataInput): Metadata {
  const route = path.match(/^\/([^/]+)\/services\/([^/]+)\/?$/);
  const brief = route && serviceBrief(route[1], route[2]);
  if (brief) {
    inputTitle = brief.title;
    description = `${brief.title} from Rs ${packagePrices.silver}. ${brief.question} Compare three packages.`;
    keywords = [brief.title];
  }
  const title = inputTitle.includes("Event Wala Dost") ? inputTitle : `${inputTitle} | Event Wala Dost`;
  const canonicalPath = path === "/" ? "/" : `/${path.replace(/^\/|\/$/g, "")}/`;
  const url = new URL(canonicalPath, siteUrl).toString();

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      images: [
        {
          url: ogImage,
          width: 1672,
          height: 941,
          alt: `${siteName} luxury balloon decoration setup`,
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function createCityMetadata(city: string, slug: string): Metadata {
  return createPageMetadata({
    title: `Balloon Decoration in ${city} | Birthday & Anniversary Decoration ${city}`,
    description: `Book premium balloon decoration services in ${city} for birthdays, anniversaries, baby showers, romantic room decoration and surprise celebrations.`,
    path: `/${slug}`,
    keywords: [
      `Balloon Decoration ${city}`,
      `Birthday Decoration ${city}`,
      `Anniversary Decoration ${city}`,
      `Room Decoration ${city}`,
      `Baby Shower Decoration ${city}`,
    ],
  });
}

export const brandOrganization = {
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: siteName,
  url: `${siteUrl}/`,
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
