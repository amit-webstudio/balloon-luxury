import ServiceGalleryGrid from "./ServiceGalleryGrid";

type GalleryImage = {
  src: string;
  alt: string;
};

type AnniversaryGalleryProps = {
  images: GalleryImage[];
};

export default function AnniversaryGallery({ images }: AnniversaryGalleryProps) {
  return (
    <ServiceGalleryGrid
      eyebrow="Romantic Gallery"
      title="Romantic setups, styled for two"
      images={images}
    />
  );
}
