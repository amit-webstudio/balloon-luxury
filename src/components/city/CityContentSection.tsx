import Link from "next/link";
import CitySeo from "../home/CitySeo";
import { blogPosts, canonicalBlogSlug } from "../../lib/blog";
import { getCityContent } from "../../lib/cityContent";
import { getServiceMedia } from "../../lib/cityMedia";

export function getCityBlogs(citySlug: string) {
  return blogPosts.filter(
    (post) =>
      post.slug.endsWith(`-in-${citySlug}`) ||
      post.slug.endsWith(`-${citySlug}`)
  );
}

export default function CityContentSection({ slug }: { slug: string }) {
  const content = getCityContent(slug);
  if (!content) return null;

  const services = getServiceMedia(slug);
  const matchingBlogs = getCityBlogs(slug);
  const displayedBlogs = matchingBlogs.slice(0, 12);

  return (
    <CitySeo city={content.name} heading={`Balloon Decoration in ${content.name}`}>
      <div className="space-y-4 text-left">
        {content.introduction.map((paragraph, index) => (
          <p key={`intro-${index}`}>{paragraph}</p>
        ))}

        <h3 className="pt-4 text-xl font-bold text-white sm:text-2xl">
          {content.aboutHeading}
        </h3>
        {content.aboutParagraphs.map((paragraph, index) => (
          <p key={`about-${index}`}>{paragraph}</p>
        ))}

        <h3 className="pt-4 text-xl font-bold text-white sm:text-2xl">
          Why choose us
        </h3>
        <ul className="list-disc space-y-2 pl-5 text-neutral-300">
          {content.whyChooseUs.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h3 className="pt-4 text-xl font-bold text-white sm:text-2xl">
          {content.closingHeading}
        </h3>
        {content.closingParagraphs.map((paragraph, index) => (
          <p key={`closing-${index}`}>{paragraph}</p>
        ))}

        <div className="pt-6">
          <h3 className="text-lg font-bold text-yellow-400">
            Decoration Services in {content.name}
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/${slug}/services/${service.slug}/`}
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-neutral-200 transition hover:border-yellow-400 hover:text-yellow-300 sm:text-sm"
              >
                {service.cityTitle} in {content.name}
              </Link>
            ))}
          </div>
        </div>

        {displayedBlogs.length > 0 ? (
          <div className="pt-4">
            <h3 className="text-lg font-bold text-yellow-400">
              {content.name} Decoration Guides &amp; Ideas
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {displayedBlogs.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${canonicalBlogSlug(post.slug)}/`}
                  className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-neutral-200 transition hover:border-yellow-400 hover:text-yellow-300 sm:text-sm"
                >
                  {post.title}
                </Link>
              ))}
              {matchingBlogs.length > displayedBlogs.length ? (
                <details className="w-full text-neutral-200">
                  <summary className="cursor-pointer text-yellow-300">View more {content.name} guides</summary>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {matchingBlogs.slice(displayedBlogs.length).map((post) => (
                      <li key={post.slug}>
                        <Link href={`/blog/${canonicalBlogSlug(post.slug)}/`} className="hover:underline">{post.title}</Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </CitySeo>
  );
}
