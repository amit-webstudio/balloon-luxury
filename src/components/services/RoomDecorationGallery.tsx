import ServiceGalleryGrid from "./ServiceGalleryGrid";

type GalleryImage = {
  src: string;
  alt: string;
};

type RoomDecorationGalleryProps = {
  images: GalleryImage[];
};

export default function RoomDecorationGallery({
  images,
}: RoomDecorationGalleryProps) {
  return (
    <ServiceGalleryGrid
      eyebrow="Room & Hotel Gallery"
      title="Private room surprises, styled for the door-open moment"
      images={images}
    />
  );
}
