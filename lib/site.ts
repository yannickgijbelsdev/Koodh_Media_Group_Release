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

export type Service = {
  id: string; slug: string; photo: "radio" | "stage" | "drone"; name: T; text: T; items: T[];
  title: T; lead: T; seo: T; points: { title: T; text: T }[]; steps: T[];
};

/** What we make. Each has its own page under /services/<slug>. Photos: see lib/photos.ts. */
export const services: Service[] = [
  {
    id: "audio", slug: "audio", photo: "radio",
    name: { en: "Audio and imaging", nl: "Audio en imaging" },
    text: { en: "The sound of your station, from the first station ID to the last promo.", nl: "Het geluid van je zender, van de eerste station-ID tot de laatste promo." },
    items: [
      { en: "Sweepers, station IDs and promos", nl: "Sweepers, station-ID’s en promo’s" },
      { en: "Jingles and music beds, written together with you", nl: "Jingles en muziekbedden, samen met jou geschreven" },
      { en: "Show elements for your programmes", nl: "Showelementen voor je programma’s" },
    ],
    title: { en: "Your station, recognisable from the first second.", nl: "Je zender, herkenbaar vanaf de eerste seconde." },
    lead: { en: "We make the imaging of your station: sweepers, station IDs, promos, jingles and music beds, written together with you and in your own sound.", nl: "We maken de imaging van je zender: sweepers, station-ID’s, promo’s, jingles en muziekbedden, samen met jou geschreven en in je eigen sound." },
    seo: { en: "Radio imaging, jingles and sweepers by Koodh Media Group.", nl: "Radio-imaging, jingles en sweepers van Koodh Media Group." },
    points: [
      { title: { en: "Sweepers and station IDs", nl: "Sweepers en station-ID’s" }, text: { en: "Short elements that tell listeners where they are, between every song.", nl: "Korte elementen die luisteraars vertellen waar ze zijn, tussen elk nummer." } },
      { title: { en: "Promos", nl: "Promo’s" }, text: { en: "For your shows, your actions and your events.", nl: "Voor je programma’s, je acties en je evenementen." } },
      { title: { en: "Jingles and music beds", nl: "Jingles en muziekbedden" }, text: { en: "Written together with you, so they fit your station and your listeners.", nl: "Samen met jou geschreven, zodat ze passen bij je zender en je luisteraars." } },
      { title: { en: "Show elements", nl: "Showelementen" }, text: { en: "Openers, beds and transitions for one show or a whole schedule.", nl: "Openers, beds en overgangen voor één programma of een hele programmering." } },
    ],
    steps: [
      { en: "You tell us about your station: who listens, which music you play and how you want to sound.", nl: "Je vertelt over je zender: wie luistert, welke muziek je draait en hoe je wilt klinken." },
      { en: "We propose a direction and make a first version.", nl: "We stellen een richting voor en maken een eerste versie." },
      { en: "We fine-tune it together and deliver everything ready to play out.", nl: "We schaven het samen bij en leveren alles klaar om uit te zenden." },
    ],
  },
  {
    id: "photo", slug: "photography", photo: "stage",
    name: { en: "Event photography", nl: "Eventfotografie" },
    text: { en: "Festivals, concerts and live events, from the front row to backstage.", nl: "Festivals, concerten en live-evenementen, van de eerste rij tot backstage." },
    items: [
      { en: "Event and festival photography", nl: "Event- en festivalfotografie" },
      { en: "Backstage portraits", nl: "Backstage-portretten" },
      { en: "Edited highlights, delivered fast", nl: "Bewerkte highlights, snel geleverd" },
    ],
    title: { en: "Your event, the way it felt.", nl: "Je evenement, zoals het voelde." },
    lead: { en: "We photograph festivals, concerts and live events: the stage, the crowd and what happens backstage. You get the best moments edited and delivered fast.", nl: "We fotograferen festivals, concerten en live-evenementen: het podium, het publiek en wat er backstage gebeurt. De beste momenten krijg je bewerkt en snel geleverd." },
    seo: { en: "Event and festival photography by Koodh Media Group.", nl: "Event- en festivalfotografie van Koodh Media Group." },
    points: [
      { title: { en: "On stage and in the crowd", nl: "Op het podium en in het publiek" }, text: { en: "The artists, the audience and the moments in between.", nl: "De artiesten, het publiek en de momenten ertussen." } },
      { title: { en: "Backstage portraits", nl: "Backstage-portretten" }, text: { en: "Portraits of artists, hosts and crew behind the scenes.", nl: "Portretten van artiesten, presentatoren en crew achter de schermen." } },
      { title: { en: "Highlights, fast", nl: "Snel de highlights" }, text: { en: "A first selection of edited photos quickly, for your socials and the press.", nl: "Snel een eerste selectie bewerkte foto’s, voor je socials en de pers." } },
      { title: { en: "The full set afterwards", nl: "Daarna de volledige reeks" }, text: { en: "All selected photos, edited, for your website and next edition.", nl: "Alle geselecteerde foto’s, bewerkt, voor je website en je volgende editie." } },
    ],
    steps: [
      { en: "You tell us about your event: date, place, programme and what you need the photos for.", nl: "Je vertelt over je evenement: datum, plaats, programma en waarvoor je de foto’s nodig hebt." },
      { en: "We plan the moments and places that matter, together with you.", nl: "We plannen samen met jou de momenten en plekken die ertoe doen." },
      { en: "We photograph on the day and deliver the highlights first, then the full set.", nl: "We fotograferen op de dag zelf en leveren eerst de highlights, daarna de volledige reeks." },
    ],
  },
  {
    id: "drone", slug: "aerial", photo: "drone",
    name: { en: "Aerial", nl: "Luchtbeelden" },
    text: { en: "Drone photos and video of events, buildings and landscapes.", nl: "Dronefoto’s en -video van evenementen, gebouwen en landschappen." },
    items: [
      { en: "Drone photography and video", nl: "Dronefotografie en -video" },
      { en: "Location checked and route planned beforehand", nl: "Locatie vooraf gecontroleerd en route gepland" },
      { en: "Flown by Chiel", nl: "Gevlogen door Chiel" },
    ],
    title: { en: "The view nobody else has.", nl: "Het beeld dat niemand anders heeft." },
    lead: { en: "Drone photos and video of your event, building or landscape. We check the location and plan the route before we fly.", nl: "Dronefoto’s en -video van je evenement, gebouw of landschap. Voor we vliegen, controleren we de locatie en plannen we de route." },
    seo: { en: "Drone photography and video by Koodh Media Group.", nl: "Dronefotografie en -video van Koodh Media Group." },
    points: [
      { title: { en: "Events from above", nl: "Evenementen van bovenaf" }, text: { en: "The size of your festival or event in one image.", nl: "De omvang van je festival of evenement in één beeld." } },
      { title: { en: "Buildings and landscapes", nl: "Gebouwen en landschappen" }, text: { en: "For your website, a project or a campaign.", nl: "Voor je website, een project of een campagne." } },
      { title: { en: "Photo and video", nl: "Foto en video" }, text: { en: "Stills and moving images from the same flight.", nl: "Foto’s en bewegend beeld van dezelfde vlucht." } },
      { title: { en: "Prepared", nl: "Goed voorbereid" }, text: { en: "Location checked and route planned beforehand. Chiel flies.", nl: "Locatie vooraf gecontroleerd en route gepland. Chiel vliegt." } },
    ],
    steps: [
      { en: "You tell us what you want to see from the air, where and when.", nl: "Je vertelt wat je vanuit de lucht wilt zien, waar en wanneer." },
      { en: "We check the location and plan the route.", nl: "We controleren de locatie en plannen de route." },
      { en: "We fly and deliver the edited photos and video.", nl: "We vliegen en leveren de bewerkte foto’s en video." },
    ],
  },
];

export const work: { name: string; what: T }[] = [
  { name: "GRK", what: { en: "Summer OnAir branding", nl: "Summer OnAir-branding" } },
  { name: "UpLite", what: { en: "OnAir branding", nl: "OnAir-branding" } },
  { name: "OVB Congres", what: { en: "OnAir branding", nl: "OnAir-branding" } },
  { name: "Genk On Stage 2026", what: { en: "Event", nl: "Evenement" } },
];

