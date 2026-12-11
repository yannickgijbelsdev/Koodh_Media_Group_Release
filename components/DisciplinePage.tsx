import Image from "next/image";
import Link from "next/link";
import JsonLd from "./JsonLd";
import Words from "./Words";
import { disciplines, mailto, site, type Discipline } from "@/lib/site";
import { isSafeImage } from "@/lib/clara";
import { getWork, localPhoto } from "@/lib/work";

const FADERS = [
  { l: "VO", v: 0.82 }, { l: "MUS", v: 0.55 }, { l: "FX", v: 0.7 }, { l: "BED", v: 0.38 }, { l: "MST", v: 0.9 },
];
const SHEET = [
  "/img/photos/festival-stage.webp", "/img/photos/genk-on-stage.webp", "/img/photos/stage-silhouette.webp",
  "/img/photos/uplite.webp", "/img/photos/ovb-studio.webp", "/img/photos/grk-studio.webp",
  "/img/photos/genk-on-stage.webp", "/img/photos/festival-stage.webp", "/img/photos/stage-silhouette.webp",
];

function Art({ kind, i }: { kind: string; i: number }) {
  if (kind === "sweepers" || kind === "jingles") {
    return (
      <div className="block-art" data-reveal="on" aria-hidden="true">
        <div className="mixer">
          {FADERS.map((f, k) => (
            <div key={f.l} style={{ ["--i" as string]: k, ["--v" as string]: kind === "jingles" ? 1 - f.v * 0.6 : f.v }}>
              <span className="knob" /><small>{f.l}</small>
            </div>
          ))}
        </div>
      </div>
    );
  }
  const offset = kind === "drone" ? 3 : 0;
  return (
    <div className="block-art" data-reveal="on" aria-hidden="true">
      <div className="sheet">
        {SHEET.map((src, k) => (
          <span key={k} style={{ ["--i" as string]: k }}>
            <Image src={SHEET[(k + offset + i) % SHEET.length]} alt="" fill sizes="(max-width: 860px) 33vw, 16vw" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default async function DisciplinePage({ d }: { d: Discipline }) {
  const work = (await getWork()).slice(0, 4);
  const other = disciplines.find((x) => x.slug !== d.slug)!;
  const audio = d.slug === "audio-branding";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Service", name: d.seoTitle, description: d.seoDescription, url: `${site.url}/${d.slug}`, provider: { "@id": `${site.url}/#org` }, areaServed: ["Netherlands", "Belgium"] },
            { "@type": "BreadcrumbList", itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: site.url },
              { "@type": "ListItem", position: 2, name: d.name, item: `${site.url}/${d.slug}` },
            ] },
          ],
        }}
      />
      <section className="phero">
        <div className="bg">
          <Image src={audio ? "/img/photos/grk-studio.webp" : "/img/photos/festival-stage.webp"} alt="" fill priority sizes="100vw" />
          {!audio && <div className="viewfinder"><i /><i /><i /><i /><b /><span>1/500 · f/2.8 · ISO 3200</span></div>}
        </div>
        {audio && (
          <svg className="scope" viewBox="0 0 560 160" aria-hidden="true">
            <defs><linearGradient id="scopeGrad" x1="0" x2="1"><stop offset="0" stopColor="#B99CFF" /><stop offset="1" stopColor="#FF6A4D" /></linearGradient></defs>
            <path className="scope-wave" d="M0 80 Q 20 20 40 80 T 80 80 T 120 80 T 160 80 T 200 80 T 240 80 T 280 80 T 320 80 T 360 80 T 400 80 T 440 80 T 480 80 T 520 80 T 560 80 T 600 80 T 640 80" />
          </svg>
        )}
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / {d.name}</nav>
          <h1><Words text={d.seoTitle} /></h1>
          <p className="lead">{d.intro}</p>
          <div className="actions">
            <a className="btn btn-grad" href={mailto(d.name)}>{d.banners[0].cta}</a>
            <a className="btn btn-ghost" href="#work">See the work</a>
          </div>
          <p className="chips">{d.tools.map((t) => <span key={t}>{t}</span>)}</p>
        </div>
      </section>

      <section className="wrap blocks" aria-label={`What ${d.name.toLowerCase()} covers`}>
        {d.banners.map((b, i) => (
          <article className="block" key={b.title}>
            <Art kind={b.visual} i={i} />
            <div>
              <h2 data-reveal="mask">{b.title}</h2>
              <p className="what" data-reveal="rise">{b.what}</p>
              <p className="txt" data-reveal="rise">{b.text}</p>
              <ul data-stagger="pop">{b.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <a className="btn btn-light" href={mailto(b.title)}>{b.cta}</a>
            </div>
          </article>
        ))}
      </section>

      <section className="grid-work" id="work" aria-labelledby="work-h">
        <div className="wrap">
          <h2 id="work-h" data-reveal="mask">Recent work</h2>
          <div className="frames">
            {work.map((w, i) => {
              const src = isSafeImage(w.image_url) ? w.image_url : localPhoto[w.slug];
              return (
                <Link className="frame" key={w.id} href={`/nieuws/${w.slug}`} data-reveal="develop" style={{ ["--i" as string]: i }}>
                  <span className="frame-img">{src ? <Image src={src} alt="" fill sizes="(max-width: 760px) 100vw, 46vw" /> : null}</span>
                  <span className="frame-meta"><span>{String(i + 1).padStart(2, "0")}A</span><span>KMG</span></span>
                  <span className="frame-title">{w.title}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="other">
        <div className="wrap">
          <Link href={`/${other.slug}`}>
            <small>We also do</small>
            <strong>{other.name}</strong>
            <span>{other.line}</span>
          </Link>
        </div>
      </section>
    </>
  );
}
