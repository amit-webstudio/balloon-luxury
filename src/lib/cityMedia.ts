import { cities } from "./seo";

export type CitySlug = (typeof cities)[number]["slug"];

export type MediaImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  mobileSrc?: string;
};

export type ServiceMediaItem = {
  slug: string;
  title: string;
  cityTitle: string;
  description: string;
  image: string;
  alt: string;
};

export type ServiceImageOverride = {
  slug: string;
  image?: MediaImage;
};

export type ServiceGalleryOverride = {
  slug: string;
  images: readonly MediaImage[];
};

export type GalleryMediaItem = MediaImage;

export type CityMediaConfig = {
  hero?: MediaImage;
  serviceCards?: readonly ServiceImageOverride[];
  gallery?: readonly GalleryMediaItem[];
  serviceHeroes?: readonly ServiceImageOverride[];
  serviceGalleries?: readonly ServiceGalleryOverride[];
};

const PLACEHOLDER_IMAGE = "/images/placeholder.svg";
const HOME_HERO_IMAGE = "/images/hero/home-hero-premium-balloon-decoration-desktop.webp";
const HOME_HERO_MOBILE_IMAGE = "/images/hero/home-hero-premium-balloon-decoration-mobile.webp";

const configuredCityImages: Partial<Record<CitySlug, string>> = {
  jaipur: "/images/cities/jaipur-balloon-decoration.webp",
  ahmedabad: "/images/cities/ahmedabad-balloon-decoration.webp",
  chandigarh: "/images/cities/chandigarh-balloon-decoration.webp",
  sikar: "/images/cities/sikar-balloon-decoration.webp",
  "delhi-ncr": "/images/cities/delhi-ncr-balloon-decoration.webp",
  gurgaon: "/images/cities/gurgaon-balloon-decoration.webp",
  mumbai: "/images/cities/mumbai-balloon-decoration.webp",
  bangalore: "/images/cities/bangalore-balloon-decoration.webp",
  hyderabad: "/images/cities/hyderabad-balloon-decoration.webp",
  pune: "/images/cities/pune-balloon-decoration.webp",
  chennai: "/images/cities/chennai-balloon-decoration.webp",
  kolkata: "/images/cities/kolkata-balloon-decoration.webp",
  noida: "/images/cities/noida-balloon-decoration.webp",
  udaipur: "/images/cities/udaipur-balloon-decoration.webp",
  agra: "/images/blog/ewd-blog-backdrop-03.webp",
  amritsar: "/images/blog/ewd-blog-backdrop-04.webp",
  aurangabad: "/images/blog/ewd-blog-backdrop-01.webp",
  bhopal: "/images/blog/ewd-blog-backdrop-02.webp",
  bhubaneswar: "/images/blog/ewd-blog-home-02.webp",
  coimbatore: "/images/blog/ewd-blog-home-03.webp",
  dehradun: "/images/blog/ewd-blog-backdrop-05.webp",
  dhanbad: "/images/blog/ewd-blog-backdrop-06.webp",
  faridabad: "/images/blog/ewd-blog-backdrop-07.webp",
  ghaziabad: "/images/blog/ewd-blog-backdrop-03.webp",
  goa: "/images/blog/ewd-blog-backdrop-04.webp",
  guwahati: "/images/blog/ewd-blog-backdrop-01.webp",
  indore: "/images/blog/ewd-blog-backdrop-02.webp",
  jamshedpur: "/images/blog/ewd-blog-home-02.webp",
  jodhpur: "/images/blog/ewd-blog-home-03.webp",
  kanpur: "/images/blog/ewd-blog-backdrop-05.webp",
  kochi: "/images/blog/ewd-blog-backdrop-06.webp",
  lucknow: "/images/blog/ewd-blog-backdrop-07.webp",
  ludhiana: "/images/blog/ewd-blog-backdrop-03.webp",
  mangalore: "/images/blog/ewd-blog-backdrop-04.webp",
  meerut: "/images/blog/ewd-blog-backdrop-01.webp",
  mysore: "/images/blog/ewd-blog-backdrop-02.webp",
  nagpur: "/images/blog/ewd-blog-home-02.webp",
  nashik: "/images/blog/ewd-blog-home-03.webp",
  patna: "/images/blog/ewd-blog-backdrop-05.webp",
  prayagraj: "/images/blog/ewd-blog-backdrop-06.webp",
  raipur: "/images/blog/ewd-blog-backdrop-07.webp",
  rajkot: "/images/blog/ewd-blog-backdrop-03.webp",
  ranchi: "/images/blog/ewd-blog-backdrop-04.webp",
  siliguri: "/images/blog/ewd-blog-backdrop-01.webp",
  solapur: "/images/blog/ewd-blog-backdrop-02.webp",
  surat: "/images/blog/ewd-blog-home-02.webp",
  thiruvananthapuram: "/images/blog/ewd-blog-home-03.webp",
  vadodara: "/images/blog/ewd-blog-backdrop-05.webp",
  varanasi: "/images/blog/ewd-blog-backdrop-06.webp",
  vijayawada: "/images/blog/ewd-blog-backdrop-07.webp",
  visakhapatnam: "/images/blog/ewd-blog-backdrop-03.webp",
};

// Keep city mappings intact while publishing only available city cards.
const availableCityCards = new Set(["jaipur", "mumbai", "chennai", "kolkata", "udaipur"]);
const availableSliderCityCards = new Set([
  ...availableCityCards,
  "delhi-ncr",
  "gurgaon",
  "ahmedabad",
  "chandigarh",
  "bangalore",
  "hyderabad",
]);
const cityCardImages = Object.fromEntries(
  Object.entries(configuredCityImages).filter(([slug, path]) =>
    !path.startsWith("/images/cities/") || availableCityCards.has(slug),
  ),
);

const serviceCardImages: Record<string, string> = {
  "birthday-decoration":
    "/images/blog/ewd-blog-birthday-01.webp",
  "anniversary-decoration":
    "/images/blog/ewd-blog-anniversary-01.webp",
  "baby-shower-decoration":
    "/images/blog/ewd-blog-baby-shower-01.webp",
  "room-decoration": "/images/blog/ewd-blog-romantic-room-01.webp",
  "wedding-decoration": "/images/blog/ewd-blog-wedding-08.webp",
  "car-decoration": "/images/blog/ewd-blog-car-01.webp",
  "corporate-events": PLACEHOLDER_IMAGE,
  "custom-theme-decoration":
    "/images/blog/ewd-blog-backdrop-05.webp",
};

// These shared replacements must not introduce photos on frozen pages.
const reusedImages = new Set(Object.values(serviceCardImages));

function localizeGalleryAlt(citySlug: string | undefined, image: MediaImage): MediaImage {
  if (!citySlug || citySlug === "ahmedabad" || !image.alt.trim()) return image;
  const cityName = cities.find((c) => c.slug === citySlug)?.name;
  if (!cityName || image.alt.toLowerCase().includes(cityName.toLowerCase())) return image;
  return { ...image, alt: `${image.alt.replace(/\.$/, "")} in ${cityName}` };
}
function visibleMedia(citySlug: string | undefined, image: MediaImage): MediaImage {
  return citySlug === "ahmedabad" && reusedImages.has(image.src)
    ? { src: PLACEHOLDER_IMAGE, alt: "" }
    : image;
}

const birthdayServiceFallback =
  serviceCardImages["birthday-decoration"] ?? PLACEHOLDER_IMAGE;

function getServiceImagePath(serviceSlug: string) {
  return serviceCardImages[serviceSlug] ?? birthdayServiceFallback;
}

const defaultServiceCards = [
  {
    slug: "birthday-decoration",
    title: "Birthday Decoration",
    cityTitle: "Birthday Decoration",
    description:
      "Beautiful balloon decoration for kids birthdays, first birthdays, surprise birthdays, terrace parties and home celebrations.",
    image: getServiceImagePath("birthday-decoration"),
    alt: "Premium birthday balloon decoration setup",
  },
  {
    slug: "anniversary-decoration",
    title: "Anniversary & Romantic Decor",
    cityTitle: "Anniversary Decoration",
    description:
      "Romantic balloon setups with candles, flowers, lights and soft themes for anniversaries, proposals and couple surprises.",
    image: getServiceImagePath("anniversary-decoration"),
    alt: "Romantic anniversary balloon decoration setup",
  },
  {
    slug: "baby-shower-decoration",
    title: "Baby Shower & Welcome Baby",
    cityTitle: "Baby Shower Decoration",
    description:
      "Cute pastel balloon decorations for baby shower, welcome baby, naming ceremony and family celebrations.",
    image: getServiceImagePath("baby-shower-decoration"),
    alt: "Pastel baby shower balloon decoration setup",
  },
  {
    slug: "wedding-decoration",
    title: "Wedding & Engagement Decor",
    cityTitle: "Wedding Decoration",
    description:
      "Premium stage, entrance and backdrop decoration for engagement, haldi, mehndi, sangeet and wedding celebrations.",
    image: getServiceImagePath("wedding-decoration"),
    alt: "Wedding and engagement decoration setup",
  },
  {
    slug: "car-decoration",
    title: "Car Boot & Car Decoration",
    cityTitle: "Car Decoration",
    description:
      "Surprise car boot and car decoration with balloons, lights, flowers and theme props for birthdays, anniversaries and proposals.",
    image: getServiceImagePath("car-decoration"),
    alt: "Car boot surprise decoration with balloons",
  },
  {
    slug: "room-decoration",
    title: "Room & Hotel Decoration",
    cityTitle: "Room Decoration",
    description:
      "Romantic room and hotel decoration with balloons, rose petals, candles and fairy lights for special surprises.",
    image: getServiceImagePath("room-decoration"),
    alt: "Room and hotel decoration setup",
  },
  {
    slug: "corporate-events",
    title: "Corporate & Office Events",
    cityTitle: "Corporate Event Decoration",
    description:
      "Clean and classy decoration for office parties, product launches, farewell parties, annual days and brand events.",
    image: getServiceImagePath("corporate-events"),
    alt: "",
  },
  {
    slug: "custom-theme-decoration",
    title: "Custom Theme Decoration",
    cityTitle: "Custom Theme Decoration",
    description:
      "Share your Pinterest or reference photo on WhatsApp and we will create a custom decoration theme according to your budget.",
    image: getServiceImagePath("custom-theme-decoration"),
    alt: "Custom theme balloon decoration setup",
  },
] as const satisfies readonly ServiceMediaItem[];

