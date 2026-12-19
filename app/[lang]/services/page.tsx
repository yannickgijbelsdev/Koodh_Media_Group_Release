import { photos } from "@/lib/photos";
import type { Metadata } from "next";
import PageBg from "@/components/PageBg";
import Split from "@/components/Split";
import { ServiceRows } from "@/components/MgBlocks";
import { getLang, meta, type LangProps } from "@/lib/page";

const tx = {
  title: { en: "Services", nl: "Diensten" },
  h: { en: "Sound, photos and the view from above", nl: "Geluid, foto’s en het beeld van bovenaf" },
  lead: { en: "Audio branding for radio, photography of live events and drone images. You get a quote in advance.", nl: "Audio branding voor radio, fotografie van live-evenementen en dronebeelden. Vooraf krijg je een offerte." },
};

export async function generateMetadata({ params }: LangProps): Promise<Metadata> { return meta(await getLang(params), "/services", tx.title, tx.lead); }

export default async function Services({ params }: LangProps) {
  const lang = await getLang(params);
  return (
    <>
      <section className="hero"><PageBg src={photos.desk} /><div className="wrap hero-plain"><Split as="h1" now text={tx.h[lang]} /><p className="lead">{tx.lead[lang]}</p></div></section>
      <section className="wrap mg-page"><ServiceRows lang={lang} /></section>
    </>
  );
}
