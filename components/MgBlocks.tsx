import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import { href, type Lang } from "@/lib/i18n";
import { photos } from "@/lib/photos";
import { services, work } from "@/lib/site";

const tx = {
  more: { en: "More about this", nl: "Meer hierover" },
  ask: { en: "Ask about this", nl: "Vraag hiernaar" },
};

/** The three services, each with a photo, a short text and links to its page and to the contact form. */
export function ServiceRows({ lang }: { lang: Lang }) {
  return (
    <ol className="mg-rows">
      {services.map((s) => (
        <li key={s.id} id={s.id} data-in>
          <Link className="mg-ph" href={href(lang, `/services/${s.slug}`)} tabIndex={-1} aria-hidden="true"><Image src={photos[s.photo]} alt="" fill sizes="(max-width: 860px) 100vw, 50vw" /></Link>
          <div className="mg-txt">
            <h3><Link href={href(lang, `/services/${s.slug}`)}>{s.name[lang]}</Link></h3>
            <p className="lead">{s.text[lang]}</p>
            <ul>{s.items.map((i) => <li key={i.en}>{i[lang]}</li>)}</ul>
            <div className="hero-btns">
              <Link className="btn" href={href(lang, `/services/${s.slug}`)}>{tx.more[lang]}<span className="btn-ic"><Icon name="arrow" /></span></Link>
              <Link className="btn btn-line" href={href(lang, `/contact?topic=${s.id}`)}>{tx.ask[lang]}</Link>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** The projects as cards, each with the kind of work in a label. */
export function WorkCards({ lang }: { lang: Lang }) {
  return (
    <ul className="mg-cards">
      {work.map((w, i) => (
        <li key={w.name} data-in style={{ ["--i" as string]: i }}>
          <span className="mg-kind">{w.what[lang]}</span>
          <b>{w.name}</b>
        </li>
      ))}
    </ul>
  );
}
