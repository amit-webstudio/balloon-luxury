"use client";

import { businessConfig } from "../../lib/business";
import Image from "next/image";
import {
  useMemo,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  getCityReviews,
  getHomepageReviews,
  getReviewSummary,
  type ReviewEntry,
} from "../../lib/reviews";
import { getCitySlug } from "../../lib/cityMedia";
import { supportedCities, type SupportedCitySlug } from "../../lib/seo";

const CARD_GAP_PX = 20;
const STAR_PERCENTAGE_MAX = 100;
const STAR_COUNT = 5;
const STAR_PATH =
  "M12 2.5l2.94 5.96 6.58.96-4.76 4.64 1.12 6.55L12 17.52l-5.88 3.09 1.12-6.55-4.76-4.64 6.58-.96L12 2.5z";

function isSupportedReviewCitySlug(value: string): value is SupportedCitySlug {
  return supportedCities.some((city) => city.slug === value);
}

function getVisibleReviews(city: string) {
  const citySlug = getCitySlug(city);

  if (!city || city === "India") return getHomepageReviews();

  return isSupportedReviewCitySlug(citySlug) ? getCityReviews(citySlug) : [];
}

function formatRating(rating: number) {
  return Number.isInteger(rating) ? String(rating) : rating.toFixed(1);
}

function FractionalStar({ fillPercent }: { fillPercent: number }) {
  return (
    <span
      className="relative inline-block h-5 w-5 shrink-0"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        className="absolute inset-0 h-full w-full fill-slate-200"
        aria-hidden="true"
      >
        <path d={STAR_PATH} />
      </svg>

      <span
        className="absolute inset-y-0 left-0 overflow-hidden"
        style={{ width: `${fillPercent}%` }}
      >
        <svg
          viewBox="0 0 24 24"
          className="absolute left-0 top-0 h-5 w-5 max-w-none fill-orange-500"
          aria-hidden="true"
        >
          <path d={STAR_PATH} />
        </svg>
      </span>
    </span>
  );
}

function RatingStars({
  rating,
}: {
  rating: number;
  variant?: "default" | "summary";
}) {
  return (
    <div
      className="mb-3 inline-flex gap-1"
      aria-label={`Rated ${formatRating(rating)} out of 5`}
    >
      {Array.from({ length: STAR_COUNT }, (_, index) => {
        const fillPercentage = Math.max(
          0,
          Math.min(STAR_PERCENTAGE_MAX, (rating - index) * STAR_PERCENTAGE_MAX),
        );

        return <FractionalStar key={index} fillPercent={fillPercentage} />;
      })}
    </div>
  );
}

function ReviewCardFrame({
  review,
  hiddenFromAccessibility = false,
  compact = false,
}: {
  review: ReviewEntry;
  hiddenFromAccessibility?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      data-review-slide="true"
      className={`w-[calc(100vw-48px)] min-w-0 flex-[0_0_auto] ${
        compact
          ? "max-w-[480px] sm:w-[clamp(340px,40vw,440px)]"
          : "max-w-[520px] sm:w-[clamp(360px,42vw,480px)]"
      }`}
    >
      <ReviewCard
        review={review}
        hiddenFromAccessibility={hiddenFromAccessibility}
        compact={compact}
      />
    </div>
  );
}

