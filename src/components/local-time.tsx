"use client";

import { useEffect, useState } from "react";

/** "Sidoarjo, Indonesia · 14:32 WIB", refreshed every 30 seconds. */
export function LocalTime({ place, timeZone }: { place: string; timeZone: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, [timeZone]);

  return (
    <p className="flex items-center gap-2 font-mono text-xs text-muted">
      <span aria-hidden="true" className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex size-2 rounded-full bg-accent" />
      </span>
      {place}
      {time && <span>· {time} WIB</span>}
    </p>
  );
}
