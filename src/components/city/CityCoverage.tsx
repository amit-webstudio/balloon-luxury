import { getCityContent } from "../../lib/cityContent";
import AreaList from "./AreaList";
import Link from "next/link";
import JaipurAreas from "../../app/jaipur/_components/JaipurAreas";
import PuneAreas from "../../app/pune/_components/PuneAreas";
import BangaloreAreas from "../../app/bangalore/_components/BangaloreAreas";
import HyderabadAreas from "../../app/hyderabad/_components/HyderabadAreas";
import ChandigarhAreas from "../../app/chandigarh/_components/ChandigarhAreas";
import MumbaiAreas from "../../app/mumbai/_components/MumbaiAreas";
import DelhiAreas from "../../app/delhi-ncr/_components/DelhiAreas";
import NoidaAreas from "../../app/noida/_components/NoidaAreas";
import GurgaonAreas from "../../app/gurgaon/_components/GurgaonAreas";
import ChennaiAreas from "../../app/chennai/_components/ChennaiAreas";
import KolkataAreas from "../../app/kolkata/_components/KolkataAreas";
import UdaipurAreas from "../../app/udaipur/_components/UdaipurAreas";
import SikarAreas from "../../app/sikar/_components/SikarAreas";
import { businessConfig, packagePrices } from "../../lib/business";
import { blogPosts, canonicalBlogSlug, getRelatedBlogPosts } from "../../lib/blog";

const serviceBlogMatchers: Record<string, RegExp> = {
  "birthday-decoration": /birthday/i,
  "anniversary-decoration": /anniversary|proposal|romantic/i,
  "baby-shower-decoration": /baby-shower|welcome-baby|baby/i,
  "car-decoration": /(?:^|-)car(?:-|$)/i,
  "corporate-events": /corporate|office/i,
  "custom-theme-decoration":
    /custom-theme|theme|balloon-decoration-in-|balloon-decoration-at-home|balloon-decoration-price|balloon-arch|balloon-ring|terrace-decoration|new-year-decoration|christmas-party|christmas-balloon/i,
  "room-decoration": /(?:^|-)(?:room|hotel-room|home-decoration|bedroom)(?:-|$)/i,
  "wedding-decoration": /wedding|haldi|mehendi|mehndi|engagement|bridal|banquet/i,
};

const evergreenServiceGuides: Record<string, string[]> = {
  "birthday-decoration": [
    "kids-birthday-decoration-ideas",
    "birthday-decoration-ideas-at-home",
    "birthday-decoration-themes",
  ],
  "anniversary-decoration": [
    "anniversary-balloon-decoration-ideas",
    "anniversary-room-decoration-ideas",
    "proposal-decoration-ideas",
  ],
  "baby-shower-decoration": [
    "baby-shower-balloon-themes",
    "baby-shower-decoration-cost",
    "baby-boy-shower-decoration",
  ],
  "car-decoration": [
    "balloon-decoration-ideas-by-budget",
    "how-early-to-book-event-decorator",
  ],
  "corporate-events": [
    "balloon-decoration-ideas-by-budget",
    "how-early-to-book-event-decorator",
  ],
  "custom-theme-decoration": [
    "balloon-decoration-ideas-by-budget",
    "balloon-decoration-trends-2026",
  ],
  "room-decoration": [
    "anniversary-room-decoration-ideas",
    "small-room-birthday-decoration",
    "proposal-room-decoration",
  ],
  "wedding-decoration": [
    "haldi-decoration-ideas",
    "mehendi-decoration-ideas",
    "banquet-hall-decoration-ideas",
  ],
};

function getRelevantServiceGuides(citySlug: string, serviceSlug?: string) {
  if (!serviceSlug || citySlug === "ahmedabad") return { heading: "", posts: [] };
  const matcher = serviceBlogMatchers[serviceSlug];
  if (!matcher) return { heading: "", posts: [] };

  const cityAliases = citySlug === "delhi-ncr" ? ["delhi-ncr", "delhi"] : [citySlug];
  const cityMatches = blogPosts
    .filter((post) => {
      if (canonicalBlogSlug(post.slug) !== post.slug) return false;
      const matchesCity = cityAliases.some(
        (alias) =>
          post.slug.endsWith(`-${alias}`) ||
          post.slug.endsWith(`-in-${alias}`) ||
          post.slug.includes(`-${alias}-`),
      );
      return matchesCity && matcher.test(post.slug);
    })
    .slice(0, 4);

  if (cityMatches.length > 0) {
    return { kind: "city" as const, posts: cityMatches };
  }

  const fallbackSlugs = evergreenServiceGuides[serviceSlug] ?? [];
  return { kind: "general" as const, posts: getRelatedBlogPosts(fallbackSlugs) };
}

const coverage = {
  jaipur: JaipurAreas,
  pune: PuneAreas,
  bangalore: BangaloreAreas,
  hyderabad: HyderabadAreas,
  chandigarh: ChandigarhAreas,
  "mumbai": MumbaiAreas,
  "delhi-ncr": DelhiAreas,
  "noida": NoidaAreas,
  "gurgaon": GurgaonAreas,
  "chennai": ChennaiAreas,
  "kolkata": KolkataAreas,
  "udaipur": UdaipurAreas,
  "sikar": SikarAreas,
};

export default function CityCoverage({
  slug,
  name,
  serviceSlug,
}: {
  slug: string;
  name: string;
  serviceSlug?: string;
}) {
  const Areas = coverage[slug as keyof typeof coverage];
  const districts = getCityContent(slug)?.areas;
  if (!Areas && !districts) return null;
  const guideBundle = getRelevantServiceGuides(slug, serviceSlug);
  const guideHeading =
    guideBundle.kind === "city"
      ? `Planning guides in ${name}`
      : "Decoration planning guides";

  return (
    <aside className="bg-white text-center text-gray-800">
      <div className="mx-auto max-w-3xl space-y-2 px-5 pt-10">
        <Link href={`/${slug}/`} className="font-bold text-purple-800 underline">
          Explore all decoration services in {name}
        </Link>
        <p>Silver &#8377;{packagePrices.silver} &middot; Gold &#8377;{packagePrices.gold} &middot; Luxury &#8377;{packagePrices.luxury}</p>
        <p>Booking hours &middot; {businessConfig.availabilityLabel}</p>
      </div>
      {guideBundle.posts.length > 0 && (
        <nav
          aria-label={guideHeading}
          className="mx-auto max-w-4xl px-5 pt-8"
        >
          <h2 className="text-lg font-bold text-gray-900">{guideHeading}</h2>
          <ul className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            {guideBundle.posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}/`}
                  prefetch={false}
                  className="text-purple-800 underline underline-offset-4 hover:text-purple-600"
                >
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {districts ? <AreaList city={name} areas={districts} /> : <Areas />}
    </aside>
  );
}
