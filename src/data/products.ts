// Product facts here are copied from the printed packs. If the label changes, change them here.

export interface Product {
  id: "hazelnut" | "dark-chocolate" | "orange";
  name: string;
  weight: string;
  tagline: string;
  description: string;
  /** Flavouring listed on the label, if any */
  flavouring?: string;
  packagingInner: string;
  /** Real picture of what it tastes like */
  photo: string;
  /** The two halves of the printed wrapper, and a light tint for buttons and rows */
  top: string;
  bottom: string;
  tint: string;
  /** Who jumps out when the wrapper is torn */
  character: { name: string; image: string; about: string };
}

export const products: Product[] = [
  {
    id: "orange",
    name: "Orange",
    weight: "13g",
    tagline: "Zesty orange flavour, smooth chocolate",
    description: "Bright citrus flavour melted into smooth dark chocolate. The cheerful one.",
    flavouring: "Orange Flavour",
    packagingInner: "/images/packaging/orange-pack.webp",
    photo: "/images/real/orange.webp",
    top: "#e9591b",
    bottom: "#35b8ee",
    tint: "#ffb487",
    character: { name: "Zing", image: "/images/real/zing.webp", about: "You laugh first and ask questions later. Zing wears half an orange as a helmet and has never once walked anywhere." },
  },
  {
    id: "hazelnut",
    name: "Hazelnut",
    weight: "13g",
    tagline: "Toasty hazelnut flavour, rich chocolate",
    description: "Warm, nutty hazelnut flavour in rich dark chocolate. The cosy one.",
    flavouring: "Hazelnut Flavour",
    packagingInner: "/images/packaging/hazelnut-pack.webp",
    photo: "/images/real/hazelnut.webp",
    top: "#14625c",
    bottom: "#f0cd9d",
    tint: "#8fd0c2",
    character: { name: "Hazel", image: "/images/real/hazel.webp", about: "You give the best hugs and always save someone a seat. Hazel is never seen without a woolly hat, even in May." },
  },
  {
    id: "dark-chocolate",
    name: "Dark Chocolate",
    weight: "13g",
    tagline: "Pure dark, bold chocolate",
    description: "Deep cocoa and nothing in the way of it. The bold one.",
    packagingInner: "/images/packaging/dark-chocolate-pack.webp",
    photo: "/images/real/chocolate.webp",
    top: "#46302a",
    bottom: "#f0cd9d",
    tint: "#d9b28c",
    character: { name: "Midnight", image: "/images/real/midnight.webp", about: "You are brave, a bit mysterious and probably planning something. Midnight says the cape is for work." },
  },
];

/** Same recipe and same label values for all three flavours */
export const ingredients =
  "Sugar Free Dark Chocolate (Cocoa Mass, Maltitol, Cocoa Butter, Emulsifier (Lecithin)), Shankhpushpi, Brahmi, Creatinine";

export const nutrition = [
  { nutrient: "Energy", per100g: "565.33 kcal", perServing: "84.80 kcal", rda: "4.24%" },
  { nutrient: "Protein", per100g: "3.83 g", perServing: "0.57 g", rda: "1.06%" },
  { nutrient: "Carbohydrate", per100g: "59.34 g", perServing: "8.90 g", rda: "6.85%" },
  { nutrient: "Total sugar", per100g: "0 g", perServing: "0 g", rda: "0%" },
  { nutrient: "Added sugar", per100g: "0 g", perServing: "0 g", rda: "0%" },
  { nutrient: "Dietary fibre", per100g: "0 g", perServing: "0 g", rda: "0%" },
  { nutrient: "Total fat", per100g: "35.12 g", perServing: "5.27 g", rda: "7.86%" },
  { nutrient: "Saturated fat", per100g: "32.08 g", perServing: "4.81 g", rda: "21.87%" },
  { nutrient: "Trans fat", per100g: "0.1 g", perServing: "0.02 g", rda: "0.8%" },
  { nutrient: "Cholesterol", per100g: "0 mg", perServing: "0 mg", rda: "–" },
  { nutrient: "Sodium", per100g: "2.25 mg", perServing: "0.34 mg", rda: "0.127%" },
];

/** Printed on the pack. Food rules ask for these to be shown online before someone buys. */
export const packDetails = [
  { label: "Made by", text: "Lerel Health Foods LLP, 55, Amrut Udhyog Nagar 1, Kholvad, Laskana, Kamrej, Surat, Gujarat 394190" },
  { label: "Marketed by", text: "Mr. Pro-Fit Wellness, Plot No. C-48, S.K. Park Soc., Kathodara, Kamrej, Surat 394326. FSSAI Lic. No. 10725997000923" },
  { label: "Net weight", text: "13g" },
  { label: "Country of origin", text: "India" },
];

export const brandInfo = {
  name: "Bubble Bites",
  tagline: "Snack Smart. Play Hard.",
  description:
    "Sugar-free dark chocolate bars for kids, made in India with Shankhpushpi and Brahmi.",
  parentCompany: "Mr. Pro-Fit Wellness",
  // No "www": that address has no valid security certificate, so browsers block it
  parentUrl: "https://mrprofitwellness.com",
  email: "info@mrprofitwellness.com",
  phone: "+91 92271 81401",
  /** Digits only with country code, e.g. "919227181401". Leave empty to hide the WhatsApp button. */
  whatsapp: "",
  fssai: "10725997000923",
  logo: "/images/logos/bubble-bites-logo.png",
  logoSvg: "/images/logos/bubble-bites-logo.svg",
};
