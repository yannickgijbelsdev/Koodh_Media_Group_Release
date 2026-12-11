import Image from "next/image";
import Link from "next/link";
import Tunnel from "./motion/Tunnel";
import * as V from "@/lib/visuals";
import { isSafeImage, type ClaraItem } from "@/lib/clara";
import { localPhoto } from "@/lib/work";
import { mailto, type Banner, type Discipline, type Visual as VisualName } from "@/lib/site";

const visualHtml: Record<VisualName, string> = {
  sweepers: V.vis_sweepers,
  jingles: V.vis_jingles,
  photography: V.vis_photography,
  drone: V.vis_drone,
};

export function Eyebrow({ children }: { children: string }) {
  return <span className="eyebrow" dangerouslySetInnerHTML={{ __html: `${V.beak} ${children}` }} />;
}

export function Arrow() {
  return <span className="go" dangerouslySetInnerHTML={{ __html: V.arrow }} />;
}

export function Visual({ name }: { name: VisualName }) {
  return <div className="vis-wrap" dangerouslySetInnerHTML={{ __html: visualHtml[name] }} />;
}

/** Full-screen sticky banner with its own animated interface (waveform, mixer, camera, drone). */
export function ServiceBanner({ b, d, i, heading = "h3", link = true }: { b: Banner; d: Discipline; i: number; heading?: "h2" | "h3"; link?: boolean }) {
  const H = heading;
  return (
    <article className="sv" style={{ ["--i" as string]: i }}>
      <div className="sv-t">
        <span className="k">{b.kicker}</span>
        <H>{b.title}</H>
        <p className="what">{b.what}</p>
        <p>{b.text}</p>
        <ul>{b.points.map((p) => <li key={p}>{p}</li>)}</ul>
        <div className="sv-actions">
          {link ? (
            <Link className="btn white" href={`/${d.slug}`} aria-label={`More about ${d.name}`}>Learn more <Arrow /></Link>
          ) : (
            <a className="btn white" href={mailto(b.title)}>{b.cta} <Arrow /></a>
          )}
          {link && <a className="btn glass" href={mailto(b.title)}>{b.cta}</a>}
        </div>
      </div>
      <Visual name={b.visual} />
    </article>
  );
}

/** Projects as stacked banners with a photo in a circle, rendered on the server from Clara. */
export function WorkStack({ items }: { items: ClaraItem[] }) {
  const variants = ["a", "b", "c", "d"];
  return (
    <div className="stack">
      {items.map((it, i) => {
        const src = isSafeImage(it.image_url) ? it.image_url : localPhoto[it.slug];
        return (
          <article key={it.id} className={`sc news ${variants[i % 4]}`} style={{ ["--i" as string]: i }}>
            <div className="l"><div><h3>{it.title}</h3></div></div>
            <div className="circle">{src ? <Image src={src} alt="" width={680} height={680} sizes="(max-width: 820px) 52vw, 340px" /> : null}</div>
            <div className="r"><Link className="visit" href={`/nieuws/${it.slug}`}>View project <i>→</i></Link></div>
          </article>
        );
      })}
    </div>
  );
}

export function PageHead({
  crumbs, title, lead, small = false, children, seed = 41,
}: { crumbs: { href?: string; label: string }[]; title: string; lead?: string; small?: boolean; children?: React.ReactNode; seed?: number }) {
  return (
    <header className={`phead${small ? " small" : ""}`}>
      <Tunnel n={small ? 18 : 26} seed={seed} speed={small ? 70 : 100} />
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb" data-reveal="left">
          {crumbs.map((c, i) => (
            <span key={c.label}>
              {i > 0 && <span aria-hidden="true">/ </span>}
              {c.href ? <Link href={c.href}>{c.label}</Link> : c.label}
            </span>
          ))}
        </nav>
        <h1 data-reveal="blur">{title}</h1>
        {lead && <p className="lead" data-reveal="up">{lead}</p>}
        {children}
      </div>
    </header>
  );
}
