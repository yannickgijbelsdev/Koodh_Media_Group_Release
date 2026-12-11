import { getNews, type ClaraItem } from "./clara";

// Shown when Clara can't be reached, so the homepage never renders an empty work section.
const fallbackWork: ClaraItem[] = [
  { id: "6dae3664-086c-4e2d-ab82-e6d7a9b9e6a3", title: "GRK – Summer OnAir Branding", slug: "grk-summer-onair-branding" },
  { id: "4e5838d3-8777-4434-8e92-fd12aa38ed6c", title: "UpLite – OnAir Branding", slug: "uplite-onair-branding" },
  { id: "866cb5cc-2a95-462b-8c28-269109e7a20d", title: "OVB Congres – OnAir Branding", slug: "ovb-congres-audio-branding" },
  { id: "791c1e31-ab85-4842-b328-ce74e4e4adbc", title: "Genk On Stage 2026", slug: "genk-on-stage-festival" },
];

export const localPhoto: Record<string, string> = {
  "grk-summer-onair-branding": "/img/ui/1f60392c.webp",
  "uplite-onair-branding": "/img/ui/82434971.webp",
  "ovb-congres-audio-branding": "/img/ui/6cb0a124.webp",
  "genk-on-stage-festival": "/img/ui/c8a85d8c.webp",
};

export async function getWork() {
  const items = await getNews();
  return items.length ? items : fallbackWork;
}
