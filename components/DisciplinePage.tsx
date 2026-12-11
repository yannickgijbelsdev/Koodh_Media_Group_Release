import Image from "next/image";
import Link from "next/link";
import JsonLd from "./JsonLd";
import WorkCard from "./WorkCard";
import { disciplines, mailto, site, type Discipline } from "@/lib/site";
import { getWork, localPhoto } from "@/lib/work";

export default async function DisciplinePage({ d }: { d: Discipline }) {
  const work = (await getWork()).slice(0, 3);
  const other = disciplines.find((x) => x.slug !== d.slug)!;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Service", name: d.seoTitle, description: d.seoDescription, url: `${site.url}/${d.slug}`, provider: { "@id": `${site.url}/#org` }, areaServed: ["Netherlands", "Belgium"] },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: d.name, item: `${site.url}/${d.slug}` },
              ],
            },
          ],
        }}
      />
      <section className="page-hero has-photo">
        <Image src={d.photo.src} alt={d.photo.alt} fill priority sizes="100vw" />
        <span className="ph-shade" aria-hidden="true" />
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>{d.name}</span></nav>
          <h1>{d.seoTitle}</h1>
          <p className="lead">{d.line}</p>
          <div className="actions">
            <a className="btn btn-grad" href={mailto(d.name)}>{d.cta}</a>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div className="prose">
            {d.intro.map((p) => <p key={p}>{p}</p>)}
            <p className="tools"><span>We work with</span>{d.tools.map((t) => <span key={t} className="chip">{t}</span>)}</p>
          </div>
          <div className="offers">
            {d.offers.map((o) => (
              <div key={o.title} className="offer">
                <h2>{o.title}</h2>
                <p>{o.text}</p>
                <ul>{o.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-alt">
        <div className="wrap">
          <div className="sec-head">
            <h2>Recent work</h2>
            <Link className="link" href="/work">All work</Link>
          </div>
          <div className="work-grid three">
            {work.map((w) => <WorkCard key={w.id} item={w} fallback={localPhoto[w.slug]} />)}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap other">
          <p>We also do</p>
          <Link href={`/${other.slug}`}>
            <strong>{other.name}</strong>
            <span>{other.line}</span>
          </Link>
        </div>
      </section>
    </>
  );
}
