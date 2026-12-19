import { photos } from "@/lib/photos";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import Split from "@/components/Split";
import { href } from "@/lib/i18n";
import { getLang, meta, type LangProps } from "@/lib/page";
import { services, site, work } from "@/lib/site";

const tx = {
  kicker: { en: "Audio branding for radio, photography and drone video of live events.", nl: "Audio branding voor radio, fotografie en dronebeelden van live-evenementen." },
  h: { en: "How your station sounds. How your event looks.", nl: "Zo klinkt je zender. Zo ziet je event eruit." },
  lead: { en: "We write the jingles, sweepers and promos of your station, and we capture your festival or event from the stage, from backstage and from the air.", nl: "We schrijven de jingles, sweepers en promo’s van je zender, en we leggen je festival of evenement vast vanaf het podium, backstage en vanuit de lucht." },
  talk: { en: "Tell us about your project", nl: "Vertel ons over je project" },
  seeWork: { en: "See our work", nl: "Bekijk ons werk" },
  svcH: { en: "What we make", nl: "Wat we maken" },
  ask: { en: "Ask about this", nl: "Vraag hiernaar" },
  workH: { en: "Where you heard and saw us", nl: "Waar je ons hoorde en zag" },
  workP: { en: "Radio stations and events that trust us with their sound and their images.", nl: "Radiozenders en evenementen die ons hun geluid en hun beelden toevertrouwen." },
  howH: { en: "How we work", nl: "Zo werken we" },
  steps: [
    { h: { en: "You get in touch", nl: "Je neemt contact op" }, p: { en: "Tell us about your station or event: what, where and when.", nl: "Vertel over je zender of evenement: wat, waar en wanneer." } },
    { h: { en: "You get advice", nl: "Je krijgt advies" }, p: { en: "We propose how it can sound or look, and what it costs.", nl: "We stellen voor hoe het kan klinken of eruitzien, en wat het kost." } },
    { h: { en: "We get to work", nl: "We gaan aan de slag" }, p: { en: "In the studio, at your event or in the air, and we deliver what we agreed.", nl: "In de studio, op je evenement of in de lucht, en we leveren wat we afspraken." } },
  ],
  tell: { en: "Tell us what you need", nl: "Vertel ons wat je nodig hebt" },
  koodhH: { en: "Need a website or software too?", nl: "Ook een website of software nodig?" },
  koodhP: { en: "Koodh Media Group is the sister company of Koodh. Koodh builds websites and Clara, the software radio stations use for their site, shows and rundowns.", nl: "Koodh Media Group is het zusterbedrijf van Koodh. Koodh bouwt websites en Clara, de software waarmee radiozenders hun site, programma’s en draaiboeken beheren." },
  koodhA: { en: "Go to Koodh", nl: "Naar Koodh" },
};

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  return meta(await getLang(params), "/", null, site.description);
}

export default async function Home({ params }: LangProps) {
  const lang = await getLang(params);
  return (
    <>
      <section className="frame hero-home">
        <Image src={photos.home} alt="" fill priority sizes="100vw" className="bg" />
        <div className="hero-pattern" aria-hidden="true" />
        <div className="hero-copy">
          <p className="kicker">{tx.kicker[lang]}</p>
          <Split as="h1" now text={tx.h[lang]} />
          <p className="hero-lead">{tx.lead[lang]}</p>
          <div className="hero-btns">
            <Link className="btn btn-light" href={href(lang, "/contact")}>{tx.talk[lang]}<span className="btn-ic"><Icon name="arrow" /></span></Link>
            <a className="btn btn-calc" href={`${href(lang)}#werk`}>{tx.seeWork[lang]}</a>
          </div>
        </div>
      </section>

      <section className="wrap mg-svc" id="diensten">
        <Split text={tx.svcH[lang]} />
        <ol>
          {services.map((s) => (
            <li key={s.id} id={s.id} data-in>
              <div className="mg-ph"><Image src={photos[s.photo]} alt="" fill sizes="(max-width: 860px) 100vw, 50vw" /></div>
              <div className="mg-txt">
                <h3>{s.name[lang]}</h3>
                <p className="lead">{s.text[lang]}</p>
                <ul>{s.items.map((i) => <li key={i.en}>{i[lang]}</li>)}</ul>
                <Link className="btn" href={href(lang, `/contact?topic=${s.id}`)}>{tx.ask[lang]}<span className="btn-ic"><Icon name="arrow" /></span></Link>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap mg-work" id="werk">
        <div className="mg-work-h"><Split text={tx.workH[lang]} /><p className="lead">{tx.workP[lang]}</p></div>
        <ul>
          {work.map((w, i) => (
            <li key={w.name} data-in style={{ ["--i" as string]: i }}>
              <span className="mg-kind">{w.what[lang]}</span>
              <b>{w.name}</b>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap split">
        <Split text={tx.howH[lang]} />
        <ol className="steps">{tx.steps.map((s) => <li key={s.h.en} data-in><span><b>{s.h[lang]}</b> {s.p[lang]}</span></li>)}</ol>
      </section>

      <section className="wrap contact-card" id="contact">
        <div><Split text={tx.tell[lang]} /><p className="aside"><a href={`mailto:${site.email}`}>{site.email}</a></p></div>
        <ContactForm lang={lang} />
      </section>

      <section className="wrap mg-koodh">
        <div><h2>{tx.koodhH[lang]}</h2><p>{tx.koodhP[lang]}</p></div>
        <a className="btn" href={site.koodhUrl}>{tx.koodhA[lang]}<span className="btn-ic"><Icon name="arrow" /></span></a>
      </section>
    </>
  );
}
