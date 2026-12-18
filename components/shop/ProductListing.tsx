"use client";

import { useMemo, useState } from "react";

import ProductCard from "./ProductCard";
import { priceRanges, sortOptions, sortProducts, SortOption } from "@/lib/productUtils";
import { Product } from "@/types/product";

type Props = {
  products: Product[];
  initialType?: string;
  emptyMessage?: string;
};

export default function ProductListing({ products, initialType, emptyMessage }: Props) {
  const types = useMemo(() => [...new Set(products.map((p) => p.type))], [products]);

  const [selectedTypes, setSelectedTypes] = useState<string[]>(
    initialType && types.includes(initialType) ? [initialType] : []
  );
  const [selectedPrices, setSelectedPrices] = useState<string[]>([]);
  const [sameDayOnly, setSameDayOnly] = useState(false);
  const [midnightOnly, setMidnightOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>("Recommended");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const visible = useMemo(() => {
    const filtered = products.filter((product) => {
      if (selectedTypes.length && !selectedTypes.includes(product.type)) return false;
      if (sameDayOnly && !product.sameDay) return false;
      if (midnightOnly && !product.midnight) return false;
      if (selectedPrices.length) {
        const inRange = priceRanges.some(
          (range) => selectedPrices.includes(range.label) && product.price >= range.min && product.price <= range.max
        );
        if (!inRange) return false;
      }
      return true;
    });
    return sortProducts(filtered, sort);
  }, [products, selectedTypes, selectedPrices, sameDayOnly, midnightOnly, sort]);

  const toggle = (list: string[], value: string) =>
    list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

  const activeCount = selectedTypes.length + selectedPrices.length + Number(sameDayOnly) + Number(midnightOnly);

  const filters = (
    <div className="space-y-6">
      <FilterGroup title="Delivery">
        <Check label="Same Day Delivery" checked={sameDayOnly} onChange={() => setSameDayOnly(!sameDayOnly)} />
        <Check label="Midnight Delivery" checked={midnightOnly} onChange={() => setMidnightOnly(!midnightOnly)} />
      </FilterGroup>

      {types.length > 1 && (
        <FilterGroup title="Type">
          {types.map((type) => (
            <Check key={type} label={type} checked={selectedTypes.includes(type)} onChange={() => setSelectedTypes(toggle(selectedTypes, type))} />
          ))}
        </FilterGroup>
      )}

      <FilterGroup title="Price">
        {priceRanges.map((range) => (
          <Check key={range.label} label={range.label} checked={selectedPrices.includes(range.label)} onChange={() => setSelectedPrices(toggle(selectedPrices, range.label))} />
        ))}
      </FilterGroup>

      {activeCount > 0 && (
        <button
          onClick={() => {
            setSelectedTypes([]);
            setSelectedPrices([]);
            setSameDayOnly(false);
            setMidnightOnly(false);
          }}
          className="text-sm font-semibold text-pink-600 hover:underline"
        >
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
      <aside className="hidden lg:block">{filters}</aside>

      <div>
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="text-sm text-gray-500">{visible.length} products</p>

          <div className="flex items-center gap-2">
            <button onClick={() => setFiltersOpen(!filtersOpen)} className="rounded-lg border px-3 py-2 text-sm lg:hidden">
              Filters{activeCount ? ` (${activeCount})` : ""}
            </button>
            <label className="text-sm text-gray-500" htmlFor="sort">Sort by</label>
            <select
              id="sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortOption)}
              className="rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:border-pink-500"
            >
              {sortOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>

        {filtersOpen && <div className="mb-6 rounded-xl border bg-white p-4 lg:hidden">{filters}</div>}

        {visible.length === 0 ? (
          <div className="rounded-xl border bg-white p-16 text-center">
            <p className="text-lg font-semibold">No products found</p>
            <p className="mt-2 text-sm text-gray-500">{emptyMessage ?? "Try removing a few filters."}</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-sm font-bold uppercase tracking-wide text-gray-700">{title}</p>
      <div className="space-y-1.5">{children}</div>
    </div>
  );
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-600">
      <input type="checkbox" checked={checked} onChange={onChange} className="accent-pink-600" />
      {label}
    </label>
  );
}
