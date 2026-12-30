import { getPhotos } from "@/lib/gallery";

// A permanent link per photo: Discord's own links expire, so look up the current one each time.
// Only ids found in the two gallery channels are served.
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const channels = [process.env.DISCORD_GALLERY_CHANNEL_ID, process.env.DISCORD_BUCIN_CHANNEL_ID];
  const lists = await Promise.all(channels.map((channel) => getPhotos(channel, Infinity)));
  const photo = lists.flatMap((list) => list ?? []).find((p) => p.id === id);
  if (!photo) return new Response("Foto tidak ditemukan.", { status: 404 });

  if (!new URL(request.url).searchParams.has("unduh")) return Response.redirect(photo.original, 302);

  // browsers ignore <a download> across domains, so the file is streamed through here
  const file = await fetch(photo.original, { cache: "no-store" });
  if (!file.ok) return new Response("Foto gagal diambil dari Discord.", { status: 502 });
  const type = file.headers.get("content-type") ?? "image/png";
  const extension = type.split("/")[1]?.replace("jpeg", "jpg") ?? "png";
  return new Response(file.body, {
    headers: {
      "Content-Type": type,
      // a photo never changes, so the CDN answers repeat downloads instead of this function
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "Content-Disposition": `attachment; filename="humble-roleplay-${id}.${extension}"`,
    },
  });
}
