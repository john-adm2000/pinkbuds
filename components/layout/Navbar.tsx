"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import AnnouncementBar from "./AnnouncementBar";
import PincodeModal from "./PincodeModal";
import { menu } from "./menu";
import { useCart } from "@/context/CartContext";
import { useLocation } from "@/context/LocationContext";
import { useWishlist } from "@/context/WishlistContext";

function SearchBox({ onDone }: { onDone?: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
    onDone?.();
  };

  return (
    <form onSubmit={submit} role="search" className="flex w-full overflow-hidden rounded-lg border border-gray-200 bg-gray-50 focus-within:border-pink-500">
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search flowers, cakes, gifts..."
        aria-label="Search products"
        className="flex-1 bg-transparent px-4 py-2.5 text-sm outline-none"
      />
      <button aria-label="Search" className="px-4 text-gray-500 hover:text-pink-600">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
      </button>
    </form>
  );
}

export default function Navbar() {
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const { city, pincode } = useLocation();

  const [pincodeOpen, setPincodeOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <AnnouncementBar />

      <header className="sticky top-0 z-50 border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
          <button
            className="text-2xl lg:hidden"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            ☰
          </button>

          <Link href="/" className="shrink-0 text-2xl font-extrabold tracking-tight text-pink-600">
            Pink<span className="text-gray-900">Buds</span>
          </Link>

          <button
            onClick={() => setPincodeOpen(true)}
            className="hidden shrink-0 flex-col items-start rounded-lg px-3 py-1 text-left hover:bg-pink-50 md:flex"
          >
            <span className="text-xs text-gray-500">Deliver to</span>
            <span className="text-sm font-semibold">
              {city ? `${city.name} ${pincode}` : "Select pincode"} ▾
            </span>
          </button>

          <div className="hidden flex-1 md:block">
            <SearchBox />
          </div>

          <div className="ml-auto flex items-center gap-1 md:ml-0">
            <Link href="/track-order" className="hidden rounded-lg px-3 py-2 text-sm hover:bg-pink-50 lg:block">
              Track Order
            </Link>

            <Link href="/wishlist" aria-label="Wishlist" className="relative rounded-lg px-3 py-2 hover:bg-pink-50">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" /></svg>
              {wishlist.length > 0 && (
                <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-pink-600 px-1 text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link href="/cart" aria-label="Cart" className="relative rounded-lg px-3 py-2 hover:bg-pink-50">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6h15l-1.5 9h-12z" /><path d="M6 6 5 3H2" /><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /></svg>
              {cartCount > 0 && (
                <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-pink-600 px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        <div className="border-t px-4 pb-3 pt-2 md:hidden">
          <button onClick={() => setPincodeOpen(true)} className="mb-2 text-sm">
            <span className="text-gray-500">Deliver to: </span>
            <span className="font-semibold text-pink-700">{city ? `${city.name} ${pincode}` : "Select pincode"} ▾</span>
          </button>
          <SearchBox />
        </div>

        <nav className="hidden border-t lg:block" aria-label="Main">
          <ul className="mx-auto flex max-w-7xl items-center gap-1 px-4">
            {menu.map((item) => (
              <li key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className="block px-4 py-3 text-sm font-medium text-gray-700 hover:text-pink-600"
                >
                  {item.label}
                  {item.columns && <span className="ml-1 text-xs">▾</span>}
                </Link>

                {item.columns && (
                  <div className="invisible absolute left-0 top-full z-50 flex gap-10 rounded-b-xl border bg-white p-6 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    {item.columns.map((column) => (
                      <div key={column.title} className="min-w-44">
                        <p className="mb-3 text-xs font-bold uppercase tracking-wide text-pink-700">{column.title}</p>
                        <ul className="space-y-2">
                          {column.links.map((link) => (
                            <li key={link.href + link.label}>
                              <Link href={link.href} className="text-sm text-gray-600 hover:text-pink-600">
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-black/40 lg:hidden" onClick={() => setMobileOpen(false)}>
          <aside className="h-full w-80 max-w-[85%] overflow-y-auto bg-white p-5" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xl font-extrabold text-pink-600">Pink<span className="text-gray-900">Buds</span></span>
              <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="text-xl">✕</button>
            </div>
            {menu.map((item) => (
              <details key={item.label} className="border-b py-2">
                <summary className="cursor-pointer py-2 font-semibold">{item.label}</summary>
                <ul className="space-y-2 pb-2 pl-3">
                  <li>
                    <Link href={item.href} onClick={() => setMobileOpen(false)} className="text-sm text-pink-700">
                      View all
                    </Link>
                  </li>
                  {item.columns?.flatMap((c) => c.links).map((link) => (
                    <li key={link.href + link.label}>
                      <Link href={link.href} onClick={() => setMobileOpen(false)} className="text-sm text-gray-600">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            <div className="mt-4 space-y-3 text-sm">
              <Link href="/track-order" onClick={() => setMobileOpen(false)} className="block">Track Order</Link>
              <Link href="/contact" onClick={() => setMobileOpen(false)} className="block">Contact Us</Link>
              <Link href="/faq" onClick={() => setMobileOpen(false)} className="block">FAQs</Link>
            </div>
          </aside>
        </div>
      )}

      <PincodeModal open={pincodeOpen} onClose={() => setPincodeOpen(false)} />
    </>
  );
}
