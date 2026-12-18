import Breadcrumbs from "./Breadcrumbs";
import ProductListing from "./ProductListing";
import { Product } from "@/types/product";

type Props = {
  title: string;
  description: string;
  crumbs: { label: string; href?: string }[];
  products: Product[];
  initialType?: string;
  children?: React.ReactNode;
};

export default function ListingPage({ title, description, crumbs, products, initialType, children }: Props) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <Breadcrumbs items={crumbs} />

      <div className="mb-6 mt-4">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-3xl text-gray-500">{description}</p>
      </div>

      {children}

      <ProductListing key={initialType ?? "all"} products={products} initialType={initialType} />
    </div>
  );
}