const homeGallery = [
  ...defaultServiceCards
    .filter((service) => service.image !== PLACEHOLDER_IMAGE)
    .map((service) => ({
      src: service.image,
      alt: service.alt,
    })),
  ...Object.entries(cityCardImages)
    .filter(([, src]) => !src?.startsWith("/images/cities/"))
    .map(([citySlug, src]) => ({
      src: src ?? PLACEHOLDER_IMAGE,
      alt: `Balloon decoration services in ${citySlug
        .replace(/-/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase())}`,
    })),
] as const satisfies readonly GalleryMediaItem[];

const defaultServiceHeroes = defaultServiceCards.map((service) => ({
  slug: service.slug,
  image: {
    src: service.image,
    alt: service.alt,
  },
})) as readonly ServiceImageOverride[];

export const legacyRemoteServiceGalleries = [
  {
    slug: "birthday-decoration",
    images: [
      {
        src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1200&auto=format&fit=crop",
        alt: "Birthday balloon decoration with colorful balloons",
      },
      {
        src: "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1200&auto=format&fit=crop",
        alt: "Kids birthday decoration with party balloons",
      },
      {
        src: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=1200&auto=format&fit=crop",
        alt: "Birthday party balloon styling",
      },
      {
        src: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1200&auto=format&fit=crop",
        alt: "Premium birthday celebration decor",
      },
      {
        src: "https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=1200&auto=format&fit=crop",
        alt: "Pastel birthday decoration setup",
      },
      {
        src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop",
        alt: "Birthday party venue decoration",
      },
    ],
  },
  {
    slug: "anniversary-decoration",
    images: [
      {
        src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop",
        alt: "Anniversary decoration with romantic lights",
      },
      {
        src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1200&auto=format&fit=crop",
        alt: "Proposal decoration for couple surprise",
      },
      {
        src: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
        alt: "Romantic candle and flower decoration",
      },
      {
        src: "https://images.unsplash.com/photo-1529563021893-cc83c992d75d?q=80&w=1200&auto=format&fit=crop",
        alt: "Candlelight romantic decoration setup",
      },
      {
        src: "https://images.unsplash.com/photo-1521783988139-89397d761dce?q=80&w=1200&auto=format&fit=crop",
        alt: "Romantic hotel room decoration",
      },
      {
        src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
        alt: "Hotel room romantic surprise decor",
      },
    ],
  },
  {
    slug: "baby-shower-decoration",
    images: [
      {
        src: "https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=1200&auto=format&fit=crop",
        alt: "Pastel baby shower decoration setup",
      },
      {
        src: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=1200&auto=format&fit=crop",
        alt: "Welcome baby decoration with soft balloons",
      },
      {
        src: "https://images.unsplash.com/photo-1522771930-78848d9293e8?q=80&w=1200&auto=format&fit=crop",
        alt: "Baby shower table styling with balloons",
      },
      {
        src: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=1200&auto=format&fit=crop",
        alt: "Family baby celebration decoration",
      },
      {
        src: "https://images.unsplash.com/photo-1525268771113-32d9e9021a97?q=80&w=1200&auto=format&fit=crop",
        alt: "Baby welcome celebration decor",
      },
      {
        src: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=1200&auto=format&fit=crop",
        alt: "Cute pastel baby shower backdrop",
      },
    ],
  },
  {
    slug: "wedding-decoration",
    images: [
      {
        src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1200&auto=format&fit=crop",
        alt: "Wedding stage decoration with flowers",
      },
      {
        src: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?q=80&w=1200&auto=format&fit=crop",
        alt: "Engagement decoration with warm lights",
      },
      {
        src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1200&auto=format&fit=crop",
        alt: "Premium wedding celebration venue decor",
      },
      {
        src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1200&auto=format&fit=crop",
        alt: "Banquet hall event decoration setup",
      },
      {
        src: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?q=80&w=1200&auto=format&fit=crop",
        alt: "Wedding entrance decoration with flowers",
      },
      {
        src: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?q=80&w=1200&auto=format&fit=crop",
        alt: "Luxury wedding table decor",
      },
    ],
  },
  {
    slug: "car-decoration",
    images: [
      {
        src: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop",
        alt: "Car boot decoration setup",
      },
      {
        src: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1200&auto=format&fit=crop",
        alt: "Car surprise decoration idea",
      },
      {
        src: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=1200&auto=format&fit=crop",
        alt: "Decorated car for a surprise celebration",
      },
      {
        src: "https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=1200&auto=format&fit=crop",
        alt: "Car celebration decoration setup",
      },
      {
        src: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop",
        alt: "Outdoor car decoration inspiration",
      },
      {
        src: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop",
        alt: "Premium car surprise setup",
      },
    ],
  },
  {
    slug: "room-decoration",
    images: [
      {
        src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
        alt: "Romantic room decoration with bed styling",
      },
      {
        src: "https://images.unsplash.com/photo-1521783988139-89397d761dce?q=80&w=1200&auto=format&fit=crop",
        alt: "Hotel room romantic decoration",
      },
      {
        src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
        alt: "Luxury hotel room decoration setup",
      },
      {
        src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1200&auto=format&fit=crop",
        alt: "Bedroom surprise decoration idea",
      },
      {
        src: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1200&auto=format&fit=crop",
        alt: "Premium room decoration inspiration",
      },
      {
        src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200&auto=format&fit=crop",
        alt: "Hotel room celebration decoration",
      },
    ],
  },
  {
    slug: "corporate-events",
    images: [
      {
        src: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop",
        alt: "Corporate event decoration setup",
      },
      {
        src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop",
        alt: "Conference event decoration setup",
      },
      {
        src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1200&auto=format&fit=crop",
        alt: "Business event stage decoration",
      },
      {
        src: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1200&auto=format&fit=crop",
        alt: "Office celebration decoration setup",
      },
      {
        src: "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1200&auto=format&fit=crop",
        alt: "Corporate meeting decoration inspiration",
      },
      {
        src: "https://images.unsplash.com/photo-1515169067865-5387ec356754?q=80&w=1200&auto=format&fit=crop",
        alt: "Corporate event venue styling",
      },
    ],
  },
  {
    slug: "custom-theme-decoration",
    images: [
      {
        src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1200&auto=format&fit=crop",
        alt: "Custom theme event decoration setup",
      },
      {
        src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200&auto=format&fit=crop",
        alt: "Large venue custom decoration setup",
      },
      {
        src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop",
        alt: "Custom party theme decoration",
      },
      {
        src: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=1200&auto=format&fit=crop",
        alt: "Premium custom theme balloon styling",
      },
      {
        src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1200&auto=format&fit=crop",
        alt: "Luxury event theme decoration",
      },
      {
        src: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop",
        alt: "Custom event decoration for a large venue",
      },
    ],
  },
] as const satisfies readonly ServiceGalleryOverride[];

