import ServiceGalleryGrid from "./ServiceGalleryGrid";

type GalleryImage = {
  src: string;
  alt: string;
};

type CorporateEventsGalleryProps = {
  images: GalleryImage[];
};

export default function CorporateEventsGallery({
  images,
}: CorporateEventsGalleryProps) {
  return (
    <ServiceGalleryGrid
      eyebrow="Corporate Event Gallery"
      title="Branded event spaces, styled with a professional finish"
      images={images}
    />
  );
}
