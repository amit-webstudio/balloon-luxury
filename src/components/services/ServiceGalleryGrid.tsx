"use client";

import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { trackGalleryOpen } from "../../lib/tracking";
import FallbackImage from "../home/FallbackImage";

const PREVIEW_GALLERY_IMAGE_COUNT = 7;

type GalleryImage = {
  src: string;
  alt: string;
};

type ServiceGalleryGridProps = {
  eyebrow: string;
  title: string;
  images: GalleryImage[];
};

export default function ServiceGalleryGrid({
  eyebrow,
  title,
  images,
}: ServiceGalleryGridProps) {
  const [isFullGalleryOpen, setIsFullGalleryOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const activeIndexRef = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const galleryCount = images.length;
  const shouldUsePreviewGallery = galleryCount > PREVIEW_GALLERY_IMAGE_COUNT;
  const visibleImages = shouldUsePreviewGallery
    ? images.slice(0, PREVIEW_GALLERY_IMAGE_COUNT)
    : images;
  const viewMoreTileImage = shouldUsePreviewGallery
    ? images[PREVIEW_GALLERY_IMAGE_COUNT]
    : null;
  const activeImage =
    activeIndex === null ? null : images[activeIndex] ?? null;

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const showPrevious = useCallback(() => {
    setActiveIndex((currentIndex) =>
      currentIndex === null
        ? currentIndex
        : (currentIndex - 1 + galleryCount) % galleryCount,
    );
  }, [galleryCount]);

  const showNext = useCallback(() => {
    setActiveIndex((currentIndex) =>
      currentIndex === null
        ? currentIndex
        : (currentIndex + 1) % galleryCount,
    );
  }, [galleryCount]);

  useEffect(() => {
    if (activeIndex === null) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [activeIndex, closeLightbox, showNext, showPrevious]);

  useEffect(() => {
    if (!isFullGalleryOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && activeIndexRef.current === null) {
        setIsFullGalleryOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFullGalleryOpen]);

  function openImage(index: number) {
    setActiveIndex(index);
    trackGalleryOpen(String(index + 1));
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (touchStartX === null) return;

    const swipeDistance = event.changedTouches[0].clientX - touchStartX;

    if (Math.abs(swipeDistance) > 50) {
      if (swipeDistance > 0) showPrevious();
      else showNext();
    }

    setTouchStartX(null);
  }

  return (
    <section className="bg-[#f8f3ff] px-4 py-12 sm:px-6 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-purple-600">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-black gradient-heading sm:text-5xl">
            {title}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {visibleImages.map((image, index) => (
            <button
              key={`${image.src}-${index}`}
              type="button"
              onClick={() => openImage(index)}
              aria-label={`Open ${eyebrow.toLowerCase()} image ${index + 1}`}
              className="group relative aspect-[3/2] overflow-hidden rounded-[20px] bg-gray-100 shadow-sm transition hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
            >
              <FallbackImage
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent opacity-80 transition group-hover:opacity-60" />
            </button>
          ))}

          {viewMoreTileImage ? (
            <button
              type="button"
              onClick={() => setIsFullGalleryOpen(true)}
              aria-label={`Open full ${eyebrow.toLowerCase()}`}
              className="group relative flex aspect-[3/2] items-center justify-center overflow-hidden rounded-[20px] bg-gray-100 text-center shadow-sm transition hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
            >
              <FallbackImage
                src={viewMoreTileImage.src}
                alt=""
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/20 transition group-hover:from-black/75 group-hover:via-black/35 group-hover:to-black/15" />
              <span className="relative flex flex-col items-center gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white shadow-lg shadow-black/20 ring-1 ring-white/35 backdrop-blur transition group-hover:scale-105">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14" />
                    <path d="M5 12h14" />
                  </svg>
                </span>
                <span className="text-sm font-black text-white drop-shadow sm:text-base">
                  View More
                </span>
                <span className="text-xs font-semibold text-white/80">
                  Full Gallery
                </span>
              </span>
            </button>
          ) : null}
        </div>
      </div>

      {isFullGalleryOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full ${eyebrow.toLowerCase()}`}
          className="fixed inset-0 z-[9998] overflow-y-auto bg-black/85 p-4 backdrop-blur-sm sm:p-6"
        >
          <div className="mx-auto max-w-7xl">
            <div className="sticky top-0 z-10 -mx-4 mb-4 flex items-center justify-between gap-3 bg-black/70 px-4 py-3 backdrop-blur sm:-mx-6 sm:mb-6 sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-yellow-300">
                  {eyebrow}
                </p>
                <h3 className="text-xl font-black text-white sm:text-2xl">
                  {title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setIsFullGalleryOpen(false)}
                className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {images.map((image, index) => (
                <button
                  key={`${image.src}-${index}-full`}
                  type="button"
                  onClick={() => openImage(index)}
                  aria-label={`Open full ${eyebrow.toLowerCase()} image ${index + 1}`}
                  className="group relative aspect-[3/2] overflow-hidden rounded-[18px] bg-gray-900 shadow-lg transition hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:ring-offset-2 focus:ring-offset-black"
                >
                  <FallbackImage
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent opacity-70 transition group-hover:opacity-45" />
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {activeImage && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${eyebrow} image preview`}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4 sm:p-6"
          onClick={closeLightbox}
          onTouchStart={(event) => setTouchStartX(event.touches[0].clientX)}
          onTouchEnd={handleTouchEnd}
        >
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close gallery preview"
            onClick={closeLightbox}
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-xl font-bold text-white backdrop-blur transition hover:bg-white/25 focus:outline-none focus:ring-2 focus:ring-white"
          >
            X
          </button>

          <button
            type="button"
            aria-label="Show previous gallery image"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-2xl font-bold text-white backdrop-blur transition hover:bg-white/25 focus:outline-none focus:ring-2 focus:ring-white sm:left-6"
          >
            &lt;
          </button>

          <div
            className="relative h-[78vh] w-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <FallbackImage
              src={activeImage.src}
              alt={activeImage.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <button
            type="button"
            aria-label="Show next gallery image"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-2xl font-bold text-white backdrop-blur transition hover:bg-white/25 focus:outline-none focus:ring-2 focus:ring-white sm:right-6"
          >
            &gt;
          </button>
        </div>
      ) : null}
    </section>
  );
}
