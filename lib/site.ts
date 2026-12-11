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

export type Discipline = {
  slug: string;
  name: string;
  line: string;
  seoTitle: string;
  seoDescription: string;
  intro: string[];
  offers: { title: string; text: string; points: string[] }[];
  photo: { src: string; alt: string };
  tools: string[];
  cta: string;
};

export const disciplines: Discipline[] = [
  {
    slug: "audio-branding",
    name: "Audio branding",
    line: "Jingles, sweepers and promos that make your station sound like itself.",
    seoTitle: "Radio imaging and audio branding",
    seoDescription:
      "Radio imaging by Koodh Media Group: original jingles, music beds, sweepers, station IDs, promos and show elements, written around your station's format.",
    intro: [
      "Listeners should know where they are within a second. We make the sound that does that: the jingles, sweepers, station IDs and promos between the songs.",
      "We start by listening to your station and sit down with you a few times along the way, so the result really fits your format and your brand.",
    ],
    offers: [
      {
        title: "Sweepers and promos",
        text: "Sweepers, station IDs and promos that tell listeners where they are and build excitement for the shows and events coming up.",
        points: ["Sweepers and station IDs", "Promos and trailers", "Show elements"],
      },
      {
        title: "Jingles and music beds",
        text: "Energetic jingles and subtle beds, written around your station and made to sit right under your presenters.",
        points: ["Original jingles", "Radio and music beds", "Complete imaging packages"],
      },
    ],
    photo: { src: "/img/work/grk-studio.webp", alt: "Presenter at the mixing desk during a live GRK broadcast" },
    tools: ["Pro Tools", "Ableton Live"],
    cta: "Ask about audio branding",
  },
  {
    slug: "photography",
    name: "Event photography",
    line: "Festivals, concerts and live events, on stage and from the air.",
    seoTitle: "Event, festival and drone photography",
    seoDescription:
      "Event and festival photography by Koodh Media Group: concerts, live events, backstage portraits and drone photos and video, with fast delivery of edited highlights.",
    intro: [
      "From the front of the stage to the middle of the crowd. We know how to work with tough stage lighting and fast movement.",
      "Edited highlights come quickly, so you can post while the moment is still hot. For a view from above, Chiel flies the drone over your festival site, building or landscape.",
    ],
    offers: [
      {
        title: "Event and festival photography",
        text: "Concerts, festivals, company events and backstage portraits, delivered edited and ready to share.",
        points: ["Festivals and concerts", "Live and company events", "Backstage and on-stage portraits", "Fast delivery"],
      },
      {
        title: "Drone photography and video",
        text: "Aerial photos and video of your event or location. We check the location beforehand and plan the route, so the shots are stable and safe.",
        points: ["Aerial photos", "Aerial video", "Location checked first"],
      },
    ],
    photo: { src: "/img/work/festival-stage.webp", alt: "Performers on a festival stage under bright stage lights" },
    tools: ["Nikon Z8", "Canon EOS R5", "DJI", "Lightroom"],
    cta: "Book a shoot",
  },
];

export const clients = [
  { name: "GRK", logo: "/img/logos/grk.png", w: 206, h: 134 },
  { name: "UpLite", logo: "/img/logos/uplite.png", w: 532, h: 177 },
  { name: "OVB Congres", logo: "/img/logos/ovb-congres.png", w: 254, h: 27 },
  { name: "TOP", logo: "/img/logos/top.png", w: 172, h: 120 },
];

export const mailto = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
