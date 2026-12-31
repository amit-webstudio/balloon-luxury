import type { MetadataRoute } from "next";
import { blogPosts, canonicalBlogSlug } from "../lib/blog";
import { getServiceMedia } from "../lib/cityMedia";
import { supportedCities } from "../lib/seo";

export const dynamic = "force-static";

const baseUrl = "https://eventwaladost.com";
const serviceSlugs = getServiceMedia().map((service) => service.slug);

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{
    path: string;
    priority: number;
    lastModified?: string;
  }> = [
    { path: "/", priority: 1 },
    { path: "/services", priority: 0.85 },
    { path: "/city", priority: 0.8 },
    { path: "/blog", priority: 0.75 },
    { path: "/privacy-policy", priority: 0.7 },
    { path: "/terms-and-conditions", priority: 0.7 },
    { path: "/cancellation-refund-policy", priority: 0.7 },
    { path: "/contact-us", priority: 0.75 },
    ...serviceSlugs.map((serviceSlug) => ({
      path: `/services/${serviceSlug}`,
      priority: 0.8,
    })),
    ...supportedCities.map((city) => ({
      path: `/${city.slug}`,
      priority: city.slug === "jaipur" ? 0.95 : 0.9,
    })),
    ...supportedCities.flatMap((city) =>
      serviceSlugs.map((serviceSlug) => ({
        path: `/${city.slug}/services/${serviceSlug}`,
        priority: 0.75,
      }))
    ),
    ...blogPosts.filter(({ slug }) => canonicalBlogSlug(slug) === slug).map((post) => ({
      path: `/blog/${post.slug}`,
      priority: 0.7,
      lastModified: post.updatedDate,
    })),
  ];

  return routes.map((route) => ({
    url: new URL(route.path.replace(/\/?$/, "/"), baseUrl).toString(),
    ...(route.lastModified ? { lastModified: route.lastModified } : {}),
    changeFrequency: "weekly",
    priority: route.priority,
  }));
}
