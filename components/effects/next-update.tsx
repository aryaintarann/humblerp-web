"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const PERIOD = 120; // seconds, the same as the server cache in lib/status.ts
const RETRY = 10; // the cached page can lag one request behind, so ask again shortly

// Counts down to the next server read, then refreshes the data without reloading the page.
export function NextUpdate({ readAt }: { readAt: number | null }) {
  const router = useRouter();
  const [seconds, setSeconds] = useState<number | null>(null);

  useEffect(() => {
    const start = Date.now();
    // the cap covers a visitor whose clock is behind the server's
    let due = readAt ? Math.min(readAt + PERIOD * 1000, start + PERIOD * 1000) : start + PERIOD * 1000;
    const tick = () => {
      const left = Math.ceil((due - Date.now()) / 1000);
      if (left > 0) return setSeconds(left);
      setSeconds(0);
      if (document.hidden) return;
      due = Date.now() + RETRY * 1000;
      router.refresh();
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [readAt, router]);

  if (seconds === null) return null;
  return <span className="city-next">{seconds ? `Update lagi ${seconds} dtk` : "Memperbarui..."}</span>;
}
