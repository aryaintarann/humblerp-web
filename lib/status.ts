import { unstable_cache } from "next/cache";
import { parsePlayers } from "@/lib/players";

// The city's own Discord bot shows "Online • 18/64 players" as its status.
// Our gallery bot reads it over the gateway, which needs the Presence Intent.
const LOGIN_RESERVE = 200;
const STATUS_BOT_ID = "1578988022240772178";

// updatedAt is when the city bot last set its status, readAt is when we looked.
export type ServerStatus = { players: number; slots: number; updatedAt: number | null; readAt: number };
type BotStatus = { state: string; updatedAt: number | null };

async function readBotStatus(): Promise<BotStatus | null> {
  const token = process.env.DISCORD_BOT_TOKEN;
  const channel = process.env.DISCORD_GALLERY_CHANNEL_ID;
  if (!token || !channel) return null;
  const api = async (path: string) => {
    const res = await fetch(`https://discord.com/api/v10${path}`, {
      headers: { Authorization: `Bot ${token}` },
      signal: AbortSignal.timeout(5000),
    });
    return res.ok ? res.json() : null;
  };
  // last line of defence, shared by every server instance: stop logging in long before Discord resets the token
  const gateway = await api("/gateway/bot");
  if (!gateway) return fail("Discord REST tidak menjawab");
  if (gateway.session_start_limit.remaining < LOGIN_RESERVE) return fail("jatah login menipis");
  const guild_id = (await api(`/channels/${channel}`))?.guild_id;
  if (!guild_id) return fail("channel tidak terbaca");

  return new Promise((resolve) => {
    const ws = new WebSocket("wss://gateway.discord.gg/?v=10&encoding=json");
    let finished = false;
    const done = (status: BotStatus | null) => {
      finished = true;
      clearTimeout(timer);
      ws.close();
      resolve(status);
    };
    const timer = setTimeout(() => done(fail("gateway tidak menjawab 8 detik")), 8000);
    ws.onerror = () => finished || done(fail("gateway error"));
    ws.onclose = (event) => finished || done(fail(`gateway ditutup, kode ${event.code}`));
    ws.onmessage = ({ data }) => {
      const { op, t, d } = JSON.parse(String(data));
      if (op === 9) done(fail("sesi ditolak"));
      if (op === 10) {
        const properties = { os: "linux", browser: "web", device: "web" };
        ws.send(JSON.stringify({ op: 2, d: { token, intents: (1 << 0) | (1 << 8), properties } }));
      }
      if (t === "READY") {
        ws.send(JSON.stringify({ op: 8, d: { guild_id, user_ids: [STATUS_BOT_ID], presences: true } }));
      }
      if (t === "GUILD_MEMBERS_CHUNK") {
        const bot = d.presences?.[0];
        const activity = bot?.activities.find((a: { type: number }) => a.type === 4);
        done(activity?.state ? { state: activity.state, updatedAt: activity.created_at ?? null } : null);
      }
    };
  });
}

// A failed read (Discord slow, connection dropped) is not the same as the city being offline.
let lastGood: ServerStatus | null = null;
const KEEP_LAST_GOOD = 10 * 60_000;

async function readStatus(): Promise<ServerStatus | null> {
  const bot = await readBotStatus().catch((error) => fail(String(error)));
  if (!bot) return lastGood && Date.now() - lastGood.readAt < KEEP_LAST_GOOD ? lastGood : null;
  const players = parsePlayers(bot.state);
  lastGood = players && { ...players, updatedAt: bot.updatedAt, readAt: Date.now() };
  return lastGood;
}

function fail(reason: string) {
  console.warn("[status kota]", reason);
  return null;
}

// One login per instance per 100s, even when many requests miss the cache at once.
let latest: { at: number; value: Promise<ServerStatus | null> } | undefined;
function readOnce() {
  if (!latest || Date.now() - latest.at > 100_000) latest = { at: Date.now(), value: readStatus() };
  return latest.value;
}

// Discord allows 1000 gateway logins a day, and going over resets the bot token.
// Keep this cache at 120s or more; failures are cached too.
export const getStatus = unstable_cache(readOnce, ["city-status-v2"], { revalidate: 120 });
