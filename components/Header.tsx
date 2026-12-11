"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import mountKoodhMediaLogo from "./kmg-logo-mount";
import { site } from "@/lib/site";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/audio-branding", label: "Audio branding" },
  { href: "/photography", label: "Photography" },
  { href: "/#about", label: "About" },
];

/** Floating logo + pill dock. The logo collapses on scroll and plays again every few seconds. */
export default function Header() {
  const logoRef = useRef<HTMLSpanElement>(null);
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const el = logoRef.current;
    if (!el || el.firstChild) return;
    const logo = mountKoodhMediaLogo(el, { autoplay: true, ink: "#fff", ui: "#fff", from: "#B78CFF", to: "#F96F4F" });
    let beat = 0;
    const iv = setInterval(() => {
      if (document.hidden) return;
      beat++;
      const isCompact = document.getElementById("mark")?.classList.contains("compact");
      if (isCompact) (beat % 2 ? logo.bite : logo.replay)();
      else logo.replay();
    }, 9000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const on = () => setCompact(scrollY > 40);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <Link className={`mark${compact ? " compact" : ""}`} id="mark" href="/" aria-label="Koodh Media Group, back to the homepage">
        <span className="clip"><span className="mg-logo" ref={logoRef} /></span>
      </Link>
      <nav className="dock" aria-label="Main">
        {nav.map((n) => (
          <Link key={n.href} className="hide-m" href={n.href}>{n.label}</Link>
        ))}
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
        <span className="sep" />
        <a className="cta" href="#contact">
          Let’s talk{" "}
          <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 7h10M8 3l4 4-4 4" /></svg>
        </a>
      </nav>
      <div id="mobile-menu" className="mnav" hidden={!open}>
        <Link href="/audio-branding">Audio branding</Link>
        <Link href="/photography">Event photography</Link>
        <Link href="/work">Selected work</Link>
        <a href={`mailto:${site.email}`}>Send us an e-mail</a>
      </div>
    </>
  );
}
