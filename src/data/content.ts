// Words for the ingredients, parents, snack ideas and flavour pages.
// Health wording is deliberately careful: say what the label says, or what research supports.

import type { Product } from "./products";

export const flavourNotes: Record<Product["id"], { first: string; then: string; finish: string; story: string; pairs: string[] }> = {
  orange: {
    first: "Bright, juicy orange",
    then: "Smooth dark chocolate",
    finish: "A little zing",
    story: "Chocolate and orange have been best friends for a very long time. Ours keeps the orange loud and the chocolate smooth, so it tastes like a sunny day in a wrapper.",
    pairs: ["A glass of cold milk", "Apple slices", "The first day of the holidays"],
  },
  hazelnut: {
    first: "Warm, toasty hazelnut",
    then: "Rich dark chocolate",
    finish: "Soft and nutty",
    story: "This is the bar for kids who scrape the last bit out of the chocolate spread jar. Toasty hazelnut flavour, rich dark chocolate and nothing complicated.",
    pairs: ["Warm milk", "Banana slices", "A film with the whole family"],
  },
  "dark-chocolate": {
    first: "Deep, roasty cocoa",
    then: "More cocoa",
    finish: "Bold, not bitter-faced",
    story: "No flavouring and no distractions. Just dark chocolate for kids who like it bold, and for the grown-ups who keep borrowing one.",
    pairs: ["Strawberries", "A handful of roasted makhana", "Finishing your homework early"],
  },
};

export const ingredientGroups = [
  {
    title: "The chocolate",
    slab: "var(--caramel)",
    image: "/images/real/cocoa.webp",
    items: [
      { name: "Cocoa mass", text: "Cocoa beans, roasted and ground until they turn into a thick, dark paste. This is where the chocolate taste comes from." },
      { name: "Cocoa butter", text: "The natural fat inside the cocoa bean. It is solid in your hand and melts in your mouth. It is also why a bar this small has 5.27g of fat per serving." },
    ],
  },
  {
    title: "The sweetness",
    slab: "var(--sky)",
    image: "/images/real/maltitol.webp",
    items: [
      { name: "Maltitol", text: "A sweetener called a sugar alcohol, or polyol. It tastes close to sugar, has fewer calories per gram, and the bacteria that cause tooth decay can't feed on it easily." },
      { name: "Worth knowing", text: "Polyols may have a laxative effect. Too much can upset a small tummy, so treat this as a one-bar snack." },
    ],
  },
  {
    title: "The herbs",
    slab: "var(--leaf)",
    image: "/images/real/herbs.webp",
    items: [
      { name: "Shankhpushpi", text: "A small flowering plant used in Ayurveda for generations. Traditional texts link it with memory and calm. Modern studies in people are still few." },
      { name: "Brahmi", text: "A creeping herb that grows in wet places, also known as Bacopa. It is traditionally linked with learning and focus. Early research is interesting, but it is not settled, so we won't promise better marks." },
    ],
  },
  {
    title: "The helpers",
    slab: "#ffb487",
    image: "/images/real/flavour.webp",
    items: [
      { name: "Lecithin", text: "An emulsifier. It helps the cocoa and the cocoa butter stay mixed, so the chocolate is smooth and not grainy." },
      { name: "Flavouring", text: "Orange Flavour in the Orange bar and Hazelnut Flavour in the Hazelnut bar. Dark Chocolate has none." },
      { name: "Creatinine", text: "It is printed on the label, so we list it here too. If you have a question about it, please call us before you buy." },
    ],
  },
];

export const sources = [
  { label: "Maltitol and other sugar alcohols (Health Canada)", href: "https://www.canada.ca/en/health-canada/services/food-nutrition/food-safety/food-additives/sugar-substitutes/sugar-alcohols-polyols-polydextrose-used-sweeteners-foods-food-safety.html" },
  { label: "Brahmi in children and teenagers: a review of trials (Medicines, 2017)", href: "https://pubmed.ncbi.nlm.nih.gov/29165401/" },
  { label: "Shankhpushpi: a review of the research (Frontiers in Pharmacology, 2020)", href: "https://www.frontiersin.org/articles/10.3389/fphar.2020.00171/full" },
];

