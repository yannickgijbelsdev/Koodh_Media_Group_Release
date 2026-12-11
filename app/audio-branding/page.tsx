import type { Metadata } from "next";
import DisciplinePage from "@/components/DisciplinePage";
import { disciplines } from "@/lib/site";

export const revalidate = 60;
const d = disciplines.find((x) => x.slug === "audio-branding")!;

export const metadata: Metadata = {
  title: d.seoTitle,
  description: d.seoDescription,
  alternates: { canonical: "/audio-branding" },
  openGraph: { title: d.seoTitle, description: d.seoDescription, url: "/audio-branding" },
};

export default function Page() {
  return <DisciplinePage d={d} />;
}
