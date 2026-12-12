import ServiceGalleryGrid from "./ServiceGalleryGrid";

type GalleryImage = {
  src: string;
  alt: string;
};

type BabyShowerGalleryProps = {
  images: GalleryImage[];
};

export default function BabyShowerGallery({ images }: BabyShowerGalleryProps) {
  return (
    <ServiceGalleryGrid
      eyebrow="Baby Shower Gallery"
      title="Soft welcome moments, styled with care"
      images={images}
    />
  );
}