const defaultServiceGalleries: readonly ServiceGalleryOverride[] = [
  {
    slug: "birthday-decoration",
    images: [
      { src: "/images/blog/ewd-blog-birthday-01.webp", alt: "Birthday balloon decoration with neon sign and roses" },
      { src: "/images/blog/ewd-blog-birthday-02.webp", alt: "Colourful birthday balloon decoration setup" },
      { src: "/images/blog/ewd-blog-birthday-03.webp", alt: "Kids birthday balloon decoration setup" },
      { src: "/images/blog/ewd-blog-birthday-04.webp", alt: "Birthday party balloon arch decoration" },
      { src: "/images/blog/ewd-blog-birthday-05.webp", alt: "Home birthday balloon decoration theme" },
      { src: "/images/blog/ewd-blog-birthday-06.webp", alt: "Minimal birthday balloon backdrop setup" },
    ],
  },
  {
    slug: "anniversary-decoration",
    images: [
      { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Happy Anniversary red heart foil balloon bedroom setup" },
      { src: "/images/blog/ewd-blog-anniversary-02.webp", alt: "Anniversary balloon backdrop decoration" },
      { src: "/images/blog/ewd-blog-anniversary-03.webp", alt: "Couple anniversary celebration balloon setup" },
      { src: "/images/blog/ewd-blog-anniversary-04.webp", alt: "Warm light anniversary balloon decoration" },
      { src: "/images/blog/ewd-blog-anniversary-06.webp", alt: "Elegant anniversary ring balloon setup" },
      { src: "/images/blog/ewd-blog-anniversary-07.webp", alt: "Home anniversary balloon surprise decor" },
    ],
  },
  {
    slug: "baby-shower-decoration",
    images: [
      { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby in Bloom pastel baby shower balloon backdrop" },
      { src: "/images/blog/ewd-blog-baby-shower-02.webp", alt: "Baby shower balloon arch and backdrop" },
      { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Soft theme baby shower balloon decor" },
      { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Family baby shower celebration setup" },
      { src: "/images/blog/ewd-blog-baby-shower-06.webp", alt: "Cute welcome baby balloon decoration" },
    ],
  },
  {
    slug: "wedding-decoration",
    images: [
      { src: "/images/blog/ewd-blog-wedding-08.webp", alt: "Wedding and engagement stage decoration setup" },
      { src: "/images/blog/ewd-blog-wedding-01.webp", alt: "Wedding backdrop and floral stage decor" },
      { src: "/images/blog/ewd-blog-wedding-02.webp", alt: "Engagement celebration decoration setup" },
      { src: "/images/blog/ewd-blog-wedding-03.webp", alt: "Haldi and mehndi event decoration setup" },
      { src: "/images/blog/ewd-blog-wedding-04.webp", alt: "Reception venue floral and light decor" },
      { src: "/images/blog/ewd-blog-wedding-05.webp", alt: "Wedding entrance and stage decoration" },
    ],
  },
  {
    slug: "car-decoration",
    images: [
      { src: "/images/blog/ewd-blog-car-01.webp", alt: "Gold banner car boot birthday balloon surprise" },
      { src: "/images/blog/ewd-blog-car-02.webp", alt: "Romantic car boot balloon setup" },
      { src: "/images/blog/ewd-blog-car-04.webp", alt: "Birthday surprise car decoration" },
      { src: "/images/blog/ewd-blog-car-06.webp", alt: "Car trunk balloon and light decoration" },
      { src: "/images/blog/ewd-blog-car-07.webp", alt: "Outdoor car boot balloon surprise" },
      { src: "/images/blog/ewd-blog-car-08.webp", alt: "Custom car surprise balloon setup" },
    ],
  },
  {
    slug: "room-decoration",
    images: [
      { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room and hotel balloon decoration" },
      { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Surprise bedroom balloon and petal setup" },
      { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Hotel room fairy light balloon decor" },
      { src: "/images/blog/ewd-blog-romantic-room-06.webp", alt: "Couple room surprise balloon styling" },
      { src: "/images/blog/ewd-blog-romantic-room-08.webp", alt: "Cozy room balloon decoration setup" },
    ],
  },
  {
    slug: "corporate-events",
    images: [{ src: PLACEHOLDER_IMAGE, alt: "" }],
  },
  {
    slug: "custom-theme-decoration",
    images: [
      { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom purple and gold balloon ring backdrop" },
      { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom pink and white balloon walkway arches" },
      { src: "/images/blog/ewd-blog-backdrop-03.webp", alt: "Colourful custom entrance balloon arch" },
      { src: "/images/blog/ewd-blog-backdrop-04.webp", alt: "Outdoor fairy light custom balloon arch" },
      { src: "/images/blog/ewd-blog-backdrop-07.webp", alt: "Floral butterfly custom balloon arch" },
    ],
  },
];

export const defaultMedia = {
  hero: {
    src: HOME_HERO_IMAGE,
    mobileSrc: HOME_HERO_MOBILE_IMAGE,
    alt: "Luxury balloon decoration for birthday and anniversary events by Event Wala Dost",
  },
  serviceCards: defaultServiceCards,
  services: defaultServiceCards,
  gallery: homeGallery,
  serviceHeroes: defaultServiceHeroes,
  serviceGalleries: defaultServiceGalleries,
} as const;

// Add only real, existing city-specific media here. Missing or empty city entries
// intentionally fall back to defaultMedia.
export const cityMedia: Partial<Record<CitySlug, CityMediaConfig>> = {
  jaipur: {
    hero: {
      src: HOME_HERO_IMAGE,
      mobileSrc: HOME_HERO_MOBILE_IMAGE,
      alt: "Balloon decoration services in Jaipur",
    },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-01.webp", alt: "Birthday balloon decoration in Jaipur" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Anniversary balloon decoration in Jaipur" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Jaipur" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-08.webp", alt: "Wedding and engagement decoration in Jaipur" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-01.webp", alt: "Car boot surprise balloon decoration in Jaipur" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Jaipur" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Jaipur" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-01.webp", alt: "Birthday balloon decoration in Jaipur" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Anniversary balloon decoration in Jaipur" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Jaipur" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-08.webp", alt: "Wedding and engagement decoration in Jaipur" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-01.webp", alt: "Car boot surprise balloon decoration in Jaipur" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Jaipur" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Jaipur" } },
    ],
  },
  sikar: {
    hero: {
      src: HOME_HERO_IMAGE,
      mobileSrc: HOME_HERO_MOBILE_IMAGE,
      alt: "Balloon decoration services available in Sikar",
    },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-02.webp", alt: "Birthday balloon decoration in Sikar" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-02.webp", alt: "Anniversary balloon decoration in Sikar" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-02.webp", alt: "Baby shower balloon decoration in Sikar" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-01.webp", alt: "Wedding and engagement decoration in Sikar" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-02.webp", alt: "Car boot surprise balloon decoration in Sikar" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Sikar" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Sikar" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-02.webp", alt: "Birthday balloon decoration in Sikar" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-02.webp", alt: "Anniversary balloon decoration in Sikar" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-02.webp", alt: "Baby shower balloon decoration in Sikar" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-01.webp", alt: "Wedding and engagement decoration in Sikar" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-02.webp", alt: "Car boot surprise balloon decoration in Sikar" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Sikar" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Sikar" } },
    ],
  },
  ahmedabad: {
    hero: {
      src: HOME_HERO_IMAGE,
      mobileSrc: HOME_HERO_MOBILE_IMAGE,
      alt: "Balloon decoration services in Ahmedabad",
    },
    serviceCards: [
      {
        slug: "birthday-decoration",
        image: {
          src: "/images/services/ahmedabad/birthday-balloon-decoration-ahmedabad.webp",
          alt: "Gold and white birthday balloon decoration in Ahmedabad",
        },
      },
      {
        slug: "anniversary-decoration",
        image: {
          src: "/images/services/ahmedabad/anniversary-balloon-decoration-ahmedabad.webp",
          alt: "Anniversary balloon decoration setup in Ahmedabad",
        },
      },
      {
        slug: "baby-shower-decoration",
        image: {
          src: "/images/services/ahmedabad/baby-shower-balloon-decoration-ahmedabad.webp",
          alt: "Baby shower balloon decoration setup in Ahmedabad",
        },
      },
      {
        slug: "wedding-decoration",
        image: {
          src: "/images/services/ahmedabad/bride-to-be-wedding-decoration-ahmedabad.webp",
          alt: "Wedding and bride to be balloon decoration in Ahmedabad",
        },
      },
      {
        slug: "car-decoration",
        image: {
          src: "/images/services/ahmedabad/car-boot-birthday-decoration-ahmedabad.webp",
          alt: "Car boot birthday balloon decoration in Ahmedabad",
        },
      },
      {
        slug: "room-decoration",
        image: {
          src: "/images/services/ahmedabad/surprise-room-balloon-decoration-ahmedabad.webp",
          alt: "Romantic surprise room balloon decoration in Ahmedabad",
        },
      },
      {
        slug: "corporate-events",
        image: {
          src: "/images/services/ahmedabad/office-corporate-event-decoration-ahmedabad.webp",
          alt: "Office corporate celebration balloon decoration in Ahmedabad",
        },
      },
      {
        slug: "custom-theme-decoration",
        image: {
          src: "/images/blog/ewd-blog-backdrop-06.webp",
          alt: "Custom theme balloon arch decoration in Ahmedabad",
        },
      },
    ],
    gallery: [
      {
        src: "/images/services/ahmedabad/welcome-baby-girl-balloon-decoration-ahmedabad.webp",
        alt: "Welcome baby girl balloon decoration in Ahmedabad",
      },
      {
        src: "/images/services/ahmedabad/welcome-home-baby-backdrop-decoration-ahmedabad.webp",
        alt: "Welcome home baby backdrop decoration in Ahmedabad",
      },
      {
        src: "/images/services/ahmedabad/pastel-welcome-baby-ring-decoration-ahmedabad.webp",
        alt: "Pastel welcome baby ring balloon decoration in Ahmedabad",
      },
      {
        src: "/images/services/ahmedabad/purple-welcome-baby-balloon-setup-ahmedabad.webp",
        alt: "Purple welcome baby balloon setup in Ahmedabad",
      },
      {
        src: "/images/services/ahmedabad/welcome-princess-balloon-decoration-ahmedabad.webp",
        alt: "Welcome princess baby balloon decoration in Ahmedabad",
      },
      {
        src: "/images/services/ahmedabad/welcome-baby-home-entrance-balloon-ahmedabad.webp",
        alt: "Welcome baby home entrance balloon decoration in Ahmedabad",
      },
    ],
    serviceHeroes: [
      {
        slug: "birthday-decoration",
        image: {
          src: "/images/blog/ewd-blog-birthday-05.webp",
          alt: "Kids birthday balloon decoration setup in Ahmedabad",
        },
      },
      {
        slug: "anniversary-decoration",
        image: {
          src: "/images/services/ahmedabad/25th-anniversary-balloon-decoration-ahmedabad.webp",
          alt: "25th anniversary balloon decoration in Ahmedabad",
        },
      },
      {
        slug: "baby-shower-decoration",
        image: {
          src: "/images/services/ahmedabad/baby-shower-arch-balloon-decoration-ahmedabad.webp",
          alt: "Baby shower balloon arch decoration in Ahmedabad",
        },
      },
      {
        slug: "wedding-decoration",
        image: {
          src: "/images/services/ahmedabad/bride-to-be-backdrop-decoration-ahmedabad.webp",
          alt: "Bride to be wedding backdrop decoration in Ahmedabad",
        },
      },
      {
        slug: "car-decoration",
        image: {
          src: "/images/services/ahmedabad/car-welcome-baby-balloon-decoration-ahmedabad.webp",
          alt: "Car welcome baby balloon decoration in Ahmedabad",
        },
      },
      {
        slug: "room-decoration",
        image: {
          src: "/images/services/ahmedabad/romantic-room-balloon-decoration-ahmedabad.webp",
          alt: "Romantic room balloon decoration in Ahmedabad",
        },
      },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      {
        slug: "custom-theme-decoration",
        image: {
          src: "/images/blog/ewd-blog-backdrop-04.webp",
          alt: "Custom theme balloon and floral backdrop decoration in Ahmedabad",
        },
      },
    ],
    serviceGalleries: [
      {
        slug: "birthday-decoration",
        images: [
          {
            src: "/images/services/ahmedabad/birthday-ring-balloon-decoration-ahmedabad.webp",
            alt: "Birthday ring balloon decoration in Ahmedabad",
          },
          {
            src: "/images/services/ahmedabad/pastel-gold-birthday-balloon-ring-ahmedabad.webp",
            alt: "Pastel gold birthday balloon ring in Ahmedabad",
          },
          {
            src: "/images/services/ahmedabad/black-gold-birthday-backdrop-ahmedabad.webp",
            alt: "Black and gold birthday backdrop decoration in Ahmedabad",
          },
          {
            src: "/images/services/ahmedabad/rose-gold-birthday-balloon-arch-ahmedabad.webp",
            alt: "Rose gold birthday balloon arch in Ahmedabad",
          },
          {
            src: "/images/services/ahmedabad/milestone-birthday-balloon-setup-ahmedabad.webp",
            alt: "Milestone birthday balloon decoration setup in Ahmedabad",
          },
          {
            src: "/images/services/ahmedabad/jungle-theme-kids-birthday-decoration-ahmedabad.webp",
            alt: "Jungle theme kids birthday decoration in Ahmedabad",
          },
          {
            src: "/images/services/ahmedabad/superhero-theme-kids-birthday-decoration-ahmedabad.webp",
            alt: "Superhero theme kids birthday decoration in Ahmedabad",
          },
        ],
      },
      {
        slug: "anniversary-decoration",
        images: [
          {
            src: "/images/services/ahmedabad/metallic-anniversary-ring-decoration-ahmedabad.webp",
            alt: "Metallic anniversary ring balloon decoration in Ahmedabad",
          },
          {
            src: "/images/services/ahmedabad/white-gold-anniversary-backdrop-ahmedabad.webp",
            alt: "White and gold anniversary backdrop in Ahmedabad",
          },
          {
            src: "/images/services/ahmedabad/silver-jubilee-anniversary-decor-ahmedabad.webp",
            alt: "Silver jubilee 25th anniversary decoration in Ahmedabad",
          },
          {
            src: "/images/services/ahmedabad/40th-anniversary-balloon-ring-ahmedabad.webp",
            alt: "40th anniversary balloon ring decoration in Ahmedabad",
          },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
        ],
      },
      {
        slug: "baby-shower-decoration",
        images: [
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
        ],
      },
      {
        slug: "wedding-decoration",
        images: [
          {
            src: "/images/services/ahmedabad/pink-bride-to-be-wedding-backdrop-ahmedabad.webp",
            alt: "Pink bride to be wedding backdrop decoration in Ahmedabad",
          },
          {
            src: "/images/services/ahmedabad/just-married-wedding-room-decoration-ahmedabad.webp",
            alt: "Just married wedding canopy bed decoration in Ahmedabad",
          },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
        ],
      },
      {
        slug: "car-decoration",
        images: [
          {
            src: "/images/services/ahmedabad/25th-birthday-car-boot-decoration-ahmedabad.webp",
            alt: "25th birthday car boot surprise decoration in Ahmedabad",
          },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
        ],
      },
      {
        slug: "room-decoration",
        images: [
          {
            src: "/images/services/ahmedabad/canopy-bed-surprise-room-decoration-ahmedabad.webp",
            alt: "Canopy bed surprise room decoration in Ahmedabad",
          },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
        ],
      },
      {
        slug: "corporate-events",
        images: [
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
        ],
      },
      {
        slug: "custom-theme-decoration",
        images: [
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
          { src: PLACEHOLDER_IMAGE, alt: "" },
        ],
      },
    ],
  },
  chandigarh: {
    hero: {
      src: HOME_HERO_IMAGE,
      mobileSrc: HOME_HERO_MOBILE_IMAGE,
      alt: "Balloon decoration services in Chandigarh",
    },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-06.webp", alt: "Birthday balloon decoration in Chandigarh" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-07.webp", alt: "Anniversary balloon decoration in Chandigarh" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Chandigarh" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-05.webp", alt: "Wedding and engagement decoration in Chandigarh" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-08.webp", alt: "Car boot surprise balloon decoration in Chandigarh" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Chandigarh" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Chandigarh" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-06.webp", alt: "Birthday balloon decoration in Chandigarh" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-07.webp", alt: "Anniversary balloon decoration in Chandigarh" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Chandigarh" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-05.webp", alt: "Wedding and engagement decoration in Chandigarh" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-08.webp", alt: "Car boot surprise balloon decoration in Chandigarh" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Chandigarh" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Chandigarh" } },
    ],
  },
  bangalore: {
    hero: {
      src: HOME_HERO_IMAGE,
      mobileSrc: HOME_HERO_MOBILE_IMAGE,
      alt: "Balloon decoration services in Bangalore",
    },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-07.webp", alt: "Birthday balloon decoration in Bangalore" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Anniversary balloon decoration in Bangalore" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-02.webp", alt: "Baby shower balloon decoration in Bangalore" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-06.webp", alt: "Wedding and engagement decoration in Bangalore" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-01.webp", alt: "Car boot surprise balloon decoration in Bangalore" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Bangalore" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Bangalore" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-07.webp", alt: "Birthday balloon decoration in Bangalore" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Anniversary balloon decoration in Bangalore" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-02.webp", alt: "Baby shower balloon decoration in Bangalore" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-06.webp", alt: "Wedding and engagement decoration in Bangalore" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-01.webp", alt: "Car boot surprise balloon decoration in Bangalore" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Bangalore" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Bangalore" } },
    ],
  },
  chennai: {
    hero: {
      src: HOME_HERO_IMAGE,
      mobileSrc: HOME_HERO_MOBILE_IMAGE,
      alt: "Balloon decoration services in Chennai",
    },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-05.webp", alt: "Birthday balloon decoration in Chennai" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-07.webp", alt: "Anniversary balloon decoration in Chennai" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-02.webp", alt: "Baby shower balloon decoration in Chennai" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-04.webp", alt: "Wedding and engagement decoration in Chennai" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-08.webp", alt: "Car boot surprise balloon decoration in Chennai" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Chennai" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Chennai" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-05.webp", alt: "Birthday balloon decoration in Chennai" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-07.webp", alt: "Anniversary balloon decoration in Chennai" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-02.webp", alt: "Baby shower balloon decoration in Chennai" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-04.webp", alt: "Wedding and engagement decoration in Chennai" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-08.webp", alt: "Car boot surprise balloon decoration in Chennai" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Chennai" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Chennai" } },
    ],
  },
  "delhi-ncr": {
    hero: {
      src: HOME_HERO_IMAGE,
      mobileSrc: HOME_HERO_MOBILE_IMAGE,
      alt: "Balloon decoration services in Delhi NCR",
    },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-03.webp", alt: "Birthday balloon decoration in Delhi NCR" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-03.webp", alt: "Anniversary balloon decoration in Delhi NCR" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Delhi NCR" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-02.webp", alt: "Wedding and engagement decoration in Delhi NCR" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-04.webp", alt: "Car boot surprise balloon decoration in Delhi NCR" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Romantic room balloon decoration in Delhi NCR" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-03.webp", alt: "Custom theme balloon decoration in Delhi NCR" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-03.webp", alt: "Birthday balloon decoration in Delhi NCR" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-03.webp", alt: "Anniversary balloon decoration in Delhi NCR" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Delhi NCR" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-02.webp", alt: "Wedding and engagement decoration in Delhi NCR" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-04.webp", alt: "Car boot surprise balloon decoration in Delhi NCR" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Romantic room balloon decoration in Delhi NCR" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-03.webp", alt: "Custom theme balloon decoration in Delhi NCR" } },
    ],
  },
  gurgaon: {
    hero: {
      src: HOME_HERO_IMAGE,
      mobileSrc: HOME_HERO_MOBILE_IMAGE,
      alt: "Balloon decoration services in Gurgaon",
    },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-04.webp", alt: "Birthday balloon decoration in Gurgaon" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-04.webp", alt: "Anniversary balloon decoration in Gurgaon" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Gurgaon" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-03.webp", alt: "Wedding and engagement decoration in Gurgaon" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-06.webp", alt: "Car boot surprise balloon decoration in Gurgaon" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-06.webp", alt: "Romantic room balloon decoration in Gurgaon" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-04.webp", alt: "Custom theme balloon decoration in Gurgaon" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-04.webp", alt: "Birthday balloon decoration in Gurgaon" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-04.webp", alt: "Anniversary balloon decoration in Gurgaon" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Gurgaon" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-03.webp", alt: "Wedding and engagement decoration in Gurgaon" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-06.webp", alt: "Car boot surprise balloon decoration in Gurgaon" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-06.webp", alt: "Romantic room balloon decoration in Gurgaon" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-04.webp", alt: "Custom theme balloon decoration in Gurgaon" } },
    ],
  },
  hyderabad: {
    hero: {
      src: HOME_HERO_IMAGE,
      mobileSrc: HOME_HERO_MOBILE_IMAGE,
      alt: "Balloon decoration services in Hyderabad",
    },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-01.webp", alt: "Birthday balloon decoration in Hyderabad" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-02.webp", alt: "Anniversary balloon decoration in Hyderabad" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Hyderabad" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-08.webp", alt: "Wedding and engagement decoration in Hyderabad" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-02.webp", alt: "Car boot surprise balloon decoration in Hyderabad" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Romantic room balloon decoration in Hyderabad" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-03.webp", alt: "Custom theme balloon decoration in Hyderabad" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-01.webp", alt: "Birthday balloon decoration in Hyderabad" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-02.webp", alt: "Anniversary balloon decoration in Hyderabad" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Hyderabad" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-08.webp", alt: "Wedding and engagement decoration in Hyderabad" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-02.webp", alt: "Car boot surprise balloon decoration in Hyderabad" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Romantic room balloon decoration in Hyderabad" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-03.webp", alt: "Custom theme balloon decoration in Hyderabad" } },
    ],
  },
  kolkata: {
    hero: {
      src: HOME_HERO_IMAGE,
      mobileSrc: HOME_HERO_MOBILE_IMAGE,
      alt: "Balloon decoration services in Kolkata",
    },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-06.webp", alt: "Birthday balloon decoration in Kolkata" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Anniversary balloon decoration in Kolkata" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Kolkata" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-05.webp", alt: "Wedding and engagement decoration in Kolkata" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-01.webp", alt: "Car boot surprise balloon decoration in Kolkata" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Romantic room balloon decoration in Kolkata" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-03.webp", alt: "Custom theme balloon decoration in Kolkata" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-06.webp", alt: "Birthday balloon decoration in Kolkata" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Anniversary balloon decoration in Kolkata" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Kolkata" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-05.webp", alt: "Wedding and engagement decoration in Kolkata" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-01.webp", alt: "Car boot surprise balloon decoration in Kolkata" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Romantic room balloon decoration in Kolkata" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-03.webp", alt: "Custom theme balloon decoration in Kolkata" } },
    ],
  },
  mumbai: {
    hero: {
      src: HOME_HERO_IMAGE,
      mobileSrc: HOME_HERO_MOBILE_IMAGE,
      alt: "Balloon decoration services in Mumbai",
    },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-05.webp", alt: "Birthday balloon decoration in Mumbai" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-06.webp", alt: "Anniversary balloon decoration in Mumbai" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-06.webp", alt: "Baby shower balloon decoration in Mumbai" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-04.webp", alt: "Wedding and engagement decoration in Mumbai" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-07.webp", alt: "Car boot surprise balloon decoration in Mumbai" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-08.webp", alt: "Romantic room balloon decoration in Mumbai" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-07.webp", alt: "Custom theme balloon decoration in Mumbai" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-05.webp", alt: "Birthday balloon decoration in Mumbai" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-06.webp", alt: "Anniversary balloon decoration in Mumbai" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-06.webp", alt: "Baby shower balloon decoration in Mumbai" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-04.webp", alt: "Wedding and engagement decoration in Mumbai" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-07.webp", alt: "Car boot surprise balloon decoration in Mumbai" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-08.webp", alt: "Romantic room balloon decoration in Mumbai" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-07.webp", alt: "Custom theme balloon decoration in Mumbai" } },
    ],
  },
  noida: {
    hero: {
      src: HOME_HERO_IMAGE,
      mobileSrc: HOME_HERO_MOBILE_IMAGE,
      alt: "Balloon decoration services in Noida",
    },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-03.webp", alt: "Birthday balloon decoration in Noida" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-04.webp", alt: "Anniversary balloon decoration in Noida" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-06.webp", alt: "Baby shower balloon decoration in Noida" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-02.webp", alt: "Wedding and engagement decoration in Noida" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-06.webp", alt: "Car boot surprise balloon decoration in Noida" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-08.webp", alt: "Romantic room balloon decoration in Noida" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-07.webp", alt: "Custom theme balloon decoration in Noida" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-03.webp", alt: "Birthday balloon decoration in Noida" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-04.webp", alt: "Anniversary balloon decoration in Noida" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-06.webp", alt: "Baby shower balloon decoration in Noida" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-02.webp", alt: "Wedding and engagement decoration in Noida" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-06.webp", alt: "Car boot surprise balloon decoration in Noida" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-08.webp", alt: "Romantic room balloon decoration in Noida" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-07.webp", alt: "Custom theme balloon decoration in Noida" } },
    ],
  },
  pune: {
    hero: {
      src: HOME_HERO_IMAGE,
      mobileSrc: HOME_HERO_MOBILE_IMAGE,
      alt: "Balloon decoration services in Pune",
    },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-04.webp", alt: "Birthday balloon decoration in Pune" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-06.webp", alt: "Anniversary balloon decoration in Pune" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Pune" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-03.webp", alt: "Wedding and engagement decoration in Pune" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-07.webp", alt: "Car boot surprise balloon decoration in Pune" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Pune" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Pune" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-04.webp", alt: "Birthday balloon decoration in Pune" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-06.webp", alt: "Anniversary balloon decoration in Pune" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Pune" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-03.webp", alt: "Wedding and engagement decoration in Pune" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-07.webp", alt: "Car boot surprise balloon decoration in Pune" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Pune" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Pune" } },
    ],
  },
  udaipur: {
    hero: {
      src: HOME_HERO_IMAGE,
      mobileSrc: HOME_HERO_MOBILE_IMAGE,
      alt: "Balloon decoration services in Udaipur",
    },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-02.webp", alt: "Birthday balloon decoration in Udaipur" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-03.webp", alt: "Anniversary balloon decoration in Udaipur" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Udaipur" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-01.webp", alt: "Wedding and engagement decoration in Udaipur" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-04.webp", alt: "Car boot surprise balloon decoration in Udaipur" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-06.webp", alt: "Romantic room balloon decoration in Udaipur" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-04.webp", alt: "Custom theme balloon decoration in Udaipur" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-02.webp", alt: "Birthday balloon decoration in Udaipur" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-03.webp", alt: "Anniversary balloon decoration in Udaipur" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Udaipur" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-01.webp", alt: "Wedding and engagement decoration in Udaipur" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-04.webp", alt: "Car boot surprise balloon decoration in Udaipur" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-06.webp", alt: "Romantic room balloon decoration in Udaipur" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-04.webp", alt: "Custom theme balloon decoration in Udaipur" } },
    ],
  },
  agra: {
    hero: { src: "/images/blog/ewd-blog-backdrop-03.webp", alt: "Balloon decoration services in Agra" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-01.webp", alt: "Birthday balloon decoration in Agra" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Anniversary balloon decoration in Agra" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Agra" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-08.webp", alt: "Wedding and engagement decoration in Agra" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-01.webp", alt: "Car boot surprise balloon decoration in Agra" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Agra" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Agra" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-01.webp", alt: "Birthday balloon decoration in Agra" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Anniversary balloon decoration in Agra" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Agra" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-08.webp", alt: "Wedding and engagement decoration in Agra" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-01.webp", alt: "Car boot surprise balloon decoration in Agra" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Agra" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Agra" } },
    ],
  },
  amritsar: {
    hero: { src: "/images/blog/ewd-blog-backdrop-04.webp", alt: "Balloon decoration services in Amritsar" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-02.webp", alt: "Birthday balloon decoration in Amritsar" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-02.webp", alt: "Anniversary balloon decoration in Amritsar" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Amritsar" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-01.webp", alt: "Wedding and engagement decoration in Amritsar" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-02.webp", alt: "Car boot surprise balloon decoration in Amritsar" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Amritsar" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-01.webp", alt: "Custom theme balloon decoration in Amritsar" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-02.webp", alt: "Birthday balloon decoration in Amritsar" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-02.webp", alt: "Anniversary balloon decoration in Amritsar" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Amritsar" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-01.webp", alt: "Wedding and engagement decoration in Amritsar" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-02.webp", alt: "Car boot surprise balloon decoration in Amritsar" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Amritsar" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-01.webp", alt: "Custom theme balloon decoration in Amritsar" } },
    ],
  },
  aurangabad: {
    hero: { src: "/images/blog/ewd-blog-backdrop-01.webp", alt: "Balloon decoration services in Aurangabad" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-06.webp", alt: "Birthday balloon decoration in Aurangabad" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-03.webp", alt: "Anniversary balloon decoration in Aurangabad" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Aurangabad" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-02.webp", alt: "Wedding and engagement decoration in Aurangabad" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-04.webp", alt: "Car boot surprise balloon decoration in Aurangabad" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Romantic room balloon decoration in Aurangabad" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-02.webp", alt: "Custom theme balloon decoration in Aurangabad" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-06.webp", alt: "Birthday balloon decoration in Aurangabad" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-03.webp", alt: "Anniversary balloon decoration in Aurangabad" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Aurangabad" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-02.webp", alt: "Wedding and engagement decoration in Aurangabad" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-04.webp", alt: "Car boot surprise balloon decoration in Aurangabad" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Romantic room balloon decoration in Aurangabad" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-02.webp", alt: "Custom theme balloon decoration in Aurangabad" } },
    ],
  },
  bhopal: {
    hero: { src: "/images/blog/ewd-blog-backdrop-02.webp", alt: "Balloon decoration services in Bhopal" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-07.webp", alt: "Birthday balloon decoration in Bhopal" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-04.webp", alt: "Anniversary balloon decoration in Bhopal" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Bhopal" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-03.webp", alt: "Wedding and engagement decoration in Bhopal" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-06.webp", alt: "Car boot surprise balloon decoration in Bhopal" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-06.webp", alt: "Romantic room balloon decoration in Bhopal" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Bhopal" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-07.webp", alt: "Birthday balloon decoration in Bhopal" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-04.webp", alt: "Anniversary balloon decoration in Bhopal" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Bhopal" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-03.webp", alt: "Wedding and engagement decoration in Bhopal" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-06.webp", alt: "Car boot surprise balloon decoration in Bhopal" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-06.webp", alt: "Romantic room balloon decoration in Bhopal" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Bhopal" } },
    ],
  },
  bhubaneswar: {
    hero: { src: "/images/blog/ewd-blog-home-02.webp", alt: "Balloon decoration services in Bhubaneswar" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-03.webp", alt: "Birthday balloon decoration in Bhubaneswar" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-06.webp", alt: "Anniversary balloon decoration in Bhubaneswar" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Bhubaneswar" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-04.webp", alt: "Wedding and engagement decoration in Bhubaneswar" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-07.webp", alt: "Car boot surprise balloon decoration in Bhubaneswar" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-08.webp", alt: "Romantic room balloon decoration in Bhubaneswar" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Bhubaneswar" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-03.webp", alt: "Birthday balloon decoration in Bhubaneswar" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-06.webp", alt: "Anniversary balloon decoration in Bhubaneswar" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Bhubaneswar" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-04.webp", alt: "Wedding and engagement decoration in Bhubaneswar" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-07.webp", alt: "Car boot surprise balloon decoration in Bhubaneswar" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-08.webp", alt: "Romantic room balloon decoration in Bhubaneswar" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Bhubaneswar" } },
    ],
  },
  coimbatore: {
    hero: { src: "/images/blog/ewd-blog-home-03.webp", alt: "Balloon decoration services in Coimbatore" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-04.webp", alt: "Birthday balloon decoration in Coimbatore" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-07.webp", alt: "Anniversary balloon decoration in Coimbatore" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Coimbatore" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-05.webp", alt: "Wedding and engagement decoration in Coimbatore" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-08.webp", alt: "Car boot surprise balloon decoration in Coimbatore" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Coimbatore" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Coimbatore" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-04.webp", alt: "Birthday balloon decoration in Coimbatore" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-07.webp", alt: "Anniversary balloon decoration in Coimbatore" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Coimbatore" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-05.webp", alt: "Wedding and engagement decoration in Coimbatore" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-08.webp", alt: "Car boot surprise balloon decoration in Coimbatore" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Coimbatore" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Coimbatore" } },
    ],
  },
  dehradun: {
    hero: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Balloon decoration services in Dehradun" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-01.webp", alt: "Birthday balloon decoration in Dehradun" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Anniversary balloon decoration in Dehradun" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Dehradun" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-08.webp", alt: "Wedding and engagement decoration in Dehradun" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-01.webp", alt: "Car boot surprise balloon decoration in Dehradun" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Dehradun" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-01.webp", alt: "Custom theme balloon decoration in Dehradun" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-01.webp", alt: "Birthday balloon decoration in Dehradun" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Anniversary balloon decoration in Dehradun" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Dehradun" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-08.webp", alt: "Wedding and engagement decoration in Dehradun" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-01.webp", alt: "Car boot surprise balloon decoration in Dehradun" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Dehradun" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-01.webp", alt: "Custom theme balloon decoration in Dehradun" } },
    ],
  },
  dhanbad: {
    hero: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Balloon decoration services in Dhanbad" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-02.webp", alt: "Birthday balloon decoration in Dhanbad" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-02.webp", alt: "Anniversary balloon decoration in Dhanbad" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Dhanbad" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-01.webp", alt: "Wedding and engagement decoration in Dhanbad" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-02.webp", alt: "Car boot surprise balloon decoration in Dhanbad" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Romantic room balloon decoration in Dhanbad" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-02.webp", alt: "Custom theme balloon decoration in Dhanbad" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-02.webp", alt: "Birthday balloon decoration in Dhanbad" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-02.webp", alt: "Anniversary balloon decoration in Dhanbad" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Dhanbad" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-01.webp", alt: "Wedding and engagement decoration in Dhanbad" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-02.webp", alt: "Car boot surprise balloon decoration in Dhanbad" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Romantic room balloon decoration in Dhanbad" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-02.webp", alt: "Custom theme balloon decoration in Dhanbad" } },
    ],
  },
  faridabad: {
    hero: { src: "/images/blog/ewd-blog-backdrop-07.webp", alt: "Balloon decoration services in Faridabad" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-06.webp", alt: "Birthday balloon decoration in Faridabad" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-03.webp", alt: "Anniversary balloon decoration in Faridabad" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Faridabad" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-02.webp", alt: "Wedding and engagement decoration in Faridabad" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-04.webp", alt: "Car boot surprise balloon decoration in Faridabad" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-06.webp", alt: "Romantic room balloon decoration in Faridabad" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Faridabad" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-06.webp", alt: "Birthday balloon decoration in Faridabad" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-03.webp", alt: "Anniversary balloon decoration in Faridabad" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Faridabad" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-02.webp", alt: "Wedding and engagement decoration in Faridabad" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-04.webp", alt: "Car boot surprise balloon decoration in Faridabad" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-06.webp", alt: "Romantic room balloon decoration in Faridabad" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Faridabad" } },
    ],
  },
  ghaziabad: {
    hero: { src: "/images/blog/ewd-blog-backdrop-03.webp", alt: "Balloon decoration services in Ghaziabad" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-07.webp", alt: "Birthday balloon decoration in Ghaziabad" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-04.webp", alt: "Anniversary balloon decoration in Ghaziabad" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Ghaziabad" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-03.webp", alt: "Wedding and engagement decoration in Ghaziabad" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-06.webp", alt: "Car boot surprise balloon decoration in Ghaziabad" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-08.webp", alt: "Romantic room balloon decoration in Ghaziabad" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Ghaziabad" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-07.webp", alt: "Birthday balloon decoration in Ghaziabad" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-04.webp", alt: "Anniversary balloon decoration in Ghaziabad" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Ghaziabad" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-03.webp", alt: "Wedding and engagement decoration in Ghaziabad" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-06.webp", alt: "Car boot surprise balloon decoration in Ghaziabad" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-08.webp", alt: "Romantic room balloon decoration in Ghaziabad" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Ghaziabad" } },
    ],
  },
  goa: {
    hero: { src: "/images/blog/ewd-blog-backdrop-04.webp", alt: "Balloon decoration services in Goa" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-03.webp", alt: "Birthday balloon decoration in Goa" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-06.webp", alt: "Anniversary balloon decoration in Goa" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Goa" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-04.webp", alt: "Wedding and engagement decoration in Goa" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-07.webp", alt: "Car boot surprise balloon decoration in Goa" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Goa" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Goa" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-03.webp", alt: "Birthday balloon decoration in Goa" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-06.webp", alt: "Anniversary balloon decoration in Goa" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Goa" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-04.webp", alt: "Wedding and engagement decoration in Goa" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-07.webp", alt: "Car boot surprise balloon decoration in Goa" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Goa" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Goa" } },
    ],
  },
  guwahati: {
    hero: { src: "/images/blog/ewd-blog-backdrop-01.webp", alt: "Balloon decoration services in Guwahati" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-04.webp", alt: "Birthday balloon decoration in Guwahati" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-07.webp", alt: "Anniversary balloon decoration in Guwahati" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Guwahati" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-05.webp", alt: "Wedding and engagement decoration in Guwahati" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-08.webp", alt: "Car boot surprise balloon decoration in Guwahati" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Guwahati" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-01.webp", alt: "Custom theme balloon decoration in Guwahati" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-04.webp", alt: "Birthday balloon decoration in Guwahati" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-07.webp", alt: "Anniversary balloon decoration in Guwahati" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Guwahati" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-05.webp", alt: "Wedding and engagement decoration in Guwahati" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-08.webp", alt: "Car boot surprise balloon decoration in Guwahati" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Guwahati" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-01.webp", alt: "Custom theme balloon decoration in Guwahati" } },
    ],
  },
  indore: {
    hero: { src: "/images/blog/ewd-blog-backdrop-02.webp", alt: "Balloon decoration services in Indore" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-01.webp", alt: "Birthday balloon decoration in Indore" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Anniversary balloon decoration in Indore" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Indore" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-08.webp", alt: "Wedding and engagement decoration in Indore" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-01.webp", alt: "Car boot surprise balloon decoration in Indore" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Romantic room balloon decoration in Indore" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-02.webp", alt: "Custom theme balloon decoration in Indore" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-01.webp", alt: "Birthday balloon decoration in Indore" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Anniversary balloon decoration in Indore" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Indore" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-08.webp", alt: "Wedding and engagement decoration in Indore" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-01.webp", alt: "Car boot surprise balloon decoration in Indore" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Romantic room balloon decoration in Indore" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-02.webp", alt: "Custom theme balloon decoration in Indore" } },
    ],
  },
  jamshedpur: {
    hero: { src: "/images/blog/ewd-blog-home-02.webp", alt: "Balloon decoration services in Jamshedpur" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-02.webp", alt: "Birthday balloon decoration in Jamshedpur" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-02.webp", alt: "Anniversary balloon decoration in Jamshedpur" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Jamshedpur" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-01.webp", alt: "Wedding and engagement decoration in Jamshedpur" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-02.webp", alt: "Car boot surprise balloon decoration in Jamshedpur" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-06.webp", alt: "Romantic room balloon decoration in Jamshedpur" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-03.webp", alt: "Custom theme balloon decoration in Jamshedpur" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-02.webp", alt: "Birthday balloon decoration in Jamshedpur" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-02.webp", alt: "Anniversary balloon decoration in Jamshedpur" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Jamshedpur" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-01.webp", alt: "Wedding and engagement decoration in Jamshedpur" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-02.webp", alt: "Car boot surprise balloon decoration in Jamshedpur" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-06.webp", alt: "Romantic room balloon decoration in Jamshedpur" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-03.webp", alt: "Custom theme balloon decoration in Jamshedpur" } },
    ],
  },
  jodhpur: {
    hero: { src: "/images/blog/ewd-blog-home-03.webp", alt: "Balloon decoration services in Jodhpur" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-06.webp", alt: "Birthday balloon decoration in Jodhpur" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-03.webp", alt: "Anniversary balloon decoration in Jodhpur" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Jodhpur" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-02.webp", alt: "Wedding and engagement decoration in Jodhpur" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-04.webp", alt: "Car boot surprise balloon decoration in Jodhpur" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-08.webp", alt: "Romantic room balloon decoration in Jodhpur" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Jodhpur" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-06.webp", alt: "Birthday balloon decoration in Jodhpur" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-03.webp", alt: "Anniversary balloon decoration in Jodhpur" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Jodhpur" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-02.webp", alt: "Wedding and engagement decoration in Jodhpur" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-04.webp", alt: "Car boot surprise balloon decoration in Jodhpur" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-08.webp", alt: "Romantic room balloon decoration in Jodhpur" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Jodhpur" } },
    ],
  },
  kanpur: {
    hero: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Balloon decoration services in Kanpur" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-07.webp", alt: "Birthday balloon decoration in Kanpur" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-04.webp", alt: "Anniversary balloon decoration in Kanpur" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Kanpur" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-03.webp", alt: "Wedding and engagement decoration in Kanpur" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-06.webp", alt: "Car boot surprise balloon decoration in Kanpur" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Kanpur" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Kanpur" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-07.webp", alt: "Birthday balloon decoration in Kanpur" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-04.webp", alt: "Anniversary balloon decoration in Kanpur" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Kanpur" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-03.webp", alt: "Wedding and engagement decoration in Kanpur" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-06.webp", alt: "Car boot surprise balloon decoration in Kanpur" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Kanpur" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Kanpur" } },
    ],
  },
  kochi: {
    hero: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Balloon decoration services in Kochi" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-03.webp", alt: "Birthday balloon decoration in Kochi" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-06.webp", alt: "Anniversary balloon decoration in Kochi" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Kochi" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-04.webp", alt: "Wedding and engagement decoration in Kochi" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-07.webp", alt: "Car boot surprise balloon decoration in Kochi" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Kochi" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-01.webp", alt: "Custom theme balloon decoration in Kochi" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-03.webp", alt: "Birthday balloon decoration in Kochi" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-06.webp", alt: "Anniversary balloon decoration in Kochi" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Kochi" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-04.webp", alt: "Wedding and engagement decoration in Kochi" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-07.webp", alt: "Car boot surprise balloon decoration in Kochi" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Kochi" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-01.webp", alt: "Custom theme balloon decoration in Kochi" } },
    ],
  },
  lucknow: {
    hero: { src: "/images/blog/ewd-blog-backdrop-07.webp", alt: "Balloon decoration services in Lucknow" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-04.webp", alt: "Birthday balloon decoration in Lucknow" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-07.webp", alt: "Anniversary balloon decoration in Lucknow" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Lucknow" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-05.webp", alt: "Wedding and engagement decoration in Lucknow" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-08.webp", alt: "Car boot surprise balloon decoration in Lucknow" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Romantic room balloon decoration in Lucknow" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-02.webp", alt: "Custom theme balloon decoration in Lucknow" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-04.webp", alt: "Birthday balloon decoration in Lucknow" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-07.webp", alt: "Anniversary balloon decoration in Lucknow" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Lucknow" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-05.webp", alt: "Wedding and engagement decoration in Lucknow" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-08.webp", alt: "Car boot surprise balloon decoration in Lucknow" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Romantic room balloon decoration in Lucknow" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-02.webp", alt: "Custom theme balloon decoration in Lucknow" } },
    ],
  },
  ludhiana: {
    hero: { src: "/images/blog/ewd-blog-backdrop-03.webp", alt: "Balloon decoration services in Ludhiana" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-01.webp", alt: "Birthday balloon decoration in Ludhiana" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Anniversary balloon decoration in Ludhiana" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Ludhiana" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-08.webp", alt: "Wedding and engagement decoration in Ludhiana" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-01.webp", alt: "Car boot surprise balloon decoration in Ludhiana" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-06.webp", alt: "Romantic room balloon decoration in Ludhiana" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-04.webp", alt: "Custom theme balloon decoration in Ludhiana" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-01.webp", alt: "Birthday balloon decoration in Ludhiana" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Anniversary balloon decoration in Ludhiana" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Ludhiana" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-08.webp", alt: "Wedding and engagement decoration in Ludhiana" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-01.webp", alt: "Car boot surprise balloon decoration in Ludhiana" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-06.webp", alt: "Romantic room balloon decoration in Ludhiana" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-04.webp", alt: "Custom theme balloon decoration in Ludhiana" } },
    ],
  },
  mangalore: {
    hero: { src: "/images/blog/ewd-blog-backdrop-04.webp", alt: "Balloon decoration services in Mangalore" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-02.webp", alt: "Birthday balloon decoration in Mangalore" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-02.webp", alt: "Anniversary balloon decoration in Mangalore" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Mangalore" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-01.webp", alt: "Wedding and engagement decoration in Mangalore" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-02.webp", alt: "Car boot surprise balloon decoration in Mangalore" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-08.webp", alt: "Romantic room balloon decoration in Mangalore" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Mangalore" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-02.webp", alt: "Birthday balloon decoration in Mangalore" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-02.webp", alt: "Anniversary balloon decoration in Mangalore" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Mangalore" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-01.webp", alt: "Wedding and engagement decoration in Mangalore" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-02.webp", alt: "Car boot surprise balloon decoration in Mangalore" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-08.webp", alt: "Romantic room balloon decoration in Mangalore" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Mangalore" } },
    ],
  },
  meerut: {
    hero: { src: "/images/blog/ewd-blog-backdrop-01.webp", alt: "Balloon decoration services in Meerut" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-06.webp", alt: "Birthday balloon decoration in Meerut" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-03.webp", alt: "Anniversary balloon decoration in Meerut" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Meerut" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-02.webp", alt: "Wedding and engagement decoration in Meerut" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-04.webp", alt: "Car boot surprise balloon decoration in Meerut" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Meerut" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Meerut" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-06.webp", alt: "Birthday balloon decoration in Meerut" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-03.webp", alt: "Anniversary balloon decoration in Meerut" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Meerut" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-02.webp", alt: "Wedding and engagement decoration in Meerut" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-04.webp", alt: "Car boot surprise balloon decoration in Meerut" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Meerut" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Meerut" } },
    ],
  },
  mysore: {
    hero: { src: "/images/blog/ewd-blog-backdrop-02.webp", alt: "Balloon decoration services in Mysore" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-07.webp", alt: "Birthday balloon decoration in Mysore" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-04.webp", alt: "Anniversary balloon decoration in Mysore" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Mysore" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-03.webp", alt: "Wedding and engagement decoration in Mysore" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-06.webp", alt: "Car boot surprise balloon decoration in Mysore" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Mysore" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-01.webp", alt: "Custom theme balloon decoration in Mysore" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-07.webp", alt: "Birthday balloon decoration in Mysore" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-04.webp", alt: "Anniversary balloon decoration in Mysore" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Mysore" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-03.webp", alt: "Wedding and engagement decoration in Mysore" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-06.webp", alt: "Car boot surprise balloon decoration in Mysore" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Mysore" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-01.webp", alt: "Custom theme balloon decoration in Mysore" } },
    ],
  },
  nagpur: {
    hero: { src: "/images/blog/ewd-blog-home-02.webp", alt: "Balloon decoration services in Nagpur" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-03.webp", alt: "Birthday balloon decoration in Nagpur" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-06.webp", alt: "Anniversary balloon decoration in Nagpur" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Nagpur" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-04.webp", alt: "Wedding and engagement decoration in Nagpur" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-07.webp", alt: "Car boot surprise balloon decoration in Nagpur" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Romantic room balloon decoration in Nagpur" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-02.webp", alt: "Custom theme balloon decoration in Nagpur" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-03.webp", alt: "Birthday balloon decoration in Nagpur" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-06.webp", alt: "Anniversary balloon decoration in Nagpur" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Nagpur" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-04.webp", alt: "Wedding and engagement decoration in Nagpur" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-07.webp", alt: "Car boot surprise balloon decoration in Nagpur" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Romantic room balloon decoration in Nagpur" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-02.webp", alt: "Custom theme balloon decoration in Nagpur" } },
    ],
  },
  nashik: {
    hero: { src: "/images/blog/ewd-blog-home-03.webp", alt: "Balloon decoration services in Nashik" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-04.webp", alt: "Birthday balloon decoration in Nashik" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-07.webp", alt: "Anniversary balloon decoration in Nashik" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Nashik" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-05.webp", alt: "Wedding and engagement decoration in Nashik" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-08.webp", alt: "Car boot surprise balloon decoration in Nashik" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-06.webp", alt: "Romantic room balloon decoration in Nashik" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-07.webp", alt: "Custom theme balloon decoration in Nashik" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-04.webp", alt: "Birthday balloon decoration in Nashik" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-07.webp", alt: "Anniversary balloon decoration in Nashik" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Nashik" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-05.webp", alt: "Wedding and engagement decoration in Nashik" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-08.webp", alt: "Car boot surprise balloon decoration in Nashik" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-06.webp", alt: "Romantic room balloon decoration in Nashik" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-07.webp", alt: "Custom theme balloon decoration in Nashik" } },
    ],
  },
  patna: {
    hero: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Balloon decoration services in Patna" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-01.webp", alt: "Birthday balloon decoration in Patna" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Anniversary balloon decoration in Patna" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Patna" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-08.webp", alt: "Wedding and engagement decoration in Patna" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-01.webp", alt: "Car boot surprise balloon decoration in Patna" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-08.webp", alt: "Romantic room balloon decoration in Patna" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Patna" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-01.webp", alt: "Birthday balloon decoration in Patna" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Anniversary balloon decoration in Patna" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Patna" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-08.webp", alt: "Wedding and engagement decoration in Patna" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-01.webp", alt: "Car boot surprise balloon decoration in Patna" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-08.webp", alt: "Romantic room balloon decoration in Patna" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Patna" } },
    ],
  },
  prayagraj: {
    hero: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Balloon decoration services in Prayagraj" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-02.webp", alt: "Birthday balloon decoration in Prayagraj" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-02.webp", alt: "Anniversary balloon decoration in Prayagraj" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Prayagraj" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-01.webp", alt: "Wedding and engagement decoration in Prayagraj" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-02.webp", alt: "Car boot surprise balloon decoration in Prayagraj" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Prayagraj" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Prayagraj" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-02.webp", alt: "Birthday balloon decoration in Prayagraj" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-02.webp", alt: "Anniversary balloon decoration in Prayagraj" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Prayagraj" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-01.webp", alt: "Wedding and engagement decoration in Prayagraj" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-02.webp", alt: "Car boot surprise balloon decoration in Prayagraj" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Prayagraj" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Prayagraj" } },
    ],
  },
  raipur: {
    hero: { src: "/images/blog/ewd-blog-backdrop-07.webp", alt: "Balloon decoration services in Raipur" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-06.webp", alt: "Birthday balloon decoration in Raipur" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-03.webp", alt: "Anniversary balloon decoration in Raipur" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Raipur" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-02.webp", alt: "Wedding and engagement decoration in Raipur" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-04.webp", alt: "Car boot surprise balloon decoration in Raipur" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Raipur" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-01.webp", alt: "Custom theme balloon decoration in Raipur" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-06.webp", alt: "Birthday balloon decoration in Raipur" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-03.webp", alt: "Anniversary balloon decoration in Raipur" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Raipur" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-02.webp", alt: "Wedding and engagement decoration in Raipur" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-04.webp", alt: "Car boot surprise balloon decoration in Raipur" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Raipur" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-01.webp", alt: "Custom theme balloon decoration in Raipur" } },
    ],
  },
  rajkot: {
    hero: { src: "/images/blog/ewd-blog-backdrop-03.webp", alt: "Balloon decoration services in Rajkot" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-07.webp", alt: "Birthday balloon decoration in Rajkot" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-04.webp", alt: "Anniversary balloon decoration in Rajkot" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Rajkot" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-03.webp", alt: "Wedding and engagement decoration in Rajkot" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-06.webp", alt: "Car boot surprise balloon decoration in Rajkot" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Romantic room balloon decoration in Rajkot" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-02.webp", alt: "Custom theme balloon decoration in Rajkot" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-07.webp", alt: "Birthday balloon decoration in Rajkot" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-04.webp", alt: "Anniversary balloon decoration in Rajkot" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Rajkot" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-03.webp", alt: "Wedding and engagement decoration in Rajkot" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-06.webp", alt: "Car boot surprise balloon decoration in Rajkot" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Romantic room balloon decoration in Rajkot" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-02.webp", alt: "Custom theme balloon decoration in Rajkot" } },
    ],
  },
  ranchi: {
    hero: { src: "/images/blog/ewd-blog-backdrop-04.webp", alt: "Balloon decoration services in Ranchi" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-03.webp", alt: "Birthday balloon decoration in Ranchi" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-06.webp", alt: "Anniversary balloon decoration in Ranchi" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Ranchi" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-04.webp", alt: "Wedding and engagement decoration in Ranchi" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-07.webp", alt: "Car boot surprise balloon decoration in Ranchi" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-06.webp", alt: "Romantic room balloon decoration in Ranchi" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-08.webp", alt: "Custom theme balloon decoration in Ranchi" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-03.webp", alt: "Birthday balloon decoration in Ranchi" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-06.webp", alt: "Anniversary balloon decoration in Ranchi" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Ranchi" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-04.webp", alt: "Wedding and engagement decoration in Ranchi" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-07.webp", alt: "Car boot surprise balloon decoration in Ranchi" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-06.webp", alt: "Romantic room balloon decoration in Ranchi" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-08.webp", alt: "Custom theme balloon decoration in Ranchi" } },
    ],
  },
  siliguri: {
    hero: { src: "/images/blog/ewd-blog-backdrop-01.webp", alt: "Balloon decoration services in Siliguri" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-04.webp", alt: "Birthday balloon decoration in Siliguri" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-07.webp", alt: "Anniversary balloon decoration in Siliguri" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Siliguri" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-05.webp", alt: "Wedding and engagement decoration in Siliguri" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-08.webp", alt: "Car boot surprise balloon decoration in Siliguri" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-08.webp", alt: "Romantic room balloon decoration in Siliguri" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Siliguri" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-04.webp", alt: "Birthday balloon decoration in Siliguri" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-07.webp", alt: "Anniversary balloon decoration in Siliguri" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Siliguri" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-05.webp", alt: "Wedding and engagement decoration in Siliguri" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-08.webp", alt: "Car boot surprise balloon decoration in Siliguri" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-08.webp", alt: "Romantic room balloon decoration in Siliguri" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Siliguri" } },
    ],
  },
  solapur: {
    hero: { src: "/images/blog/ewd-blog-backdrop-02.webp", alt: "Balloon decoration services in Solapur" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-01.webp", alt: "Birthday balloon decoration in Solapur" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Anniversary balloon decoration in Solapur" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Solapur" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-08.webp", alt: "Wedding and engagement decoration in Solapur" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-01.webp", alt: "Car boot surprise balloon decoration in Solapur" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Solapur" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Solapur" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-01.webp", alt: "Birthday balloon decoration in Solapur" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Anniversary balloon decoration in Solapur" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Solapur" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-08.webp", alt: "Wedding and engagement decoration in Solapur" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-01.webp", alt: "Car boot surprise balloon decoration in Solapur" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Solapur" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Solapur" } },
    ],
  },
  surat: {
    hero: { src: "/images/blog/ewd-blog-home-02.webp", alt: "Balloon decoration services in Surat" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-02.webp", alt: "Birthday balloon decoration in Surat" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-02.webp", alt: "Anniversary balloon decoration in Surat" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Surat" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-01.webp", alt: "Wedding and engagement decoration in Surat" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-02.webp", alt: "Car boot surprise balloon decoration in Surat" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Surat" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-01.webp", alt: "Custom theme balloon decoration in Surat" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-02.webp", alt: "Birthday balloon decoration in Surat" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-02.webp", alt: "Anniversary balloon decoration in Surat" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Surat" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-01.webp", alt: "Wedding and engagement decoration in Surat" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-02.webp", alt: "Car boot surprise balloon decoration in Surat" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Surat" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-01.webp", alt: "Custom theme balloon decoration in Surat" } },
    ],
  },
  thiruvananthapuram: {
    hero: { src: "/images/blog/ewd-blog-home-03.webp", alt: "Balloon decoration services in Thiruvananthapuram" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-06.webp", alt: "Birthday balloon decoration in Thiruvananthapuram" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-03.webp", alt: "Anniversary balloon decoration in Thiruvananthapuram" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Thiruvananthapuram" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-02.webp", alt: "Wedding and engagement decoration in Thiruvananthapuram" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-04.webp", alt: "Car boot surprise balloon decoration in Thiruvananthapuram" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Romantic room balloon decoration in Thiruvananthapuram" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-02.webp", alt: "Custom theme balloon decoration in Thiruvananthapuram" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-06.webp", alt: "Birthday balloon decoration in Thiruvananthapuram" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-03.webp", alt: "Anniversary balloon decoration in Thiruvananthapuram" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Thiruvananthapuram" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-02.webp", alt: "Wedding and engagement decoration in Thiruvananthapuram" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-04.webp", alt: "Car boot surprise balloon decoration in Thiruvananthapuram" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-04.webp", alt: "Romantic room balloon decoration in Thiruvananthapuram" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-02.webp", alt: "Custom theme balloon decoration in Thiruvananthapuram" } },
    ],
  },
  vadodara: {
    hero: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Balloon decoration services in Vadodara" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-07.webp", alt: "Birthday balloon decoration in Vadodara" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-04.webp", alt: "Anniversary balloon decoration in Vadodara" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Vadodara" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-03.webp", alt: "Wedding and engagement decoration in Vadodara" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-06.webp", alt: "Car boot surprise balloon decoration in Vadodara" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-06.webp", alt: "Romantic room balloon decoration in Vadodara" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Vadodara" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-07.webp", alt: "Birthday balloon decoration in Vadodara" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-04.webp", alt: "Anniversary balloon decoration in Vadodara" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Vadodara" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-03.webp", alt: "Wedding and engagement decoration in Vadodara" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-06.webp", alt: "Car boot surprise balloon decoration in Vadodara" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-06.webp", alt: "Romantic room balloon decoration in Vadodara" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Vadodara" } },
    ],
  },
  varanasi: {
    hero: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Balloon decoration services in Varanasi" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-03.webp", alt: "Birthday balloon decoration in Varanasi" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-06.webp", alt: "Anniversary balloon decoration in Varanasi" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Varanasi" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-04.webp", alt: "Wedding and engagement decoration in Varanasi" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-07.webp", alt: "Car boot surprise balloon decoration in Varanasi" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-08.webp", alt: "Romantic room balloon decoration in Varanasi" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Varanasi" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-03.webp", alt: "Birthday balloon decoration in Varanasi" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-06.webp", alt: "Anniversary balloon decoration in Varanasi" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-03.webp", alt: "Baby shower balloon decoration in Varanasi" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-04.webp", alt: "Wedding and engagement decoration in Varanasi" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-07.webp", alt: "Car boot surprise balloon decoration in Varanasi" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-08.webp", alt: "Romantic room balloon decoration in Varanasi" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-06.webp", alt: "Custom theme balloon decoration in Varanasi" } },
    ],
  },
  vijayawada: {
    hero: { src: "/images/blog/ewd-blog-backdrop-07.webp", alt: "Balloon decoration services in Vijayawada" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-04.webp", alt: "Birthday balloon decoration in Vijayawada" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-07.webp", alt: "Anniversary balloon decoration in Vijayawada" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Vijayawada" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-05.webp", alt: "Wedding and engagement decoration in Vijayawada" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-08.webp", alt: "Car boot surprise balloon decoration in Vijayawada" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Vijayawada" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Vijayawada" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-04.webp", alt: "Birthday balloon decoration in Vijayawada" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-07.webp", alt: "Anniversary balloon decoration in Vijayawada" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-04.webp", alt: "Baby shower balloon decoration in Vijayawada" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-05.webp", alt: "Wedding and engagement decoration in Vijayawada" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-08.webp", alt: "Car boot surprise balloon decoration in Vijayawada" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-01.webp", alt: "Romantic room balloon decoration in Vijayawada" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-05.webp", alt: "Custom theme balloon decoration in Vijayawada" } },
    ],
  },
  visakhapatnam: {
    hero: { src: "/images/blog/ewd-blog-backdrop-03.webp", alt: "Balloon decoration services in Visakhapatnam" },
    serviceCards: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-01.webp", alt: "Birthday balloon decoration in Visakhapatnam" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Anniversary balloon decoration in Visakhapatnam" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Visakhapatnam" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-08.webp", alt: "Wedding and engagement decoration in Visakhapatnam" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-01.webp", alt: "Car boot surprise balloon decoration in Visakhapatnam" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Visakhapatnam" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-01.webp", alt: "Custom theme balloon decoration in Visakhapatnam" } },
    ],
    serviceHeroes: [
      { slug: "birthday-decoration", image: { src: "/images/blog/ewd-blog-birthday-01.webp", alt: "Birthday balloon decoration in Visakhapatnam" } },
      { slug: "anniversary-decoration", image: { src: "/images/blog/ewd-blog-anniversary-01.webp", alt: "Anniversary balloon decoration in Visakhapatnam" } },
      { slug: "baby-shower-decoration", image: { src: "/images/blog/ewd-blog-baby-shower-01.webp", alt: "Baby shower balloon decoration in Visakhapatnam" } },
      { slug: "wedding-decoration", image: { src: "/images/blog/ewd-blog-wedding-08.webp", alt: "Wedding and engagement decoration in Visakhapatnam" } },
      { slug: "car-decoration", image: { src: "/images/blog/ewd-blog-car-01.webp", alt: "Car boot surprise balloon decoration in Visakhapatnam" } },
      { slug: "room-decoration", image: { src: "/images/blog/ewd-blog-romantic-room-03.webp", alt: "Romantic room balloon decoration in Visakhapatnam" } },
      { slug: "corporate-events", image: { src: PLACEHOLDER_IMAGE, alt: "" } },
      { slug: "custom-theme-decoration", image: { src: "/images/blog/ewd-blog-backdrop-01.webp", alt: "Custom theme balloon decoration in Visakhapatnam" } },
    ],
  },
};

