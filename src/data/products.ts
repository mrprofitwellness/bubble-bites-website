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
  clayImage: string;
  /** Clay colour for cards and buttons */
  clay: string;
  /** Hero background when this flavour is picked */
  world: string;
}

export const products: Product[] = [
  {
    id: "orange",
    name: "Orange",
    weight: "13g",
    tagline: "Zesty orange, smooth chocolate",
    description: "Bright citrus flavour melted into smooth dark chocolate. The cheerful one.",
    flavouring: "Orange Flavour",
    packagingInner: "/images/packaging/orange-inner.png",
    clayImage: "/images/clay/orange.webp",
    clay: "#F9A851",
    world: "#BFE6F7",
  },
  {
    id: "hazelnut",
    name: "Hazelnut",
    weight: "13g",
    tagline: "Toasty hazelnut, rich chocolate",
    description: "Warm, nutty hazelnut flavour in rich dark chocolate. The cosy one.",
    flavouring: "Hazelnut Flavour",
    packagingInner: "/images/packaging/hazelnut-inner.png",
    clayImage: "/images/clay/hazelnut.webp",
    clay: "#7CCBB5",
    world: "#C9EEDF",
  },
  {
    id: "dark-chocolate",
    name: "Dark Chocolate",
    weight: "13g",
    tagline: "Pure dark, bold chocolate",
    description: "Deep cocoa and nothing in the way of it. The bold one.",
    packagingInner: "/images/packaging/dark-chocolate-inner.png",
    clayImage: "/images/clay/chocolate.webp",
    clay: "#DDB083",
    world: "#F8DDB9",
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
