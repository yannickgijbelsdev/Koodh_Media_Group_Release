import type { T } from "./i18n";

export const site = {
  name: "Koodh Media Group",
  url: "https://koodhmediagroup.com",
  email: "yannick.gijbels@koodhmediagroup.com",
  kvk: "42066318",
  address: { street: "Grootschoterweg 141e", postalCode: "6023 AR", city: "Budel-Schoot", country: "NL" },
  koodhUrl: "https://koodh.com",
  founders: ["Chiel van Gansewinkel", "Yannick Gijbels"],
  tagline: { en: "You can be better than that", nl: "Je kan beter dan dat" } as T,
  description: {
    en: "Koodh Media Group creates audio branding for radio, with jingles, sweepers and promos, and captures live events through photography and drone video.",
    nl: "Koodh Media Group maakt audio branding voor radio, met jingles, sweepers en promo’s, en legt live-evenementen vast met fotografie en dronebeelden.",
  } as T,
};

/** What we make. Photos: see lib/photos.ts. */
export const services: { id: string; photo: "radio" | "stage" | "drone"; name: T; text: T; items: T[] }[] = [
  {
    id: "audio", photo: "radio",
    name: { en: "Audio and imaging", nl: "Audio en imaging" },
    text: { en: "The sound of your station, from the first station ID to the last promo.", nl: "Het geluid van je zender, van de eerste station-ID tot de laatste promo." },
    items: [
      { en: "Sweepers, station IDs and promos", nl: "Sweepers, station-ID’s en promo’s" },
      { en: "Jingles and music beds, written together with you", nl: "Jingles en muziekbedden, samen met jou geschreven" },
      { en: "Show elements for your programmes", nl: "Showelementen voor je programma’s" },
    ],
  },
  {
    id: "photo", photo: "stage",
    name: { en: "Event photography", nl: "Eventfotografie" },
    text: { en: "Festivals, concerts and live events, from the front row to backstage.", nl: "Festivals, concerten en live-evenementen, van de eerste rij tot backstage." },
    items: [
      { en: "Event and festival photography", nl: "Event- en festivalfotografie" },
      { en: "Backstage portraits", nl: "Backstage-portretten" },
      { en: "Edited highlights, delivered fast", nl: "Bewerkte highlights, snel geleverd" },
    ],
  },
  {
    id: "drone", photo: "drone",
    name: { en: "Aerial", nl: "Luchtbeelden" },
    text: { en: "Drone photos and video of events, buildings and landscapes.", nl: "Dronefoto’s en -video van evenementen, gebouwen en landschappen." },
    items: [
      { en: "Drone photography and video", nl: "Dronefotografie en -video" },
      { en: "Location checked and route planned beforehand", nl: "Locatie vooraf gecontroleerd en route gepland" },
      { en: "Flown by Chiel", nl: "Gevlogen door Chiel" },
    ],
  },
];

export const work: { name: string; what: T }[] = [
  { name: "GRK", what: { en: "Summer OnAir branding", nl: "Summer OnAir-branding" } },
  { name: "UpLite", what: { en: "OnAir branding", nl: "OnAir-branding" } },
  { name: "OVB Congres", what: { en: "OnAir branding", nl: "OnAir-branding" } },
  { name: "Genk On Stage 2026", what: { en: "Event", nl: "Evenement" } },
];

export const trustedBy = ["UpLite", "GRK", "OVB Congres"];