export function getCitySlug(city?: string) {
  return city
    ? city
        .toLowerCase()
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
    : "";
}

function getCityConfig(citySlug?: string) {
  return citySlug ? cityMedia[citySlug as CitySlug] : undefined;
}

export function getHomeHero(): MediaImage {
  return { ...defaultMedia.hero };
}

export function getCityHero(citySlug?: string): MediaImage {
  return getCityConfig(citySlug)?.hero ?? getHomeHero();
}

export function getCityCardImage(citySlug: string): string {
  const configuredImage = configuredCityImages[citySlug as CitySlug];
  if (configuredImage && availableSliderCityCards.has(citySlug)) {
    return configuredImage;
  }
  return cityCardImages[citySlug as CitySlug] ?? PLACEHOLDER_IMAGE;
}

export function getServiceMedia(citySlug?: string): ServiceMediaItem[] {
  const overrides = getCityConfig(citySlug)?.serviceCards;

  if (citySlug === "ahmedabad") {
    return defaultMedia.serviceCards.map((service) => {
      const override = overrides?.find((item) => item.slug === service.slug)?.image;
      if (override) {
        return { ...service, image: override.src, alt: override.alt };
      }
      return reusedImages.has(service.image) ? { ...service, image: PLACEHOLDER_IMAGE, alt: "" } : service;
    });
  }
  if (!overrides?.length) return [...defaultMedia.serviceCards];

  return defaultMedia.serviceCards.map((service) => {
    const override = overrides.find((item) => item.slug === service.slug);
    const image = override?.image;

    return image
      ? {
          ...service,
          image: image.src,
          alt: image.alt,
        }
      : service;
  });
}

