import { Product } from "@/types/product";
import { products } from "@/components/data/products";

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function searchProducts(query: string, list: Product[] = products) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);

  if (terms.length === 0) return list;

  return list.filter((product) => {
    const haystack = [
      product.name,
      product.category,
      product.type,
      product.description,
      ...product.occasions,
    ]
      .join(" ")
      .toLowerCase();

    return terms.every((term) => haystack.includes(term));
  });
}

export function relatedProducts(product: Product, limit = 8) {
  return products
    .filter(
      (item) =>
        item.id !== product.id &&
        !item.addon &&
        (item.type === product.type ||
          item.occasions.some((occasion) => product.occasions.includes(occasion)))
    )
    .sort((a, b) => Number(b.type === product.type) - Number(a.type === product.type))
    .slice(0, limit);
}

export const addonProducts = () => products.filter((product) => product.addon);

export const sortOptions = [
  "Recommended",
  "Popularity",
  "Price: Low to High",
  "Price: High to Low",
  "Rating",
  "Discount",
] as const;

export type SortOption = (typeof sortOptions)[number];

export function sortProducts(list: Product[], sort: SortOption): Product[] {
  const sorted = [...list];

  switch (sort) {
    case "Popularity":
      return sorted.sort((a, b) => b.reviews - a.reviews);
    case "Price: Low to High":
      return sorted.sort((a, b) => a.price - b.price);
    case "Price: High to Low":
      return sorted.sort((a, b) => b.price - a.price);
    case "Rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "Discount":
      return sorted.sort(
        (a, b) => b.oldPrice - b.price - (a.oldPrice - a.price)
      );
    default:
      return sorted.sort(
        (a, b) =>
          Number(b.bestseller) + Number(b.featured) -
          (Number(a.bestseller) + Number(a.featured))
      );
  }
}

export const priceRanges = [
  { label: "Under ₹500", min: 0, max: 499 },
  { label: "₹500 – ₹999", min: 500, max: 999 },
  { label: "₹1000 – ₹1499", min: 1000, max: 1499 },
  { label: "₹1500 – ₹1999", min: 1500, max: 1999 },
  { label: "₹2000 & above", min: 2000, max: Infinity },
];

export const formatPrice = (value: number) =>
  `₹${value.toLocaleString("en-IN")}`;
