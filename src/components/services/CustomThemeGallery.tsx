import ServiceGalleryGrid from "./ServiceGalleryGrid";

type GalleryImage = {
  src: string;
  alt: string;
};

type CustomThemeGalleryProps = {
  images: GalleryImage[];
};

export default function CustomThemeGallery({ images }: CustomThemeGalleryProps) {
  return (
    <ServiceGalleryGrid
      eyebrow="Custom Theme Gallery"
      title="Event themes shaped around venues, references and guest flow"
      images={images}
    />
  );
}
