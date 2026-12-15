export type AppPath =
  | "/"
  | "/methode"
  | "/welten"
  | "/leistungen"
  | "/presse"
  | "/beratung"
  | "/atelier"
  | "/konfigurator";

export type Chapter = {
  num: string;
  title: string;
  note: string;
  to: AppPath;
  hash?: string;
};

export const chapters: Chapter[] = [
  { num: "01", title: "Film", note: "Einstieg mit Conny", to: "/", hash: "film" },
  { num: "02", title: "Conny", note: "Das Gesicht des Ateliers", to: "/", hash: "conny" },
  { num: "03", title: "Weaving", note: "Modell in sechs Schritten", to: "/methode" },
  { num: "04", title: "Länge und Dichte", note: "Zwei Aufgaben", to: "/", hash: "dichte" },
  { num: "05", title: "Haarwelten", note: "Horizontal", to: "/welten" },
  { num: "06", title: "Vorher / Nachher", note: "Schieberegler", to: "/", hash: "vergleich" },
  { num: "07", title: "Konfigurator", note: "Länge, Dichte, Farbe", to: "/konfigurator" },
  { num: "08", title: "Leistungen", note: "Preisrahmen folgt", to: "/leistungen" },
  { num: "09", title: "Presse", note: "Berichte folgen", to: "/presse" },
  { num: "10", title: "Stimmen", note: "Noch ohne Zitat", to: "/", hash: "stimmen" },
  { num: "11", title: "Reels", note: "Galerie", to: "/", hash: "reels" },
  { num: "12", title: "Beratung", note: "Ticket und Kontakt", to: "/beratung" },
  { num: "13", title: "Atelier", note: "Kiel, Anfahrt folgt", to: "/atelier" },
];

export const tones = [
  { id: "espresso", name: "Espresso", tone: "tone-espresso" },
  { id: "nuss", name: "Nuss", tone: "tone-nuss" },
  { id: "honig", name: "Honig", tone: "tone-honig" },
  { id: "champagner", name: "Champagner", tone: "tone-champagner" },
  { id: "platine", name: "Platin", tone: "tone-platine" },
  { id: "kupfer", name: "Kupfer", tone: "tone-kupfer" },
  { id: "asche", name: "Asche", tone: "tone-asche" },
  { id: "auburn", name: "Auburn", tone: "tone-auburn" },
  { id: "schwarz", name: "Schwarz", tone: "tone-schwarz" },
] as const;

export type ToneId = (typeof tones)[number]["id"];

export const densities = [
  { id: "leicht", name: "Leicht", count: 16 },
  { id: "mittel", name: "Mittel", count: 28 },
  { id: "voll", name: "Voll", count: 42 },
] as const;

export type DensityId = (typeof densities)[number]["id"];

export const structures = [
  { id: "glatt", name: "Glatt" },
  { id: "gewellt", name: "Gewellt" },
  { id: "lockig", name: "Lockig" },
] as const;

export type StructureId = (typeof structures)[number]["id"];

export const services = [
  {
    title: "Beratung",
    text: "Gespräch im Atelier. Wunsch, Eigenhaar, Alltag. Noch ohne Preis.",
  },
  {
    title: "Weaving · Verlängerung",
    text: "Länge, die ins eigene Haar gelegt wird. Methode im Entwurf, Preis auf Anfrage.",
  },
  {
    title: "Verdichtung",
    text: "Mehr Fülle, ohne die Länge zu erfinden. Preis auf Anfrage.",
  },
  {
    title: "Pflege und Hochsetzen",
    text: "Der Sitz wandert mit. Rhythmus und Preis folgen mit der Freigabe.",
  },
  {
    title: "Farbangleich",
    text: "Angleich, keine Maske. Ob Farbe im Haus liegt, ist noch offen.",
  },
];

export const worlds = [
  {
    num: "I",
    title: "Länge",
    text: "Von der Schulter bis unter die Taille. Gemessen, nicht geschätzt.",
  },
  {
    num: "II",
    title: "Dichte",
    text: "Fülle, die das Eigenhaar nicht zudeckt. Weniger kann mehr sein.",
  },
  {
    num: "III",
    title: "Farbe",
    text: "Neun Richtungen als Schema. Der echte Farbton entsteht am Kopf.",
  },
  {
    num: "IV",
    title: "Struktur",
    text: "Glatt, gewellt, lockig. Die Bewegung muss zum eigenen Haar passen.",
  },
];

export const reelStills = [
  { src: "/film/strands.jpg", pos: "center", label: "Reel 01" },
  { src: "/film/after.jpg", pos: "center top", label: "Reel 02" },
  { src: "/film/atelier.jpg", pos: "center", label: "Reel 03" },
  { src: "/film/before.jpg", pos: "center", label: "Reel 04" },
];
