// Server only: reads DISCORD_BOT_TOKEN, so never import this from a "use client" file.
export type Photo = { id: string; thumb: string; full: string; original: string; width: number; height: number; date: string };

type Message = {
  timestamp: string;
  attachments: { id: string; url: string; proxy_url: string; content_type?: string; width?: number; height?: number }[];
};

// Discord's media proxy resizes on request, so no image passes through our own server.
function resized(url: string, width: number, height: number, target: number) {
  const w = Math.min(target, width);
  const u = new URL(url);
  u.searchParams.set("format", "webp");
  u.searchParams.set("width", String(w));
  u.searchParams.set("height", String(Math.round((height * w) / width)));
  return u.toString();
}

// Newest images of a channel, or null when Discord cannot be read.
export async function getPhotos(channelId: string | undefined, limit = 16): Promise<Photo[] | null> {
  const token = process.env.DISCORD_BOT_TOKEN;
  if (!token || !channelId) return null;
  try {
    const res = await fetch(`https://discord.com/api/v10/channels/${channelId}/messages?limit=100`, {
      headers: { Authorization: `Bot ${token}` },
      // attachment links expire after about a day, so refetch hourly
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error(`Galeri: Discord menjawab ${res.status} untuk channel ${channelId}`);
      return null;
    }
    const messages: Message[] = await res.json();
    return messages
      .flatMap((m) =>
        m.attachments.flatMap((a) =>
          a.content_type?.startsWith("image/") && a.width && a.height
            ? [{
                id: a.id,
                thumb: resized(a.proxy_url, a.width, a.height, 640),
                full: resized(a.proxy_url, a.width, a.height, 1600),
                original: a.url,
                width: a.width,
                height: a.height,
                date: new Date(m.timestamp).toLocaleDateString("id-ID", { dateStyle: "long", timeZone: "Asia/Jakarta" }),
              }]
            : [],
        ),
      )
      .slice(0, limit);
  } catch (error) {
    console.error("Galeri: gagal mengambil foto", error);
    return null;
  }
}