export const faqs = [
  {
    group: "What's in it",
    items: [
      { q: "Is it really sugar-free?", a: "Yes. The label shows 0g total sugar and 0g added sugar. The sweetness comes from maltitol, which is a sugar alcohol and not a sugar." },
      { q: "If there's no sugar, why does it have carbohydrate?", a: "Maltitol counts as a carbohydrate on nutrition labels. That is why you see 8.90g of carbohydrate per 15g serving next to 0g of sugar." },
      { q: "How much protein is in a bar?", a: "The label shows 0.57g of protein per 15g serving. The large 13g on the front of the pack is the weight of the bar, not the protein. Think of it as a chocolate treat and not as a protein supplement." },
      { q: "Does it contain caffeine?", a: "We don't add any. Cocoa naturally contains a little caffeine, so every dark chocolate has some." },
    ],
  },
  {
    group: "Is it right for my child",
    items: [
      { q: "How many can my child have?", a: "The pack says one serving as and when required, and not in place of meals. Maltitol can have a laxative effect if you eat a lot of it, so start with one bar and see how it goes." },
      { q: "My child has a food allergy. Is it safe?", a: "Please read the ingredients on the pack and call us before you buy. We would rather answer your question first than have you guess." },
      { q: "My child takes medicine. Can they eat it?", a: "Ask your doctor first, because the bars contain Shankhpushpi and Brahmi. This matters most for epilepsy medicine: Shankhpushpi has been reported to affect phenytoin." },
      { q: "Can a child with diabetes have it?", a: "Speak to your doctor. Maltitol raises blood sugar less than sugar does, but it still raises it." },
      { q: "Will it make my child smarter?", a: "No chocolate bar can promise that. Shankhpushpi and Brahmi have a long history in Ayurveda and are traditionally linked with memory and focus, but the research in children is still limited." },
    ],
  },
  {
    group: "Buying and storing",
    items: [
      { q: "How do I order?", a: "Fill your box on our website and send us the list by email, or call us. We'll reply with the price and delivery details." },
      { q: "How should I store the bars?", a: "Somewhere cool and dry, away from direct sunlight. In an Indian summer the fridge is the best place." },
      { q: "Who makes Bubble Bites?", a: "Bubble Bites is a brand by Mr. Pro-Fit Wellness. The bars are made in India." },
    ],
  },
];

export const ideas = [
  { title: "Choco-crumble shake", time: "5 minutes", slab: "var(--caramel)", image: "/images/real/shake.webp", flavour: "Hazelnut", need: ["1 Hazelnut bar", "1 glass of cold milk", "1 ripe banana"], steps: ["Chill the bar, then crumble it with your fingers.", "Blend the milk, the banana and half the crumbs.", "Pour, then shower the rest on top."] },
  { title: "Banana boats", time: "5 minutes", slab: "var(--sun)", image: "/images/real/banana.webp", flavour: "Dark Chocolate", need: ["1 Dark Chocolate bar", "1 banana", "A spoon of thick curd"], steps: ["Slice the banana down the middle.", "Spoon the curd into the gap.", "Break the bar into pieces and give your boat a crew."] },
  { title: "Orange sunrise bowl", time: "3 minutes", slab: "#ffb487", image: "/images/real/orange.webp", flavour: "Orange", need: ["1 Orange bar", "A small bowl of curd", "Orange segments"], steps: ["Fill the bowl with curd.", "Fan the orange segments on one side, like a sun.", "Chop the bar and scatter it across the sky."] },
  { title: "The no-melt lunchbox", time: "2 minutes", slab: "var(--sky)", image: "/images/real/lunchbox.webp", flavour: "Any flavour", need: ["1 bar, straight from the fridge", "A small steel dabba", "Fruit and something crunchy"], steps: ["Keep the bar in the fridge overnight.", "Pack it in its own dabba, away from anything warm.", "Add fruit and roasted chana or makhana."] },
];
