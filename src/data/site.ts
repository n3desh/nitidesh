export const SITE = {
  name: "NitiDesh",
  author: "Nitin Deshmukh",
  tagline: "No impossible is impossible.",
  description:
    "Nitin Deshmukh writes about management, curiosity and Marathi culture: lessons from twenty years across banking, technology, a startup and an MBA.",
  links: {
    linkedin: "https://www.linkedin.com/in/deshmukh-nitin/",
    youtube: "https://www.youtube.com/@nitidesh",
    sarvmaan: "http://www.sarvmaan.com",
  },
  game: {
    desktop: "https://nitidesh.com/play/",
    mobile: "https://nitidesh.com/play/mobile.html",
    mobileMr: "https://nitidesh.com/play/mobile.html?lang=mr",
    install: "https://nitidesh.com/play/?install=1",
    installMr: "https://nitidesh.com/play/?lang=mr&install=1",
  },
} as const;

export const SERIES_IDS = ["ni3", "curiosity", "udyojak", "marathi"] as const;
export type SeriesId = (typeof SERIES_IDS)[number];

export interface Series {
  id: SeriesId;
  name: string;
  short: string;
  lang: "en" | "mr";
  blurb: string;
}

export const SERIES: Record<SeriesId, Series> = {
  ni3: {
    id: "ni3",
    name: "Ni3: Three insights",
    short: "Ni3",
    lang: "en",
    blurb: "Management lessons from my MBA, each distilled to three insights you can put to work.",
  },
  curiosity: {
    id: "curiosity",
    name: "Curiosity",
    short: "Curiosity",
    lang: "en",
    blurb: "The why behind things we take for granted: history, mythology and everyday objects.",
  },
  udyojak: {
    id: "udyojak",
    name: "महाराष्ट्राचे उद्योजक",
    short: "उद्योजक",
    lang: "mr",
    blurb: "Stories of Maharashtra's entrepreneurs who helped build India's industry. In Marathi.",
  },
  marathi: {
    id: "marathi",
    name: "मराठी",
    short: "मराठी",
    lang: "mr",
    blurb: "Festivals, traditions and the stories of Maharashtra's entrepreneurs. Everything I write in Marathi.",
  },
};

export const NAV = [
  { href: "blog/", label: "Blog" },
  { href: "linkedin/", label: "LinkedIn" },
  { href: "mokshapat/", label: "Mokshapat" },
  { href: "about/", label: "About" },
] as const;
