import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FallbackImage from "../../../components/home/FallbackImage";
import { TrackedWhatsAppLink } from "../../../components/shared/TrackedActions";
import {
  blogPosts,
  canonicalBlogSlug,
  getBlogPostBySlug,
  getRelatedBlogPosts,
} from "../../../lib/blog";
import { canShowBlogImage, getBlogImageDimensions } from "../../../lib/blogImages.mjs";
import { ogImage, siteName, siteUrl } from "../../../lib/seo";
import { buildPageWhatsAppMessage, createWhatsAppUrl } from "../../../lib/whatsapp";

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

function toIsoDate(date: string) {
  return date.includes("T") ? date : `${date}T00:00:00+05:30`;
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: { absolute: "Blog Not Found | Event Wala Dost" },
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const showImage = canShowBlogImage(post.featuredImage);
  const socialImage = showImage ? post.featuredImage : ogImage;
  const absoluteSocialImage = new URL(socialImage, siteUrl).toString();
  const socialImageAlt = showImage
    ? post.imageAlt
    : `${siteName} luxury balloon decoration setup`;
  const [socialImageWidth, socialImageHeight] =
    getBlogImageDimensions(socialImage);
  const publishedIso = toIsoDate(post.publishedDate);
  const updatedIso = toIsoDate(post.updatedDate);
  const baseTitle = post.seoTitle.trim();
  const title =
    post.slug === "types-of-balloons" ||
    baseTitle.includes("Event Wala Dost") ||
    baseTitle.endsWith("| EWD")
      ? baseTitle
      : baseTitle.length <= 42
        ? `${baseTitle} | Event Wala Dost`
        : baseTitle.length <= 54
          ? `${baseTitle} | EWD`
          : baseTitle;
  const canonicalPath = `/blog/${canonicalBlogSlug(post.slug)}/`;
  const url = new URL(canonicalPath, siteUrl).toString();

  return {
    title: {
      absolute: title,
    },
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description: post.metaDescription,
      url,
      siteName,
      images: [
        {
          url: absoluteSocialImage,
          width: socialImageWidth,
          height: socialImageHeight,
          alt: socialImageAlt,
        },
      ],
      locale: "en_IN",
      type: "article",
      publishedTime: publishedIso,
      modifiedTime: updatedIso,
      authors: [post.author],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.metaDescription,
      images: [absoluteSocialImage],
    },
  };
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

