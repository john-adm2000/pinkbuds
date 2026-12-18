export type CategorySlug =
  | "flowers"
  | "cakes"
  | "combos"
  | "plants"
  | "gifts";

export interface ProductVariant {
  label: string;
  price: number;
  oldPrice: number;
}

export interface Product {
  id: number;
  slug: string;
  sku: string;
  brand: string;

  name: string;
  category: CategorySlug;
  type: string;
  occasions: string[];
  description: string;
  highlights: string[];

  price: number;
  oldPrice: number;
  discount: string;
  variants: ProductVariant[];

  rating: number;
  reviews: number;
  stock: number;

  featured: boolean;
  bestseller: boolean;
  sameDay: boolean;
  midnight: boolean;
  egglessOption: boolean;
  personalizable: boolean;
  addon: boolean;

  image: string;
  gallery: string[];
}
