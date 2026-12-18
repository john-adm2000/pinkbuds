"use client";

import Image from "next/image";
import Link from "next/link";

import { CartLine, useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/productUtils";

export default function CartLineItem({ line, expired }: { line: CartLine; expired: boolean }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className={`flex gap-4 py-4 ${line.addonOf ? "pl-6" : ""}`}>
      <Link href={`/shop/${line.slug}`} className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-pink-50">
        <Image src={line.image} alt={line.name} fill sizes="80px" className="object-cover" />
      </Link>

      <div className="flex-1 text-sm">
        <div className="flex justify-between gap-3">
          <Link href={`/shop/${line.slug}`} className="font-medium hover:text-pink-600">
            {line.addonOf && <span className="mr-1 rounded bg-pink-100 px-1.5 py-0.5 text-[10px] font-semibold text-pink-700">ADD-ON</span>}
            {line.name}
          </Link>
          <span className="font-semibold">{formatPrice(line.unitPrice * line.quantity)}</span>
        </div>

        <p className="mt-0.5 text-xs text-gray-500">
          {[line.variant, line.eggless && "Eggless", line.cakeMessage && `On cake: “${line.cakeMessage}”`].filter(Boolean).join(" · ")}
        </p>
        {line.messageCard && <p className="mt-1 line-clamp-2 text-xs italic text-gray-500">Card: “{line.messageCard}”</p>}
        {expired && !line.addonOf && (
          <p className="mt-1 text-xs font-semibold text-red-600">
            This delivery slot is no longer available. Remove the item and <Link href={`/shop/${line.slug}`} className="underline">pick a new slot</Link>.
          </p>
        )}

        <div className="mt-2 flex items-center gap-4">
          <div className="flex items-center rounded-lg border">
            <button aria-label="Decrease quantity" onClick={() => updateQuantity(line.lineId, line.quantity - 1)} className="px-3 py-1">−</button>
            <span className="w-6 text-center">{line.quantity}</span>
            <button aria-label="Increase quantity" onClick={() => updateQuantity(line.lineId, line.quantity + 1)} className="px-3 py-1">+</button>
          </div>
          <button onClick={() => removeFromCart(line.lineId)} className="text-xs font-semibold text-gray-500 hover:text-red-600">
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
