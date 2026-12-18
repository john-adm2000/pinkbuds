"use client";

import { useState } from "react";

import { coupons, useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/productUtils";

export default function OrderSummary({ children }: { children?: React.ReactNode }) {
  const { subtotal, deliveryCharge, discount, coupon, total, applyCoupon, removeCoupon } = useCart();
  const [code, setCode] = useState("");
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const submit = () => {
    const result = applyCoupon(code);
    setFeedback(result);
    if (result.ok) setCode("");
  };

  return (
    <div className="space-y-4 lg:sticky lg:top-36">
      <div className="rounded-xl border bg-white p-5">
        <p className="mb-3 font-semibold">Apply coupon</p>
        {coupon ? (
          <div className="flex items-center justify-between rounded-lg bg-green-50 px-3 py-2 text-sm">
            <span><strong>{coupon.code}</strong> applied</span>
            <button onClick={() => { removeCoupon(); setFeedback(null); }} className="font-semibold text-pink-600">Remove</button>
          </div>
        ) : (
          <div className="flex gap-2">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  submit();
                }
              }}
              placeholder="Enter coupon code"
              aria-label="Coupon code"
              className="flex-1 rounded-lg border px-3 py-2 text-sm uppercase outline-none focus:border-pink-500"
            />
            <button type="button" onClick={submit} className="rounded-lg bg-gray-900 px-4 text-sm font-semibold text-white">Apply</button>
          </div>
        )}
        {feedback && <p className={`mt-2 text-xs ${feedback.ok ? "text-green-700" : "text-red-600"}`}>{feedback.message}</p>}
        {!coupon && (
          <ul className="mt-3 space-y-1 text-xs text-gray-500">
            {coupons.map((c) => (
              <li key={c.code}><button type="button" onClick={() => setCode(c.code)} className="font-semibold text-pink-700">{c.code}</button> — {c.description}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="rounded-xl border bg-white p-5">
        <p className="mb-4 font-semibold">Price details</p>
        <dl className="space-y-2 text-sm">
          <Row label="Items total" value={formatPrice(subtotal)} />
          <Row label="Delivery charges" value={deliveryCharge === 0 ? "FREE" : formatPrice(deliveryCharge)} />
          {discount > 0 && <Row label={`Coupon (${coupon?.code})`} value={`– ${formatPrice(discount)}`} className="text-green-700" />}
          <div className="border-t pt-3">
            <Row label="Total payable" value={formatPrice(total)} className="text-base font-bold" />
          </div>
        </dl>
        <p className="mt-2 text-xs text-gray-500">All prices are inclusive of taxes.</p>
        {children}
      </div>
    </div>
  );
}

function Row({ label, value, className = "" }: { label: string; value: string; className?: string }) {
  return (
    <div className={`flex justify-between ${className}`}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
