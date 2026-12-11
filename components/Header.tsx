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

export default function Header() {
  const logoRef = useRef<HTMLSpanElement>(null);
  const [float, setFloat] = useState(false);
  const [open, setOpen] = useState(false);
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
    if (el && !el.firstChild) mountKoodhMediaLogo(el, { autoplay: true, ink: "#fff", ui: "#fff", from: "#B99CFF", to: "#FF6A4D" });
    const on = () => setFloat(scrollY > 80);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`hdr${float ? " is-float" : ""}${open ? " is-open" : ""}`}>
      <div className="hdr-bar">
        <Link href="/" className="hdr-logo" aria-label="Koodh Media Group, back to the homepage">
          <span ref={logoRef} className="logo" aria-hidden="true" />
        </Link>
        <nav className="hdr-nav" aria-label="Main">
          {nav.map((n) => <Link key={n.href} href={n.href} className="ul" aria-current={pathname === n.href ? "page" : undefined}>{n.label}</Link>)}
        </nav>
        <a className="rec-pill hdr-cta" href={`mailto:${site.email}`}><i aria-hidden="true" />Let’s talk</a>
        <button className="hdr-burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <i aria-hidden="true" /><i aria-hidden="true" />
        </button>
      </div>
      <div id="menu" className="menu" hidden={!open}>
        <ul className="menu-list">
          {[...nav, { href: "/#contact", label: "Contact" }].map((n, i) => (
            <li key={n.href} style={{ ["--i" as string]: i }}><Link href={n.href}>{n.label}</Link></li>
          ))}
        </ul>
        <a className="menu-mail" href={`mailto:${site.email}`}>{site.email}</a>
      </div>
    </header>
  );
}