export function getServiceOptions() {
  return defaultMedia.serviceCards.map((service) => service.title);
}

export function getServiceCardMedia(
  citySlug: string | undefined,
  serviceSlug: string,
): ServiceMediaItem {
  const service =
    getServiceMedia(citySlug).find((item) => item.slug === serviceSlug) ??
    defaultMedia.serviceCards[0];

  return { ...service };
}

export function getCityGallery(citySlug?: string): GalleryMediaItem[] {
  const gallery = getCityConfig(citySlug)?.gallery;

  return (gallery?.length ? gallery : defaultMedia.gallery).map((image) => localizeGalleryAlt(citySlug, visibleMedia(citySlug, image)));
}

export function getGalleryMedia(citySlug?: string): GalleryMediaItem[] {
  return getCityGallery(citySlug);
}

export function getServiceHeroMedia(
  citySlug: string | undefined,
  serviceSlug: string,
): MediaImage {
  const cityServiceHero = getCityConfig(citySlug)?.serviceHeroes?.find(
    (item) => item.slug === serviceSlug,
  )?.image;
  const defaultServiceHero = defaultMedia.serviceHeroes.find(
    (item) => item.slug === serviceSlug,
  )?.image;
  const hero = cityServiceHero ?? defaultServiceHero ?? getCityHero(citySlug);
  const cityName =
    citySlug && citySlug !== "ahmedabad"
      ? cities.find((c) => c.slug === citySlug)?.name
      : undefined;
  const localizedHero =
    !cityServiceHero &&
    cityName &&
    hero.alt &&
    !hero.alt.toLowerCase().includes(cityName.toLowerCase())
      ? { ...hero, alt: `${hero.alt.replace(/\.$/, "")} in ${cityName}` }
      : hero;

  return visibleMedia(citySlug, localizedHero);
}

export function getServiceGallery(
  citySlug: string | undefined,
  serviceSlug: string,
): GalleryMediaItem[] {
  const cityServiceGallery = getCityConfig(citySlug)?.serviceGalleries?.find(
    (item) => item.slug === serviceSlug,
  )?.images;
  const defaultServiceGallery = defaultMedia.serviceGalleries.find(
    (item) => item.slug === serviceSlug,
  )?.images;

  if (cityServiceGallery?.length) return citySlug === "ahmedabad" ? [...cityServiceGallery] : cityServiceGallery.map((image) => localizeGalleryAlt(citySlug, image));
  if (defaultServiceGallery?.length) return defaultServiceGallery.map((image) => localizeGalleryAlt(citySlug, visibleMedia(citySlug, image)));

  return getCityGallery(citySlug);
}
