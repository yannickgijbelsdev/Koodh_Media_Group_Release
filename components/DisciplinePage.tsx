import Image from "next/image";
import Link from "next/link";
import JsonLd from "./JsonLd";
import { disciplines, mailto, site, type Discipline } from "@/lib/site";
import { isSafeImage } from "@/lib/clara";
import { getWork, localPhoto } from "@/lib/work";

export default async function DisciplinePage({ d }: { d: Discipline }) {
  const work = (await getWork()).slice(0, 4);
  const other = disciplines.find((x) => x.slug !== d.slug)!;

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
      <section className="phead">
        <div className="wrap">
          <p className="crumbs"><Link href="/">Home</Link> / {d.name}</p>
          <h1>{d.seoTitle}</h1>
          <p className="lead">{d.intro}</p>
          <p className="links"><a href={mailto(d.name)}>{d.banners[0].cta}</a><a href="#work">See the work</a></p>
        </div>
      </section>

      <section className="opener" data-progress="view" aria-hidden="true">
        <div className="opener-stick"><div className="opener-img"><Image src={d.photo} alt="" fill sizes="100vw" priority /></div></div>
      </section>

      <section className="wrap blocks">
        {d.banners.map((b) => (
          <article className="block" key={b.title} data-reveal="fade">
            <div>
              <h2>{b.title}</h2>
              <p className="what">{b.what}</p>
            </div>
            <div>
              <p className="txt">{b.text}</p>
              <ul>{b.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <a href={mailto(b.title)}>{b.cta}</a>
            </div>
          </article>
        ))}
        <p className="tools-line" style={{ color: "var(--ink-2)", paddingBottom: 40 }}>We work with {d.tools.join(", ")}.</p>
      </section>

      <section className="list" id="work">
        <div className="wrap">
          <h2 style={{ fontSize: "clamp(30px, 3vw, 44px)", marginBottom: 26 }}>Recent work</h2>
          <ul>
            {work.map((w) => {
              const src = isSafeImage(w.image_url) ? w.image_url : localPhoto[w.slug];
              return (
                <li key={w.id} data-reveal="fade">
                  <Link href={`/nieuws/${w.slug}`}>
                    <span className="thumb">{src ? <Image src={src} alt="" fill sizes="220px" /> : null}</span>
                    <h3>{w.title.replace(" - ", " – ")}</h3>
                    <span />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="rel">
        <div className="wrap">
          <h2>We also do</h2>
          <ul><li><Link href={`/${other.slug}`}><strong>{other.name}</strong><span>{other.line}</span></Link></li></ul>
        </div>
      </section>
    </>
  );
}
