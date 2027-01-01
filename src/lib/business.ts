const withFallback = (value: string | undefined, fallback: string) =>
  value?.trim() || fallback;

const optionalPublicValue = (value: string | undefined) => {
  const trimmed = value?.trim() ?? "";
  return trimmed.length > 0 ? trimmed : undefined;
};

const siteUrl = "https://eventwaladost.com";
const phoneNumber = withFallback(
  process.env.NEXT_PUBLIC_BUSINESS_PHONE,
  "+919602060414"
);
const phoneDisplay = withFallback(
  process.env.NEXT_PUBLIC_BUSINESS_PHONE_DISPLAY,
  "+91 9602060414"
);
const whatsappNumber = withFallback(
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  phoneNumber.replace(/\D/g, "")
).replace(/\D/g, "");

export const businessConfig = {
  rating: 4.8,
  siteName: withFallback(process.env.NEXT_PUBLIC_SITE_NAME, "Event Wala Dost"),
  siteUrl,
  phoneNumber,
  phoneDisplay,
  telHref: `tel:${phoneNumber}`,
  whatsappNumber,
  whatsappBaseUrl: `https://wa.me/${whatsappNumber}`,
  ogImage: withFallback(process.env.NEXT_PUBLIC_OG_IMAGE, "/images/og/default.jpg"),
  priceRange: "INR 1,999-9,999+",
  availabilityLabel: "Daily 09:00-23:00",
  openingHours: "Mo-Su 09:00-23:00",
  instagramUrl: optionalPublicValue(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
  facebookUrl: optionalPublicValue(process.env.NEXT_PUBLIC_FACEBOOK_URL),
  analytics: {
    gaId: optionalPublicValue(process.env.NEXT_PUBLIC_GA_ID),
    gtmId: optionalPublicValue(process.env.NEXT_PUBLIC_GTM_ID),
    metaPixelId: optionalPublicValue(process.env.NEXT_PUBLIC_META_PIXEL_ID),
  },
} as const;

export const packagePrices = { silver: "1,999", gold: "4,999", luxury: "9,999+" } as const;

export const cityRatings: Record<string, number> = {
  jaipur: 4.8,
  sikar: 4.6,
  "delhi-ncr": 4.7,
  gurgaon: 4.6,
  mumbai: 4.7,
  ahmedabad: 4.8,
  chandigarh: 4.7,
  bangalore: 4.9,
  hyderabad: 4.5,
  udaipur: 4.9,
  noida: 4.5,
  pune: 4.8,
  chennai: 4.6,
  kolkata: 4.8,
};

export function getDisplayRating(city?: string) {
  if (!city || city === "India") return businessConfig.rating;
  const key = city.trim().toLowerCase().replace(/\s+/g, "-");
  return cityRatings[key] ?? businessConfig.rating;
}

export function getHeroStats(city?: string) {
  const rating = getDisplayRating(city);
  return [
    { icon: "⭐", label: `${rating.toFixed(1)} Rating` },
    { icon: "👥", label: "2 Lakh+ Happy Customers" },
    { icon: "⚡", label: "Same Day Setup" },
  ];
}
