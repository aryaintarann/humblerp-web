// "🟢 Online • 18/64 players" -> { players: 18, slots: 64 }; anything else counts as offline.
export function parsePlayers(text: string | null) {
  const match = text?.match(/(\d+)\s*\/\s*(\d+)\s*players/i);
  if (!match || /offline/i.test(text!)) return null;
  const players = Number(match[1]);
  const slots = Number(match[2]);
  return slots > 0 ? { players, slots } : null;
}
