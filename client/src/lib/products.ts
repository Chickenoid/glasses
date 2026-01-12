export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Midnight Architect",
    price: 289,
    image: "/images/product-1.webp",
    description: "Bold, structural frames for the uncompromising visionary.",
    category: "Optical"
  },
  {
    id: 2,
    name: "Azure Gaze",
    price: 315,
    image: "/images/product-2.webp",
    description: "Striking blue lenses set in a heavy-duty acetate frame.",
    category: "Sun"
  },
  {
    id: 3,
    name: "Rose Quartz",
    price: 295,
    image: "/images/product-3.webp",
    description: "Soft pink hues meet hard geometric lines.",
    category: "Sun"
  },
  {
    id: 4,
    name: "Cerulean Block",
    price: 315,
    image: "/images/product-4.webp",
    description: "A statement piece in solid black with electric blue lenses.",
    category: "Sun"
  },
  {
    id: 5,
    name: "Obsidian Clear",
    price: 289,
    image: "/images/product-5.webp",
    description: "Crystal clear vision with a dark, mysterious edge.",
    category: "Optical"
  },
  {
    id: 6,
    name: "Crimson Bold",
    price: 325,
    image: "/images/product-6.webp",
    description: "Unapologetic red frames that demand attention.",
    category: "Sun"
  },
  {
    id: 7,
    name: "Marble Storm",
    price: 345,
    image: "/images/product-7.jpg",
    description: "Chaotic blue marble patterns for the artistic soul.",
    category: "Sun"
  },
  {
    id: 8,
    name: "Crystal Structure",
    price: 275,
    image: "/images/product-8.webp",
    description: "Pure transparency revealing the inner mechanics.",
    category: "Optical"
  },
  {
    id: 9,
    name: "Chrome Future",
    price: 355,
    image: "/images/product-9.webp",
    description: "Reflective silver finish for a futuristic look.",
    category: "Sun"
  },
  {
    id: 10,
    name: "Amber Glow",
    price: 315,
    image: "/images/product-10.webp",
    description: "Warm amber lenses in a vibrant orange frame.",
    category: "Sun"
  },
  {
    id: 11,
    name: "Burgundy Depth",
    price: 295,
    image: "/images/product-11.webp",
    description: "Deep, rich red tones for sophisticated style.",
    category: "Sun"
  }
];
