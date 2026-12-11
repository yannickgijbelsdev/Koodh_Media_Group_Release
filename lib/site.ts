export const site = {
  name: "Koodh Media Group",
  url: "https://koodhmediagroup.com",
  tagline: "Audio branding and event photography",
  description:
    "Koodh Media Group makes audio branding for radio (jingles, sweepers, station IDs and promos) and photographs festivals and live events, on the ground and by drone.",
  email: "yannick.gijbels@koodhmediagroup.com",
  kvk: "42066318",
  base: "Budel-Schoot",
  koodhUrl: "https://koodh.com",
};

export type Visual = "sweepers" | "jingles" | "photography" | "drone";

export type Banner = {
  kicker: string;
  title: string;
  what: string;
  text: string;
  points: string[];
  visual: Visual;
  cta: string;
  length: string;
};

export type Discipline = {
  slug: "audio-branding" | "photography";
  name: string;
  line: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  banners: Banner[];
  tools: string[];
};

export const disciplines: Discipline[] = [
  {
    slug: "audio-branding",
    name: "Audio branding",
    line: "Jingles, sweepers and promos that make your station sound like itself.",
    seoTitle: "Radio imaging and audio branding",
    seoDescription:
      "Radio imaging by Koodh Media Group: original jingles, music beds, sweepers, station IDs, promos and show elements, written around your station's format.",
    intro:
      "Listeners should know where they are within a second. We start by listening to your station and sit down with you a few times along the way, so the sound really fits your format and your brand.",
    tools: ["Pro Tools", "Ableton Live"],
    banners: [
      {
        kicker: "Audio & imaging",
        title: "Sweepers & promos",
        length: "0:04",
        what: "The voice of your station between the songs.",
        text: "Sweepers, station IDs and promos that tell listeners straight away where they are, and build excitement for the shows and events coming up.",
        points: ["Sweepers and station IDs", "Promos and trailers", "Show elements", "Made around your format"],
        visual: "sweepers",
        cta: "Let’s talk audio",
      },
      {
        kicker: "Audio & imaging",
        title: "Jingles & beds",
        length: "0:30",
        what: "Original music that fits your station.",
        text: "Energetic jingles and subtle music beds, written around your station and made to sit right under your presenters. We sit down with you a few times along the way, so the sound really fits your brand.",
        points: ["Original jingles", "Radio and music beds", "Imaging packages", "Written with you"],
        visual: "jingles",
        cta: "Let’s talk audio",
      },
    ],
  },
  {
    slug: "photography",
    name: "Event photography",
    line: "Festivals, concerts and live events, on stage and from the air.",
    seoTitle: "Event, festival and drone photography",
    seoDescription:
      "Event and festival photography by Koodh Media Group: concerts, live events, backstage portraits and drone photos and video, with fast delivery of edited highlights.",
    intro:
      "From the front of the stage to the middle of the crowd, and from the air. Edited highlights come quickly, so you can post while the moment is still hot.",
    tools: ["Nikon Z8", "Canon EOS R5", "DJI", "Lightroom", "Premiere"],
    banners: [
      {
        kicker: "Photography",
        title: "Event & festival photography",
        length: "1/500",
        what: "The energy of the stage, in one frame.",
        text: "From the front of the stage to the middle of the crowd. We know how to work with tough stage lighting and fast movement, and we deliver edited highlights quickly, so you can post while the moment is still hot.",
        points: ["Festivals and concerts", "Live events and companies", "Backstage and on-stage portraits", "Fast delivery"],
        visual: "photography",
        cta: "Book a shoot",
      },
      {
        kicker: "Aerial",
        title: "Drone photography & video",
        length: "4K60",
        what: "Your event or location, seen from above.",
        text: "Chiel flies the drone and films or photographs your festival site, building or landscape from the air. We check the location beforehand and plan the route, so the shots are stable and safe.",
        points: ["Aerial photos", "Aerial video", "Location checked first", "Edited and delivered"],
        visual: "drone",
        cta: "Book a drone shoot",
      },
    ],
  },
];

export const clients = [
  { name: "UpLite", logo: "/img/clients/uplite.png", h: 30 },
  { name: "GRK", logo: "/img/clients/grk.png", h: 58 },
  { name: "OVB Congres", logo: "/img/clients/ovb-congres.png", h: 22 },
  { name: "TOP", logo: "/img/clients/top.png", h: 58 },
];

export const mailto = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
