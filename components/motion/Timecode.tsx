"use client";

import { useEffect, useRef } from "react";

/** A running timecode (HH:MM:SS:FF) that follows the scroll position of its section. */
export default function Timecode({ seconds = 48 }: { seconds?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    const host = el?.closest<HTMLElement>("[data-progress]");
    if (!el || !host) return;
    const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");
    let raf = 0;
    const tick = () => {
      const r = host.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - innerHeight)));
      const t = p * seconds + (performance.now() / 1000) % 1 * 0.04;
      el.textContent = `00:${pad(t / 60)}:${pad(t % 60)}:${pad((t * 25) % 25)}`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seconds]);
  return <span ref={ref} className="tc">00:00:00:00</span>;
}
