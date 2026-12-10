"use client";

import { useEffect, useRef } from "react";

/**
 * Fixed backdrop behind the page:
 * - two blurred lights (amber, blue) drifting slowly, on every screen size;
 * - a soft amber glow that follows the cursor (large screens with a fine pointer).
 * Both stop under prefers-reduced-motion (see globals.css).
 */
export function Background() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glow.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--x", `${e.clientX}px`);
        el.style.setProperty("--y", `${e.clientY}px`);
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="aurora-a absolute -left-[10vw] -top-[20vh] size-[42vw] min-w-80 min-h-80 rounded-full bg-accent opacity-[0.10] blur-[120px]" />
      <div className="aurora-b absolute -bottom-[25vh] -right-[8vw] size-[38vw] min-w-72 min-h-72 rounded-full bg-aurora opacity-[0.09] blur-[120px]" />
      <div ref={glow} className="cursor-glow absolute inset-0 hidden lg:block" />
    </div>
  );
}
