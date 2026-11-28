export const PHONE = "+420 724 826 601";
export const PHONE_HREF = "tel:+420724826601";
export const TRANSPORT_PER_KM = 15;

export const contacts = [
  {
    name: "Jitka Urbanová",
    phone: "+420 724 826 601",
    phoneHref: "tel:+420724826601",
    email: "jitka.urbanova@jltproservice.cz",
  },
  {
    name: "Lukáš Tichý",
    // TODO: doplnit Lukášovo telefonní číslo (bez čísla se na webu telefon nezobrazí)
    phone: null,
    phoneHref: null,
    email: "lukas.tichy@jltproservice.cz",
  },
];

// TODO: doplnit odkazy na profily
export const socials = {
  facebook: "#",
  instagram: "#",
};

// Čištění interiéru auta – pevné balíčky (podklady od Lukáše 15. 11. 2026)
// TODO: ověřit u Lukáše přesný obsah balíčku Standard (v podkladech dvě různá znění)
const BASIC_ITEMS = [
  "Suché vysátí interiéru – sedačky, koberečky, koberec i zavazadlový prostor",
  "Čištění všech plastových částí",
  "Impregnace plastových dílů",
  "Čištění a leštění skel",
  "Provonění interiéru",
];
const STANDARD_ITEMS = ["Tepování sedaček", "Tepování koberečků", "Tepování zavazadlového prostoru"];

export const carPackages = [
  { id: "zakladni", name: "Základní péče", price: 1300, time: "2–4 hodiny", items: BASIC_ITEMS },
  { id: "standard", name: "Standard", price: 2400, time: "4–6 hodin", items: STANDARD_ITEMS },
  {
    id: "komplet",
    name: "Celý balíček",
    price: 3500,
    time: "4–6 hodin",
    featured: true,
    deal: "Základní péče + Standard, ušetříte 200 Kč",
    items: [...BASIC_ITEMS, ...STANDARD_ITEMS],
  },
];

export const carHandover = [
  { title: "Přijedeme k vám", text: "Interiér vyčistíme na místě u vás." },
  { title: "Auto odvezeme", text: "Vyzvedneme ho a čisté vám ho vrátíme." },
  { title: "Přivezete ho k nám", text: "Auto přistavíte na domluvené místo." },
];

// Tepování koberců, sedaček a čalounění v domácnosti
export const upholstery = [
  { id: "koberce", name: "Koberce", price: "60 Kč", unit: "za m²" },
  { id: "sedacky", name: "Sedačky", price: "od 550 Kč", unit: "za jedno sedací místo" },
  { id: "zidle", name: "Čalouněné židle", price: "150 Kč", unit: "za kus" },
];

export const categories = [
  { id: "vse", label: "Vše" },
  { id: "domacnost", label: "Domácnost" },
  { id: "okna", label: "Okna" },
  { id: "stavba", label: "Po stavbě" },
];

export const services = [
  {
    id: "pravidelny",
    name: "Pravidelný úklid",
    note: "Opakovaný úklid v intervalu, který vám vyhovuje.",
    price: 260,
    category: "domacnost",
    img: "/img/vysavani.webp",
  },
  {
    id: "generalni",
    name: "Generální úklid",
    note: "Důkladný jednorázový úklid celého bytu nebo domu.",
    price: 350,
    category: "domacnost",
    img: "/img/uterka.webp",
  },
  {
    id: "vystehovani",
    name: "Úklid po vystěhování",
    note: "Byt připravený k předání nebo pro nové nájemníky.",
    price: 350,
    category: "domacnost",
    img: "/img/mop.webp",
  },
  {
    id: "foceni",
    name: "Úklid před focením nemovitosti",
    note: "Pro realitní kanceláře a majitele, kteří chystají inzerát.",
    price: 390,
    category: "domacnost",
    img: "/img/postel.webp",
  },
  {
    id: "okna",
    name: "Mytí oken a rámů",
    note: "Skla z obou stran včetně rámů a parapetů.",
    price: 350,
    category: "okna",
    img: "/img/okno.webp",
  },
  {
    id: "okna-zaluzie",
    name: "Mytí oken, rámů a žaluzií",
    note: "Okna kompletně, včetně vyčištění žaluzií.",
    price: 400,
    category: "okna",
    img: "/img/okno.webp",
  },
  {
    id: "rekonstrukce",
    name: "Úklid po rekonstrukci",
    note: "Stavební prach, zbytky lepidel a barev, hrubý i finální úklid.",
    price: 450,
    category: "stavba",
    img: "/img/reko.webp",
  },
  {
    id: "malovani",
    name: "Úklid po malování",
    note: "Podlahy, okna a zárubně bez šmouh a cákanců.",
    price: 450,
    category: "stavba",
    img: "/img/malovani.webp",
  },
  {
    id: "novostavba",
    name: "Úklid novostavby",
    note: "První úklid před nastěhováním.",
    price: 450,
    category: "stavba",
    img: "/img/novostavba.webp",
  },
];
