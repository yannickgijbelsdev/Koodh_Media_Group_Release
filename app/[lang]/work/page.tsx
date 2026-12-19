import { photos } from "@/lib/photos";
import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import PageBg from "@/components/PageBg";
import Split from "@/components/Split";
import { WorkCards } from "@/components/MgBlocks";
import { href } from "@/lib/i18n";
import { getLang, meta, type LangProps } from "@/lib/page";

const tx = {
  title: { en: "Work", nl: "Werk" },
  h: { en: "Where you heard and saw us", nl: "Waar je ons hoorde en zag" },
  lead: { en: "Radio stations and events that trust us with their sound and their images.", nl: "Radiozenders en evenementen die ons hun geluid en hun beelden toevertrouwen." },
  next: { en: "Your station or event next?", nl: "Jouw zender of evenement als volgende?" },
  talk: { en: "Tell us about your project", nl: "Vertel ons over je project" },
};

export async function generateMetadata({ params }: LangProps): Promise<Metadata> { return meta(await getLang(params), "/work", tx.title, tx.lead); }

export default async function Work({ params }: LangProps) {
  const lang = await getLang(params);
  return (
    <>
      <section className="hero"><PageBg src={photos.stage} /><div className="wrap hero-plain"><Split as="h1" now text={tx.h[lang]} /><p className="lead">{tx.lead[lang]}</p></div></section>
      <section className="wrap mg-page"><WorkCards lang={lang} /></section>
      <section className="wrap mg-koodh">
        <div><h2>{tx.next[lang]}</h2></div>
        <Link className="btn" href={href(lang, "/contact")}>{tx.talk[lang]}<span className="btn-ic"><Icon name="arrow" /></span></Link>
      </section>
    </>
  );
}
