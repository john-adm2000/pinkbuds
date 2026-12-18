import { products } from "@/components/data/products";
import { categories, occasions } from "@/lib/catalog";
import { cities } from "@/lib/delivery";

export interface MenuColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface MenuItem {
  label: string;
  href: string;
  columns?: MenuColumn[];
}

const typeHref = (category: string, type: string) =>
  `/category/${category}?type=${encodeURIComponent(type)}`;

const occasionColumn: MenuColumn = {
  title: "By Occasion",
  links: occasions.slice(0, 6).map((o) => ({ label: o.name, href: `/occasion/${o.slug}` })),
};

export const menu: MenuItem[] = [
  ...categories.map((category) => ({
    label: category.name,
    href: `/category/${category.slug}`,
    columns: [
      {
        title: `${category.name} by Type`,
        links: [
          { label: `All ${category.name}`, href: `/category/${category.slug}` },
          ...category.types
            .filter((type) => products.some((p) => p.category === category.slug && p.type === type))
            .map((type) => ({ label: type, href: typeHref(category.slug, type) })),
        ],
      },
      occasionColumn,
      {
        title: "Delivery",
        links: [
          { label: "Same Day Delivery", href: "/collection/same-day" },
          { label: "Midnight Delivery", href: "/collection/midnight" },
          ...cities.slice(0, 4).map((c) => ({ label: `Delivery in ${c.name}`, href: `/city/${c.slug}` })),
        ],
      },
    ],
  })),
  {
    label: "Occasions",
    href: "/occasion/birthday",
    columns: [
      { title: "Occasions", links: occasions.map((o) => ({ label: o.name, href: `/occasion/${o.slug}` })) },
    ],
  },
  { label: "Same Day", href: "/collection/same-day" },
  { label: "Midnight", href: "/collection/midnight" },
];
