import type { Metadata } from "next";
import WorkCard from "@/components/WorkCard";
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
      <section className="page-hero">
        <div className="wrap">
          <h1>Selected work</h1>
          <p className="lead">On-air branding for radio stations and photography from festivals and live events.</p>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="work-grid three">
            {work.map((w) => <WorkCard key={w.id} item={w} fallback={localPhoto[w.slug]} />)}
          </div>
        </div>
      </section>
    </>
  );
}
