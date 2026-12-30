"use client";

import { useEffect, useState } from "react";

const relative = new Intl.RelativeTimeFormat("id-ID", { numeric: "auto" });

function describe(time: number) {
  const minutes = Math.floor((Date.now() - time) / 60000);
  if (minutes < 1) return "baru saja";
  if (minutes < 60) return relative.format(-minutes, "minute");
  if (minutes < 1440) return relative.format(-Math.floor(minutes / 60), "hour");
  return relative.format(-Math.floor(minutes / 1440), "day");
}

// The page is cached, so "how long ago" has to be worked out in the visitor's browser.
export function TimeAgo({ time, fallback }: { time: number; fallback: string }) {
  const [text, setText] = useState(fallback);

  useEffect(() => {
    const tick = () => setText(describe(time));
    tick();
    const timer = setInterval(tick, 30000);
    return () => clearInterval(timer);
  }, [time]);

  return <time dateTime={new Date(time).toISOString()}>{text}</time>;
}
