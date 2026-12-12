import ServiceGalleryGrid from "./ServiceGalleryGrid";

type GalleryImage = {
  src: string;
  alt: string;
};

type BirthdayGalleryProps = {
  images: GalleryImage[];
};

export default function BirthdayGallery({ images }: BirthdayGalleryProps) {
  return (
    <ServiceGalleryGrid
      eyebrow="Birthday Gallery"
      title="Birthday setups, styled for the camera"
      images={images}
    />
  );
}
