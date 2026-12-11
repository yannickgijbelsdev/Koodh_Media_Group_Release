import type { Metadata } from "next";
import { PageHead, WorkStack } from "@/components/Blocks";
import { getWork } from "@/lib/work";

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
      <PageHead crumbs={[{ href: "/", label: "Home" }, { label: "Work" }]} title="Our recent work." lead="On-air branding for radio stations and photography from festivals and live events." small seed={13} />
      <section aria-label="All projects"><WorkStack items={work} /></section>
    </>
  );
}
