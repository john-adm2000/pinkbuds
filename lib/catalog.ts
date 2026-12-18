import { CategorySlug } from "@/types/product";

export const unsplash = (id: string, size = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${size}&h=${size}&q=75`;

export interface Category {
  slug: CategorySlug;
  name: string;
  tagline: string;
  image: string;
  types: string[];
}

export const categories: Category[] = [
  {
    slug: "flowers",
    name: "Flowers",
    tagline: "Hand-tied bouquets, baskets and boxes made fresh every morning",
    image: unsplash("1487530811176-3780de880c2d", 400),
    types: ["Roses", "Mixed Flowers", "Lilies", "Tulips", "Orchids", "Sunflowers", "Carnations & Gerberas"],
  },
  {
    slug: "cakes",
    name: "Cakes",
    tagline: "Freshly baked cakes from partner bakeries across Delhi NCR",
    image: unsplash("1578985545062-69928b1d9587", 400),
    types: ["Chocolate Cakes", "Fruit Cakes", "Designer Cakes", "Red Velvet Cakes", "Cupcakes"],
  },
  {
    slug: "combos",
    name: "Combos",
    tagline: "Flowers paired with cakes, chocolates and teddies",
    image: unsplash("1526047932273-341f2a7631f9", 400),
    types: ["Flowers & Cakes", "Flowers & Chocolates", "Flowers & Teddy"],
  },
  {
    slug: "plants",
    name: "Plants",
    tagline: "Indoor plants and succulents that keep on giving",
    image: unsplash("1485955900006-10f4d324d411", 400),
    types: ["Succulents", "Indoor Plants", "Bonsai"],
  },
  {
    slug: "gifts",
    name: "Gifts",
    tagline: "Chocolates, hampers, teddies and balloons",
    image: unsplash("1549465220-1a8b9238cd48", 400),
    types: ["Chocolates", "Hampers", "Teddies", "Balloons", "Greeting Cards"],
  },
];

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export interface Occasion {
  slug: string;
  name: string;
  image: string;
  blurb: string;
}

export const occasions: Occasion[] = [
  { slug: "birthday", name: "Birthday", image: unsplash("1558636508-e0db3814bd1d", 400), blurb: "Make their day unforgettable" },
  { slug: "anniversary", name: "Anniversary", image: unsplash("1494972308805-463bc619d34e", 400), blurb: "Celebrate years of togetherness" },
  { slug: "love-romance", name: "Love & Romance", image: unsplash("1559563362-c667ba5f5480", 400), blurb: "Say it with red roses" },
  { slug: "congratulations", name: "Congratulations", image: unsplash("1597848212624-a19eb35e2651", 400), blurb: "Cheer on every milestone" },
  { slug: "get-well-soon", name: "Get Well Soon", image: unsplash("1606041008023-472dfb5e530f", 400), blurb: "Brighten their recovery" },
  { slug: "sorry", name: "Sorry", image: unsplash("1518895949257-7621c3c786d7", 400), blurb: "Make up with a bloom" },
  { slug: "thank-you", name: "Thank You", image: unsplash("1563241527-3004b7be0ffd", 400), blurb: "Show your gratitude" },
  { slug: "sympathy", name: "Sympathy", image: unsplash("1525310072745-f49212b5ac6d", 400), blurb: "Thoughtful whites and lilies" },
];

export function getOccasion(slug: string) {
  return occasions.find((occasion) => occasion.slug === slug);
}

export const collections = [
  { slug: "same-day", name: "Same Day Delivery", tagline: "Order now, delivered today across Delhi NCR" },
  { slug: "midnight", name: "Midnight Delivery", tagline: "Surprise them at the stroke of midnight" },
  { slug: "bestsellers", name: "Best Sellers", tagline: "Our most-loved flowers and gifts" },
] as const;
