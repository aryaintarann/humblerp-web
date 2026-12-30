import Link from "next/link";
import { getStatus } from "@/lib/status";

// Shares the cached reading of the city panel, so it costs no extra Discord login.
export async function OnlineChip() {
  const status = await getStatus();
  if (!status) return null;
  return (
    <Link className="chip" href="/#kota">
      <strong>{status.players}</strong> warga online
    </Link>
  );
}
