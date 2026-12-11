import Link from "next/link";
import { Arrow, Eyebrow, PageHead, ServiceBanner, WorkStack } from "./Blocks";
import JsonLd from "./JsonLd";
import { disciplines, mailto, site, type Discipline } from "@/lib/site";
import { getWork } from "@/lib/work";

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
      <PageHead crumbs={[{ href: "/", label: "Home" }, { label: d.name }]} title={d.seoTitle} lead={d.intro} seed={d.slug.length * 5}>
        <div className="actions" data-reveal="scale">
          <a className="btn white" href={mailto(d.name)}>{d.banners[0].cta} <Arrow /></a>
          <a className="btn glass" href="#work">See the work</a>
        </div>
        <p className="chipline" data-reveal="up"><span>We work with</span>{d.tools.map((t) => <span key={t}>{t}</span>)}</p>
      </PageHead>

      <section aria-label={`What ${d.name.toLowerCase()} covers`}>
        <div className="svstack">
          {d.banners.map((b, i) => <ServiceBanner key={b.title} b={b} d={d} i={i} heading="h2" link={false} />)}
        </div>
      </section>

      <section id="work" style={{ paddingTop: 0 }} aria-labelledby="work-h">
        <div className="wrap head">
          <div data-reveal="clip"><Eyebrow>Selected work</Eyebrow><h2 id="work-h">Recent <em>projects.</em></h2></div>
          <p className="lead" data-reveal="blur"><Link className="news-all" href="/work">All work →</Link></p>
        </div>
        <WorkStack items={work} />
      </section>

      <section style={{ paddingTop: 0 }} aria-labelledby="other-h">
        <div className="wrap">
          <div className="head"><div data-reveal="left"><Eyebrow>We also do</Eyebrow><h2 id="other-h">{other.name}</h2></div></div>
          <div className="related" data-stagger="scale">
            {other.banners.map((b) => (
              <Link key={b.title} href={`/${other.slug}`}><strong>{b.title}</strong><span>{b.what}</span></Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
