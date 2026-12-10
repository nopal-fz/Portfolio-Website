"use client";

import { useEffect, useRef } from "react";

/**
 * Fixed backdrop: a faint dot grid, plus a brighter accent copy of the grid that is
 * revealed in a circle around the cursor (fine pointers, large screens only).
 */
export function Background() {
  const lit = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = lit.current;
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
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <div className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div ref={lit} className="dot-grid-lit absolute inset-0 hidden lg:block" />
    </div>
  );
}
