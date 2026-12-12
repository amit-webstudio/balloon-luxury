import ServiceGalleryGrid from "./ServiceGalleryGrid";

type GalleryImage = {
  src: string;
  alt: string;
};

type WeddingGalleryProps = {
  images: GalleryImage[];
};

export default function WeddingGallery({ images }: WeddingGalleryProps) {
  return (
    <ServiceGalleryGrid
      eyebrow="Wedding & Engagement Gallery"
      title="Stages, backdrops and entrances styled for the moment"
      images={images}
    />
  );
}