function ReviewCard({
  review,
  hiddenFromAccessibility = false,
  compact = false,
}: {
  review: ReviewEntry;
  hiddenFromAccessibility?: boolean;
  compact?: boolean;
}) {
  return (
    <article
      aria-hidden={hiddenFromAccessibility ? "true" : undefined}
      className={`flex flex-col rounded-[24px] border border-gray-200 bg-white shadow-md ${
        compact ? "min-h-[18.5rem] p-4 md:min-h-[19rem]" : "min-h-[20rem] p-5 md:min-h-[21rem]"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className={`${compact ? "h-14 w-14" : "h-16 w-16"} flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-yellow-200 bg-yellow-500 font-bold text-black`}>
          {review.customerImage ? (
            <Image
              src={review.customerImage}
              alt={`${review.customerName} customer review`}
              width={64}
              height={64}
              sizes="64px"
              className="h-full w-full object-cover object-center"
            />
          ) : (
            review.customerName.charAt(0)
          )}
        </div>

        <div className="min-w-0">
          <h3 className="break-words font-bold leading-snug text-black">
            {review.customerName}
          </h3>
          <p className="mt-1 break-words text-sm leading-5 text-gray-500">
            {review.area}
          </p>
          <p className="break-words text-sm font-semibold text-gray-700">
            {review.cityName}
          </p>
          {review.isVerified ? (
            <p className="mt-2 inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              Verified Customer
            </p>
          ) : null}
        </div>
      </div>

      <div className={compact ? "mt-3" : "mt-4"}>
        <RatingStars rating={review.rating} />
        <p className="text-sm font-semibold text-gray-800">
          {formatRating(review.rating)} / 5
        </p>
      </div>

      <p className={`${compact ? "mt-3 leading-6" : "mt-4 leading-relaxed"} text-sm text-gray-600`}>
        {review.reviewText}
      </p>

      <p className={`${compact ? "mt-2" : "mt-3"} text-xs font-medium leading-relaxed text-gray-500`}>
        Service: {review.serviceName}
      </p>
    </article>
  );
}

export default function Reviews({
  city = "India",
}: {
  city?: string;
}) {
  const reviews = useMemo(() => getVisibleReviews(city), [city]);
  const summary = useMemo(() => getReviewSummary(reviews), [reviews]);
  const hasReviews = reviews.length > 0;
  const isHomepage = !city || city === "India";
  const rating = isHomepage ? businessConfig.rating : summary.averageRating;
  const sectionLabel = city === "India" ? "Across Cities" : city;
  const useCompactSizing = true;
  const [isTouchPaused, setIsTouchPaused] = useState(false);

  const pauseTouchAutoplay = () => setIsTouchPaused(true);
  const resumeTouchAutoplay = () => setIsTouchPaused(false);
  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") return;
    pauseTouchAutoplay();
  };

  if (!isHomepage && !hasReviews) return null;

  return (
    <section
      id="reviews"
      className={`scroll-mt-28 overflow-hidden bg-gradient-to-b from-white via-yellow-50 to-white px-4 sm:px-6 lg:scroll-mt-32 ${
        useCompactSizing
          ? "py-12 pt-14 sm:py-14 sm:pt-16 lg:py-16 lg:pt-20"
          : "py-16 pt-20 sm:py-20 sm:pt-24 lg:py-24 lg:pt-28"
      }`}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:gap-5 md:gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start">
        <div className={`w-full rounded-[28px] bg-gradient-to-br from-yellow-500 via-yellow-400 to-yellow-600 text-black shadow-lg lg:w-[280px] lg:min-w-[280px] lg:self-start ${
          useCompactSizing ? "p-4 sm:p-5" : "p-5 sm:p-6"
        }`}>
          <p className="text-xs font-bold uppercase tracking-[3px]">
            ★ Reviews
          </p>

          <h2 className="mt-2 text-2xl font-black leading-[0.98] sm:text-3xl">
            <span>Loved by</span>
            <br />
            <span className="bg-gradient-to-r from-orange-700 via-fuchsia-700 to-red-950 bg-clip-text text-transparent">
              <span className="whitespace-nowrap">2 Lakh+</span> customers
            </span>
            <br />
            <span>across India</span>
          </h2>

          {hasReviews && rating !== null ? (
            <>
              <div className={`${useCompactSizing ? "mt-4" : "mt-7"} flex items-end gap-3`}>
                <h3 className={`${useCompactSizing ? "text-5xl" : "text-6xl"} font-black`}>
                  {rating.toFixed(1)}
                </h3>

                <div className="pb-2">
                  <RatingStars
                    rating={rating}
                    variant="summary"
                  />
                </div>
              </div>

              <p className={`${useCompactSizing ? "mt-2" : "mt-3"} text-sm font-semibold leading-relaxed`}>
                {isHomepage ? "Overall customer rating" : summary.count >= 10
                  ? "Based on 10+ verified customer reviews"
                  : `Based on ${summary.count} verified customer review${summary.count === 1 ? "" : "s"}`}
              </p>

              <div className={`${useCompactSizing ? "mt-3" : "mt-4"} space-y-2`}>
                <div className="rounded-2xl border border-white/25 bg-white/20 px-4 py-2.5 backdrop-blur-sm">
                  <p className="text-sm font-bold leading-snug">
                    2 Lakh+ happy customers
                  </p>
                  <p className="mt-1 text-xs font-semibold leading-snug opacity-80">
                    {city === "Ahmedabad" ? "Across 14 cities" : "Serving 51 cities"}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/25 bg-white/20 px-4 py-2.5 backdrop-blur-sm">
                  <p className="text-sm font-bold leading-snug">
                    All reviews verified
                  </p>
                  <p className="mt-1 text-xs font-semibold leading-snug opacity-80">
                    From real bookings only
                  </p>
                </div>
              </div>
            </>
          ) : (
            <p className={`${useCompactSizing ? "mt-5" : "mt-8"} text-sm leading-relaxed`}>
              Homepage reviews will appear here after the verified review data
              is added to the central review registry.
            </p>
          )}
        </div>

        <div className="min-w-0 overflow-hidden">
          <div className={`${useCompactSizing ? "mb-4" : "mb-6"} flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between`}>
            <div>
              <h2 className="text-2xl font-black sm:text-3xl md:text-4xl gradient-heading">
                What Customers Say
              </h2>

              <p className="mt-2 text-gray-600">
                {hasReviews
                  ? `Reviews from ${sectionLabel}`
                  : "No public review cards are shown until homepage reviews are verified."}
              </p>
            </div>
          </div>

          {hasReviews ? (
            reviews.length === 1 ? (
              <div className="flex flex-wrap gap-5">
                <ReviewCardFrame review={reviews[0]} compact={useCompactSizing} />
              </div>
            ) : (
              <div
                data-review-viewport="true"
                aria-label="Customer review cards"
                className="reviews-marquee-viewport relative"
                onPointerDown={handlePointerDown}
                onPointerUp={resumeTouchAutoplay}
                onPointerCancel={resumeTouchAutoplay}
                onTouchStart={pauseTouchAutoplay}
                onTouchEnd={resumeTouchAutoplay}
                onTouchCancel={resumeTouchAutoplay}
              >
                <div
                  data-review-track="true"
                  className={`reviews-marquee-track ${
                    isTouchPaused ? "is-touch-paused" : ""
                  }`}
                >
                  <div
                    className="reviewsGroup flex shrink-0 flex-row flex-nowrap"
                    style={{
                      gap: `${CARD_GAP_PX}px`,
                      paddingRight: `${CARD_GAP_PX}px`,
                    }}
                  >
                    {reviews.map((review) => (
                      <ReviewCardFrame key={review.id} review={review} compact={useCompactSizing} />
                    ))}
                  </div>

                  <div
                    className="reviewsGroup flex shrink-0 flex-row flex-nowrap"
                    style={{
                      gap: `${CARD_GAP_PX}px`,
                      paddingRight: `${CARD_GAP_PX}px`,
                    }}
                    aria-hidden="true"
                  >
                    {reviews.map((review) => (
                      <ReviewCardFrame
                        key={`${review.id}-duplicate`}
                        review={review}
                        hiddenFromAccessibility
                        compact={useCompactSizing}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )
          ) : null}
        </div>
      </div>
    </section>
  );
}
