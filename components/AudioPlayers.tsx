"use client";

import { useEffect } from "react";

const fmt = (s: number) => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00");
const svg = (d: string) => {
  const ns = "http://www.w3.org/2000/svg";
  const el = document.createElementNS(ns, "svg");
  el.setAttribute("viewBox", "0 0 24 24");
  el.setAttribute("aria-hidden", "true");
  const p = document.createElementNS(ns, "path");
  p.setAttribute("d", d);
  p.setAttribute("fill", "currentColor");
  el.appendChild(p);
  return el;
};
const PLAY = "M8 5.5v13l11-6.5z";
const PAUSE = "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z";

/**
 * Turns the plain <audio> players in an article into the branded pill player.
 * The native element stays in place (hidden) and does the actual playback.
 */
export default function AudioPlayers({ target }: { target: string }) {
  useEffect(() => {
    const root = document.getElementById(target);
    if (!root) return;
    const audios = Array.from(root.querySelectorAll("audio"));
    const cleanups: (() => void)[] = [];

    audios.forEach((el, n) => {
      if (el.dataset.enhanced) return;
      el.dataset.enhanced = "1";
      el.removeAttribute("controls");
      el.preload = "metadata";

      const wrap = document.createElement("div");
      wrap.className = "aplayer";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "aplay";
      btn.setAttribute("aria-label", `Play fragment ${n + 1}`);
      btn.appendChild(svg(PLAY));
      const track = document.createElement("div");
      track.className = "atrack";
      track.setAttribute("role", "slider");
      track.setAttribute("aria-label", "Position");
      track.setAttribute("aria-valuemin", "0");
      track.tabIndex = 0;
      const fill = document.createElement("div");
      fill.className = "afill";
      track.appendChild(fill);
      const time = document.createElement("span");
      time.className = "atime";
      time.textContent = "0:00";
      wrap.append(btn, track, time);
      el.after(wrap);

      const setIcon = (d: string, label: string) => {
        btn.replaceChildren(svg(d));
        btn.setAttribute("aria-label", `${label} fragment ${n + 1}`);
      };
      const upd = () => {
        const pct = el.duration ? (el.currentTime / el.duration) * 100 : 0;
        fill.style.width = `${pct}%`;
        time.textContent = `${fmt(el.currentTime)} / ${fmt(el.duration)}`;
        track.setAttribute("aria-valuemax", String(Math.round(el.duration || 0)));
        track.setAttribute("aria-valuenow", String(Math.round(el.currentTime)));
      };
      const onPlay = () => setIcon(PAUSE, "Pause");
      const onPause = () => setIcon(PLAY, "Play");
      const onClick = () => {
        if (el.paused) {
          audios.forEach((o) => o !== el && o.pause());
          void el.play();
        } else el.pause();
      };
      const seek = (e: MouseEvent) => {
        const r = track.getBoundingClientRect();
        if (el.duration) el.currentTime = ((e.clientX - r.left) / r.width) * el.duration;
      };
      const key = (e: KeyboardEvent) => {
        if (e.key === "ArrowRight") el.currentTime = Math.min(el.duration || 0, el.currentTime + 5);
        if (e.key === "ArrowLeft") el.currentTime = Math.max(0, el.currentTime - 5);
      };
      el.addEventListener("timeupdate", upd);
      el.addEventListener("loadedmetadata", upd);
      el.addEventListener("play", onPlay);
      el.addEventListener("pause", onPause);
      el.addEventListener("ended", onPause);
      btn.addEventListener("click", onClick);
      track.addEventListener("click", seek);
      track.addEventListener("keydown", key);
      cleanups.push(() => {
        el.pause();
        wrap.remove();
        el.setAttribute("controls", "");
        delete el.dataset.enhanced;
      });
    });
    return () => cleanups.forEach((c) => c());
  }, [target]);
  return null;
}
