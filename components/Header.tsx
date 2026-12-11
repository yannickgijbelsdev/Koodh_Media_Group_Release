"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import KmgLogo from "./KmgLogo";
import { site } from "@/lib/site";

const nav = [
  { href: "/audio-branding", label: "Audio branding" },
  { href: "/photography", label: "Photography" },
  { href: "/work", label: "Work" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
  }, [open]);

  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <Link href="/" className="hdr-logo" aria-label="Koodh Media Group, back to the homepage">
          <KmgLogo />
        </Link>
        <nav className="hdr-nav" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname.startsWith(n.href) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <a className="btn btn-grad hdr-cta" href={`mailto:${site.email}`}>Let’s talk</a>
        <button className="hdr-toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="burger" />
        </button>
      </div>
      <div id="mobile-menu" className="mnav" hidden={!open}>
        <div className="wrap">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
          <a className="btn btn-grad" href={`mailto:${site.email}`}>Send us an e-mail</a>
        </div>
      </div>
    </header>
  );
}
