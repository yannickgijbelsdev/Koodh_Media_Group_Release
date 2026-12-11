"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import mountKoodhMediaLogo from "./kmg-logo-mount";
import { site } from "@/lib/site";

const nav = [
  { href: "/audio-branding", label: "Audio branding" },
  { href: "/photography", label: "Photography" },
  { href: "/work", label: "Work" },
];

/** Plain header that steps aside while you scroll down. */
export default function Header() {
  const logoRef = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const [state, setState] = useState("");
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);
  useEffect(() => {
    const el = logoRef.current;
    if (el && !el.firstChild) mountKoodhMediaLogo(el, { autoplay: true, ink: "#fff", ui: "#fff", from: "#fff", to: "#FF6A4D" });
    let last = scrollY;
    const on = () => {
      const y = scrollY;
      setState(y < 60 ? "" : y > last ? "is-hidden" : "is-solid");
      last = y;
    };
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <header className={`hdr ${open ? "" : state}`}>
        <Link href="/" className="hdr-logo" aria-label="Koodh Media Group, back to the homepage">
          <span ref={logoRef} className="logo" aria-hidden="true" />
        </Link>
        <nav className="hdr-nav" aria-label="Main">
          {nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          <a href="#contact">Contact</a>
        </nav>
        <button className="hdr-menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
      </header>
      <div id="menu" className="menu" hidden={!open}>
        <nav aria-label="Menu">
          {nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        </nav>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </div>
    </>
  );
}