function renderParagraphWithLinks(paragraph: string) {
  const parts = paragraph.split(/(\[[^\]]+\]\(\/(?:services|blog)\/[a-z0-9/-]+\/?\))/g);
  if (parts.length === 1) return paragraph;

  return parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\((\/(?:services|blog)\/[a-z0-9/-]+\/?)\)$/);
    if (!match) return part;

    return (
      <Link
        key={`${match[2]}-${index}`}
        href={match[2]}
        className="font-semibold text-purple-700 underline underline-offset-4 transition hover:text-purple-900"
      >
        {match[1]}
      </Link>
    );
  });
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) notFound();

  const relatedBlogs = getRelatedBlogPosts(post.relatedBlogSlugs)
    .filter((related) => related.slug !== post.slug)
    .map((related) => {
    // Preserve the published teaser on the frozen Ahmedabad pricing article.
    if (post.slug !== "balloon-decoration-price-ahmedabad" ||
        related.slug !== "balloon-decoration-ideas-by-budget") return related;

    return {
      ...related,
      title: "Balloon Decoration Ideas by Budget: ₹1,999 to Luxury Event Setups",
      excerpt:
        "Explore balloon decoration ideas for different budgets, from simple home setups starting around ₹1,999 to premium themes and luxury venue decoration.",
    };
  });
  const canonicalUrl = new URL(`/blog/${canonicalBlogSlug(post.slug)}/`, siteUrl).toString();
  const showImage = canShowBlogImage(post.featuredImage);
  const tocItems = post.contentSections.filter(
    (section) => section.level === 2,
  );
  const publishedIso = toIsoDate(post.publishedDate);
  const updatedIso = toIsoDate(post.updatedDate);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: new URL(showImage ? post.featuredImage : ogImage, siteUrl).toString(),
    author: {
      "@type": "Organization",
      name: post.author,
      url: `${siteUrl}/`,
    },
    publisher: {
      "@type": "Organization",
      name: siteName,
      logo: {
        "@type": "ImageObject",
        url: new URL("/images/logo/event-wala-dost-logo.webp", siteUrl).toString(),
        width: 360,
        height: 207,
      },
    },
    datePublished: publishedIso,
    dateModified: updatedIso,
    mainEntityOfPage: canonicalUrl,
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteUrl}/blog/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <main className="bg-[#fffaf7] text-gray-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <article>
        <header className="px-4 py-12 sm:px-6 md:py-16">
          <div className="mx-auto max-w-5xl">
            <nav className="text-sm font-semibold text-gray-500">
              <Link href="/" className="transition hover:text-purple-700">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href="/blog" className="transition hover:text-purple-700">
                Blog
              </Link>
            </nav>

            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.34em] text-purple-600">
              {post.category}
            </p>
            <h1 className="mt-4 text-4xl font-black leading-tight hero-heading-light sm:text-6xl">
              {post.title}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-gray-600 sm:text-lg">
              {post.introduction}
            </p>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-gray-500">
              <span>{post.author}</span>
              <span>
                Published <time dateTime={publishedIso}>{formatDate(post.publishedDate)}</time>
              </span>
              <span>
                Updated <time dateTime={updatedIso}>{formatDate(post.updatedDate)}</time>
              </span>
              <span>{post.readingTime}</span>
            </div>
          </div>
        </header>

        {showImage && (
          <section className="px-4 pb-12 sm:px-6 md:pb-16">
            <div className="mx-auto max-w-6xl">
              <div className="relative min-h-[360px] overflow-hidden rounded-[34px] bg-gray-100 shadow-xl shadow-purple-950/10 sm:min-h-[520px]">
                <FallbackImage
                  src={post.featuredImage}
                  alt={post.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 90vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </section>
        )}

        <section className="px-4 pb-12 sm:px-6 md:pb-16">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[280px_1fr]">
            <aside className="h-fit rounded-[24px] bg-white p-5 shadow-md shadow-purple-950/5 ring-1 ring-black/5 lg:sticky lg:top-24">
              <h2 className="text-sm font-black uppercase tracking-[0.24em] text-purple-600">
                Table of Contents
              </h2>
              <div className="mt-4 flex flex-col gap-3 text-sm font-medium text-gray-600">
                {tocItems.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="transition hover:text-purple-700"
                  >
                    {section.heading}
                  </a>
                ))}
              </div>
            </aside>

            <div className="rounded-[34px] bg-white p-6 shadow-xl shadow-purple-950/5 ring-1 ring-black/5 sm:p-8 md:p-10">
              <div className="space-y-8">
                {post.contentSections.map((section) => {
                  const HeadingTag = section.level === 2 ? "h2" : "h3";

                  return (
                    <section key={section.id} id={section.id}>
                      <HeadingTag
                        className={
                          section.level === 2
                            ? "font-serif text-3xl italic leading-tight gradient-heading sm:text-4xl"
                            : "text-2xl font-black leading-tight text-gray-950"
                        }
                      >
                        {section.heading}
                      </HeadingTag>
                      <div className="mt-4 space-y-4 text-base leading-8 text-gray-700">
                        {section.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{renderParagraphWithLinks(paragraph)}</p>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-12 sm:px-6 md:py-16">
          <div className="mx-auto max-w-5xl">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-purple-600">
              FAQs
            </p>
            <h2 className="mt-3 text-3xl font-black gradient-heading sm:text-5xl">
              Common questions
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {post.faq.map((faq) => (
                <article
                  key={faq.question}
                  className="rounded-[24px] border border-gray-100 bg-white p-5 shadow-md shadow-purple-950/5"
                >
                  <h3 className="text-base font-bold text-gray-950">
                    {faq.question}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-12 sm:px-6 md:py-16">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-purple-600">
              Relevant Services
            </p>
            <h2 className="mt-3 text-3xl font-black gradient-heading sm:text-5xl">
              Plan the decoration
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {post.relatedServiceLinks.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="rounded-[24px] border border-gray-100 bg-[#fffaf7] p-5 text-lg font-black text-gray-950 shadow-md shadow-purple-950/5 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  {service.title}
                  <span className="mt-3 block text-sm font-semibold text-purple-700">
                    View Service -&gt;
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {relatedBlogs.length > 0 ? (
          <section className="px-4 py-12 sm:px-6 md:py-16">
            <div className="mx-auto max-w-7xl">
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-purple-600">
                Related Blogs
              </p>
              <h2 className="mt-3 text-3xl font-black gradient-heading sm:text-5xl">
                Keep reading
              </h2>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {relatedBlogs.map((relatedPost) => (
                  <Link
                    key={relatedPost.slug}
                    href={`/blog/${relatedPost.slug}`}
                    className="rounded-[24px] bg-white p-5 shadow-md shadow-purple-950/5 ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-purple-600">
                      {relatedPost.category}
                    </p>
                    <h3 className="mt-3 text-lg font-black text-gray-950">
                      {relatedPost.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-gray-600">
                      {relatedPost.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="bg-[#120b17] px-4 py-10 text-white sm:px-6 md:py-14">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-yellow-300">
                Booking
              </p>
              <h2 className="mt-3 text-3xl font-black leading-tight gradient-heading sm:text-5xl">
                Want help planning your decoration?
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/72">
                Share your date, city, venue and reference idea. Our team will
                suggest the right Event Wala Dost setup on WhatsApp.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <TrackedWhatsAppLink
                href={createWhatsAppUrl(
                  buildPageWhatsAppMessage({
                    page: "blog",
                    articleTitle: post.title,
                  }),
                )}
                location="blog_cta"
                params={{ article_slug: post.slug, page_type: "blog" }}
                className="inline-flex justify-center rounded-full bg-yellow-400 px-7 py-4 text-sm font-bold text-black transition hover:bg-white"
              >
                Book On WhatsApp
              </TrackedWhatsAppLink>
              <Link
                href="/#services"
                className="inline-flex justify-center rounded-full border border-white/20 px-7 py-4 text-sm font-bold text-white transition hover:border-yellow-300 hover:bg-yellow-300 hover:text-black"
              >
                View Services
              </Link>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
