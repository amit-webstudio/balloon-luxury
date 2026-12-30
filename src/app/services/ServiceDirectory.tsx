import Link from "next/link";
import { getRelatedBlogPosts } from "../../lib/blog";
import { getServiceMedia } from "../../lib/cityMedia";
import { supportedCities } from "../../lib/seo";

const guides = {
  "anniversary-decoration": [
    "anniversary-balloon-decoration-ideas",
    "proposal-decoration-ideas",
    "proposal-decoration-in-ahmedabad",
    "proposal-decoration-in-bangalore",
    "proposal-decoration-in-chandigarh",
    "proposal-decoration-in-pune",
    "proposal-decoration-jaipur",
    "proposal-room-decoration",
    "room-decoration-for-anniversary-in-chandigarh"
  ],
  "baby-shower-decoration": [
    "baby-boy-shower-decoration",
    "baby-girl-shower-decoration",
    "baby-shower-decoration-cost",
    "baby-shower-decoration-in-jaipur",
    "welcome-baby-decoration-at-home-in-ahmedabad",
    "welcome-baby-decoration-at-home-in-bangalore",
    "welcome-baby-decoration-at-home-in-chandigarh",
    "welcome-baby-decoration-at-home-in-pune",
    "welcome-baby-decoration-in-ahmedabad",
    "welcome-baby-decoration-in-bangalore",
    "welcome-baby-decoration-in-chandigarh",
    "welcome-baby-decoration-in-jaipur",
    "welcome-baby-decoration-in-pune"
  ],
  "custom-theme-decoration": [
    "balloon-decoration-ideas-by-budget",
    "balloon-decoration-service-areas-ahmedabad",
    "balloon-decoration-tips",
    "balloon-decoration-trends-2026",
    "custom-theme-large-venue-decoration-ahmedabad",
    "custom-theme-large-venue-decoration-chandigarh",
    "custom-theme-large-venue-decoration-jaipur",
    "how-to-choose-balloon-decorator-chandigarh",
    "same-day-balloon-decoration-jaipur",
    "top-balloon-decoration-ideas",
    "what-is-balloon-decoration"
  ],
  "birthday-decoration": [
    "birthday-decoration-ideas-for-boys-in-ahmedabad",
    "birthday-decoration-ideas-for-boys-in-bangalore",
    "birthday-decoration-ideas-for-boys-in-chandigarh",
    "birthday-decoration-ideas-for-boys-in-pune",
    "birthday-decoration-ideas-for-girls-in-ahmedabad",
    "birthday-decoration-ideas-for-girls-in-bangalore",
    "birthday-decoration-ideas-for-girls-in-chandigarh",
    "birthday-decoration-ideas-for-girls-in-pune",
    "birthday-decoration-in-jaipur-price-list",
    "trending-birthday-decoration-2026"
  ],
  "car-decoration": [
    "car-boot-surprise-decoration-ahmedabad",
    "car-boot-surprise-decoration-jaipur",
    "car-decoration-for-birthday-surprise-in-ahmedabad",
    "car-decoration-for-birthday-surprise-in-bangalore",
    "car-decoration-for-birthday-surprise-in-chandigarh",
    "car-decoration-for-birthday-surprise-in-pune",
    "car-boot-decoration-chandigarh"
  ],
  "corporate-events": [
    "corporate-decoration-in-ahmedabad",
    "corporate-decoration-in-bangalore",
    "corporate-decoration-in-chandigarh",
    "corporate-decoration-in-jaipur",
    "corporate-decoration-in-pune",
    "corporate-event-decoration-ahmedabad"
  ],
  "wedding-decoration": [
    "floral-vs-balloon-haldi",
    "haldi-decoration-cost",
    "haldi-decoration-in-ahmedabad",
    "haldi-decoration-in-bangalore",
    "haldi-decoration-in-chandigarh",
    "haldi-decoration-in-jaipur",
    "haldi-decoration-in-pune",
    "mehndi-decoration-in-ahmedabad",
    "mehndi-decoration-in-bangalore",
    "mehndi-decoration-in-chandigarh",
    "mehndi-decoration-in-jaipur",
    "mehndi-decoration-in-pune",
    "modern-haldi-decoration",
    "banquet-hall-decoration-ideas"
  ],
  "room-decoration": [
    "home-decoration-in-ahmedabad",
    "home-decoration-in-bangalore",
    "home-decoration-in-chandigarh",
    "home-decoration-in-pune",
    "hotel-room-decoration-for-birthday-in-ahmedabad",
    "hotel-room-decoration-for-birthday-in-bangalore",
    "hotel-room-decoration-for-birthday-in-chandigarh",
    "hotel-room-decoration-for-birthday-in-pune",
    "room-decoration-in-chandigarh",
    "small-room-birthday-decoration"
  ]
};

export default function ServiceDirectory({ service }: { service?: keyof typeof guides }) {
  const title = getServiceMedia().find((item) => item.slug === service)?.cityTitle ?? "Balloon decoration";
  const posts = service ? getRelatedBlogPosts(guides[service]) : [];
  const linkStyle = "text-purple-800 underline underline-offset-4 hover:text-purple-600";

  return (
    <nav aria-label="Local services and planning guides" className="mx-auto max-w-6xl space-y-8 px-6 py-12 text-gray-900">
      <div>
        <h2 className="mb-4 text-2xl font-bold">{title} by city</h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {supportedCities.map(({ name, slug }) => (
            <li key={slug}>
              <Link className={linkStyle} href={service ? `/${slug}/services/${service}/` : `/${slug}/`} prefetch={false}>
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {posts.length > 0 && (
        <div>
          <h2 className="mb-4 text-2xl font-bold">Planning guides</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {posts.map(({ slug, title }) => (
              <li key={slug}>
                <Link className={linkStyle} href={`/blog/${slug}/`} prefetch={false}>{title}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <Link className={linkStyle} href={service ? "/services/" : "/blog/"}>
        {service ? "Compare all decoration services" : "Explore decoration ideas and prices"}
      </Link>
    </nav>
  );
}
