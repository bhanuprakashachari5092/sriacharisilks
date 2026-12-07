/**
 * Saree Inventory Dataset
 * You can dynamically add new sarees here.
 * Ensure the 'category' string matches an id in productCategories.
 */
export const products = [];

/**
 * Collection Categories Configuration
 * To add a new collection dynamically:
 * 1. Add a new object to this array.
 * 2. Set 'id' to a URL-friendly string.
 * 3. Assign a high-quality thumbnail 'image'.
 */
export const productCategories = [
  {
    name: "Kanchipuram",
    id: "kanchipuram",
    image: "/images/kanchipuram_silk_saree_1773036632834.png",
    description: "The pride of South India, known for heavy silk and pure gold zari."
  },
  {
    name: "Banarasi",
    id: "banarasi",
    image: "/images/bridal_silk_saree_1773036618057.png",
    description: "Exquisite North Indian silks famous for their intricate Mughal designs."
  },
  {
    name: "Designer",
    id: "designer",
    image: "/images/designer_silk_saree_1773036648425.png",
    description: "Contemporary masterpieces weaving modern aesthetics with tradition."
  },
  {
    name: "Uppada",
    id: "uppada",
    image: "/images/bridal_saree_1773046371148.png",
    description: "Incredibly lightweight pure silks woven with the traditional Jamdani technique."
  },
  {
    name: "Soft Silk",
    id: "soft-silk",
    image: "/images/festive_silk_saree_1773036663069.png",
    description: "Lightweight, sheers elegance perfect for every festive occasion."
  }
];
