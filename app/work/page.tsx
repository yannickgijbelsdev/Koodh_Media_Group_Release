import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Words from "@/components/Words";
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
      <section className="art-head">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / Work</nav>
          <h1><Words text="Recent work" /></h1>
        </div>
      </section>
      <section className="grid-work">
        <div className="wrap frames">
          {work.map((w, i) => {
            const src = isSafeImage(w.image_url) ? w.image_url : localPhoto[w.slug];
            return (
              <Link className="frame" key={w.id} href={`/nieuws/${w.slug}`} data-reveal="develop" style={{ ["--i" as string]: i }}>
                <span className="frame-img">{src ? <Image src={src} alt="" fill sizes="(max-width: 760px) 100vw, 46vw" priority={i < 2} /> : null}</span>
                <span className="frame-meta"><span>{String(i + 1).padStart(2, "0")}A</span><span>KMG</span></span>
                <span className="frame-title">{w.title}</span>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
