import { photos } from "@/lib/photos";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import PageBg from "@/components/PageBg";
import Split from "@/components/Split";
import { WorkCards } from "@/components/MgBlocks";
import { href, langs } from "@/lib/i18n";
import { getLang, meta } from "@/lib/page";
import { services, site } from "@/lib/site";

type P = { params: Promise<{ lang: string; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => langs.flatMap((lang) => services.map((s) => ({ lang, slug: s.slug })));

const tx = {
  gets: { en: "What you get", nl: "Wat je krijgt" },
  how: { en: "How it goes", nl: "Zo verloopt het" },
  price: { en: "What it costs", nl: "Wat het kost" },
  priceP: { en: "Every station and every event is different, so you get a quote in advance with a fixed price. No surprises afterwards.", nl: "Elke zender en elk evenement is anders, dus je krijgt vooraf een offerte met een vaste prijs. Achteraf geen verrassingen." },
  ask: { en: "Ask for a quote", nl: "Vraag een offerte aan" },
  work: { en: "Where you heard and saw us", nl: "Waar je ons hoorde en zag" },
  other: { en: "Also from Koodh Media Group", nl: "Ook van Koodh Media Group" },
};

const find = (slug: string) => services.find((s) => s.slug === slug);

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const s = find(slug);
  if (!s) return {};
  return meta(await getLang(params), `/services/${slug}`, s.name, s.seo);
}

export default async function ServicePage({ params }: P) {
  const lang = await getLang(params);
  const s = find((await params).slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);
  const contact = href(lang, `/contact?topic=${s.id}`);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.name[lang], description: s.seo[lang], url: site.url + href(lang, `/services/${s.slug}`), provider: { "@id": `${site.url}/#org` }, areaServed: ["Netherlands", "Belgium"] }} />
      <section className="hero"><PageBg src={photos[s.photo]} /><div className="wrap hero-plain">
        <p className="kicker">{s.name[lang]}</p>
        <Split as="h1" now text={s.title[lang]} /><p className="lead">{s.lead[lang]}</p>
        <div className="hero-btns"><Link className="btn" href={contact}>{tx.ask[lang]}<span className="btn-ic"><Icon name="arrow" /></span></Link></div>
      </div></section>
      <section className="wrap split">
        <Split text={tx.gets[lang]} />
        <dl className="points">{s.points.map((x) => <div key={x.title.en} data-in><dt>{x.title[lang]}</dt><dd>{x.text[lang]}</dd></div>)}</dl>
      </section>
      <section className="wrap split">
        <Split text={tx.how[lang]} />
        <ol className="steps">{s.steps.map((x) => <li key={x.en} data-in>{x[lang]}</li>)}</ol>
      </section>
      <section className="wrap split">
        <Split text={tx.price[lang]} />
        <div className="mg-next"><p className="lead">{tx.priceP[lang]}</p><Link className="btn" href={contact}>{tx.ask[lang]}<span className="btn-ic"><Icon name="arrow" /></span></Link></div>
      </section>
      <section className="wrap mg-work">
        <div className="mg-work-h"><Split text={tx.work[lang]} /></div>
        <WorkCards lang={lang} />
      </section>
      <section className="wrap mg-page mg-more">
        <h2>{tx.other[lang]}</h2>
        <ul>{others.map((o) => <li key={o.slug}><Link href={href(lang, `/services/${o.slug}`)}><b>{o.name[lang]}</b><span>{o.text[lang]}</span><Icon name="arrow" /></Link></li>)}</ul>
      </section>
    </>
  );
}
