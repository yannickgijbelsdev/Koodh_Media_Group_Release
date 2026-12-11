import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { isSafeImage } from "@/lib/clara";
import { getWork, localPhoto } from "@/lib/work";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Selected work",
  description: "Radio imaging for GRK, UpLite and OVB Congres, and festival photography for Genk On Stage: recent projects by Koodh Media Group.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const work = await getWork();
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <p className="crumbs"><Link href="/">Home</Link> / Work</p>
          <h1>Selected work</h1>
          <p className="lead">On-air branding for radio stations and photography from festivals and live events.</p>
        </div>
      </section>
      <section className="list">
        <div className="wrap">
          <ul>
            {work.map((w, i) => {
              const src = isSafeImage(w.image_url) ? w.image_url : localPhoto[w.slug];
              return (
                <li key={w.id} data-reveal="fade">
                  <Link href={`/nieuws/${w.slug}`}>
                    <span className="thumb">{src ? <Image src={src} alt="" fill sizes="220px" priority={i < 3} /> : null}</span>
                    <h3>{w.title.replace(" - ", " – ")}</h3>
                    <span />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
