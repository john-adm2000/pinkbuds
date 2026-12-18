import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ProductGallery from "@/components/product/ProductGallery";
import PurchasePanel from "@/components/product/PurchasePanel";
import Breadcrumbs from "@/components/shop/Breadcrumbs";
import ProductRail from "@/components/shop/ProductRail";
import WishlistButton from "@/components/shop/WishlistButton";
import { products } from "@/components/data/products";
import { getCategory } from "@/lib/catalog";
import { addonProducts, getProduct, relatedProducts } from "@/lib/productUtils";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return product
    ? { title: product.name, description: product.description, openGraph: { images: [product.image] } }
    : {};
}

const careTips: Record<string, string[]> = {
  flowers: [
    "Trim stems at an angle and place in clean water as soon as they arrive.",
    "Change the water every two days and keep away from direct sunlight.",
    "Remove wilted blooms to keep the bouquet fresh for longer.",
  ],
  cakes: [
    "Refrigerate on arrival and consume within 24 hours.",
    "Take it out 15 minutes before serving for the best taste.",
    "Colours and design may vary slightly from the image.",
  ],
  combos: [
    "Keep flowers in fresh water and refrigerate the cake on arrival.",
    "Cake design may vary slightly from the image.",
  ],
  plants: [
    "Place in bright, indirect light.",
    "Water only when the top inch of soil is dry.",
  ],
  gifts: ["Store chocolates in a cool, dry place."],
};

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) notFound();

  const category = getCategory(product.category)!;
  const addons = product.addon ? [] : addonProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <Breadcrumbs
        items={[
          { label: category.name, href: `/category/${category.slug}` },
          { label: product.type, href: `/category/${category.slug}?type=${encodeURIComponent(product.type)}` },
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <ProductGallery images={product.gallery} name={product.name} />
        </div>

        <div>
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-2xl font-bold sm:text-3xl">{product.name}</h1>
            <WishlistButton productId={product.id} className="shrink-0 border" />
          </div>

          <div className="mb-5 mt-2 flex items-center gap-3 text-sm">
            <span className="rounded bg-green-600 px-2 py-0.5 font-semibold text-white">{product.rating} ★</span>
            <span className="text-gray-500">{product.reviews} reviews</span>
            <span className="text-gray-300">|</span>
            <span className="text-gray-500">SKU {product.sku}</span>
          </div>

          <PurchasePanel product={product} addons={addons} />

          <div className="mt-10 space-y-6 border-t pt-6 text-sm leading-6 text-gray-600">
            <div>
              <h2 className="mb-2 text-base font-semibold text-gray-900">Description</h2>
              <p>{product.description}</p>
            </div>
            <div>
              <h2 className="mb-2 text-base font-semibold text-gray-900">What&apos;s included</h2>
              <ul className="list-inside list-disc space-y-1">
                {product.highlights.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="mb-2 text-base font-semibold text-gray-900">Care & delivery</h2>
              <ul className="list-inside list-disc space-y-1">
                {(careTips[product.category] ?? []).map((tip) => <li key={tip}>{tip}</li>)}
                <li>Delivered by our own team across Delhi NCR only.</li>
                <li>Flowers are seasonal; we may substitute blooms of equal or higher value.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <ProductRail title="You May Also Like" products={relatedProducts(product)} />
    </div>
  );
}
