"use client";

import { useEffect, useRef, useState } from "react";

/** Plays a real fragment from one of our imaging packages. */
export default function PlayButton({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  useEffect(() => {
    const a = ref.current;
    if (!a) return;
    const up = () => setT(a.duration ? a.currentTime / a.duration : 0);
    const end = () => { setPlaying(false); setT(0); };
    a.addEventListener("timeupdate", up);
    a.addEventListener("ended", end);
    return () => { a.removeEventListener("timeupdate", up); a.removeEventListener("ended", end); };
  }, []);
  const toggle = () => {
    const a = ref.current;
    if (!a) return;
    if (a.paused) { void a.play(); setPlaying(true); } else { a.pause(); setPlaying(false); }
  };
  return (
    <button type="button" className={`play${playing ? " is-playing" : ""}`} onClick={toggle} style={{ ["--t" as string]: t }}>
      <span className="play-ico" aria-hidden="true">
        {playing ? <svg viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg> : <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" /></svg>}
      </span>
      <span>{playing ? "Pause" : label}</span>
      <audio ref={ref} src={src} preload="none" />
    </button>
  );
}
