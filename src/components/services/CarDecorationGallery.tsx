import ServiceGalleryGrid from "./ServiceGalleryGrid";

type GalleryImage = {
  src: string;
  alt: string;
};

type CarDecorationGalleryProps = {
  images: GalleryImage[];
};

export default function CarDecorationGallery({
  images,
}: CarDecorationGalleryProps) {
  return (
    <ServiceGalleryGrid
      eyebrow="Car Decoration Gallery"
      title="Car boot surprises, styled for the reveal"
      images={images}
    />
  );
}
