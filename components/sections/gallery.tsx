import { GalleryRow } from "@/components/sections/gallery-row";
import { Section } from "@/components/ui/section";
import { getPhotos, type Photo } from "@/lib/gallery";

function Row({ title, photos }: { title: string; photos: Photo[] | null }) {
  return (
    <div className="gallery-row">
      {photos?.length ? (
        <GalleryRow title={title} photos={photos} />
      ) : (
        <div className="wrap">
          <h3>{title}</h3>
          <p className="note">
            {photos ? "Belum ada foto di galeri ini." : "Galeri belum bisa dimuat. Coba lagi nanti, atau lihat di Discord."}
          </p>
        </div>
      )}
    </div>
  );
}

export async function Gallery() {
  const [general, bucin] = await Promise.all([
    getPhotos(process.env.DISCORD_GALLERY_CHANNEL_ID),
    getPhotos(process.env.DISCORD_BUCIN_CHANNEL_ID),
  ]);

  return (
    <Section id="galeri" title="Galeri kota" text="Momen terbaru dari warga, langsung dari Discord.">
      <Row title="Warga" photos={general} />
      <Row title="Bucin" photos={bucin} />
    </Section>
  );
}
