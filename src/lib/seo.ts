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

const shortServiceTitles: Partial<Record<string, string>> = {
  "/thiruvananthapuram/services/corporate-events":
    "Corporate Events in Thiruvananthapuram",
  "/thiruvananthapuram/services/custom-theme-decoration":
    "Custom Theme Decor in Thiruvananthapuram",
  "/thiruvananthapuram/services/anniversary-decoration":
    "Anniversary Decor in Thiruvananthapuram",
  "/thiruvananthapuram/services/baby-shower-decoration":
    "Baby Shower Decor in Thiruvananthapuram",
  "/visakhapatnam/services/corporate-events":
    "Corporate Events in Visakhapatnam",
};

const serviceOgImages: Record<string, string> = {
  "birthday-decoration": "/images/og/birthday-decoration.jpg",
  "anniversary-decoration": "/images/og/anniversary-decoration.jpg",
  "baby-shower-decoration": "/images/og/baby-shower-decoration.jpg",
  "wedding-decoration": "/images/og/wedding-decoration.jpg",
  "car-decoration": "/images/og/car-decoration.jpg",
  "room-decoration": "/images/og/room-decoration.jpg",
  "corporate-events": "/images/og/corporate-events.jpg",
  "custom-theme-decoration": "/images/og/custom-theme-decoration.jpg",
};

export function getOgImagePath(path = "/"): string {
  const match = path.match(/^(?:\/[^/]+)?\/services\/([^/]+)\/?$/);
  if (match && serviceOgImages[match[1]]) {
    return serviceOgImages[match[1]];
  }
  return ogImage;
}

function fitCityServiceDescription(title: string, question: string, cityName: string) {
  const base = `${title} from Rs ${packagePrices.silver}. ${question}`;
  const candidates = [
    `${base} Compare Silver, Gold & Luxury packages with daily setup in ${cityName}.`,
    `${base} Compare Silver, Gold & Luxury setups in ${cityName}.`,
    `${base} Compare Silver, Gold & Luxury packages.`,
    `${base} Compare three packages.`,
  ];
  const perfect = candidates.find((text) => text.length >= 135 && text.length <= 155);
  if (perfect) return perfect;
  if (candidates[0].length < 135) {
    return `${candidates[0]} Call ${businessConfig.phoneDisplay.replace("+91 ", "")} to book.`.slice(0, 155);
  }
  const clipped = candidates[candidates.length - 1].slice(0, 155);
  const lastSpace = clipped.lastIndexOf(" ");
  return lastSpace > 120 ? `${clipped.slice(0, lastSpace).replace(/[,.;:!?-]+$/, "")}.` : clipped;
}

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
    const cityName = getSupportedCityName(route[1]) ?? route[1];
    description = fitCityServiceDescription(brief.title, brief.question, cityName);
    keywords = [brief.title];
  }
  const normalizedKey = path === "/" ? "/" : `/${path.replace(/^\/|\/$/g, "")}`;
  inputTitle = shortServiceTitles[normalizedKey] ?? inputTitle;
  const title = inputTitle.includes("Event Wala Dost") ? inputTitle : `${inputTitle} | Event Wala Dost`;
  const canonicalPath = path === "/" ? "/" : `/${path.replace(/^\/|\/$/g, "")}/`;
  const url = new URL(canonicalPath, siteUrl).toString();
  const absoluteOgImage = new URL(getOgImagePath(canonicalPath), siteUrl).toString();

  return {
    title: {
      absolute: title,
    },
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
          url: absoluteOgImage,
          width: 1200,
          height: 630,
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
      images: [absoluteOgImage],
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
