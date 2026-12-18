"use client";

import Image from "next/image";

import { formatDateKey, getShippingMethod } from "@/lib/delivery";
import { Order } from "@/lib/orders";
import { formatPrice } from "@/lib/productUtils";

const steps: Order["status"][] = ["Confirmed", "Being prepared", "Out for delivery", "Delivered"];

export default function OrderDetails({ order }: { order: Order }) {
  const current = steps.indexOf(order.status);
  const first = order.lines[0];

  return (
    <div className="space-y-6">
      <ol className="grid grid-cols-4 gap-2 text-center text-xs">
        {steps.map((step, i) => (
          <li key={step}>
            <div className={`mx-auto h-2 rounded-full ${i <= current ? "bg-pink-600" : "bg-gray-200"}`} />
            <span className={`mt-2 block ${i <= current ? "font-semibold text-pink-700" : "text-gray-400"}`}>{step}</span>
          </li>
        ))}
      </ol>

      <div className="grid gap-4 rounded-xl border bg-white p-5 text-sm sm:grid-cols-2">
        <div>
          <p className="font-semibold">Delivering to</p>
          <p className="mt-1 text-gray-600">
            {order.recipient.name} · {order.recipient.mobile}<br />
            {[order.recipient.line1, order.recipient.line2, order.recipient.landmark].filter(Boolean).join(", ")}<br />
            {order.recipient.city} – {order.recipient.pincode}
          </p>
        </div>
        <div>
          <p className="font-semibold">Delivery</p>
          <p className="mt-1 text-gray-600">
            {formatDateKey(first.delivery.date)}<br />
            {getShippingMethod(first.delivery.method).name}, {first.delivery.slot}
          </p>
        </div>
      </div>

      <div className="divide-y rounded-xl border bg-white px-5">
        {order.lines.map((line) => (
          <div key={line.lineId} className="flex items-center gap-4 py-3 text-sm">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
              <Image src={line.image} alt={line.name} fill sizes="56px" className="object-cover" />
            </div>
            <div className="flex-1">
              <p className="font-medium">{line.name} × {line.quantity}</p>
              <p className="text-xs text-gray-500">{formatDateKey(line.delivery.date)} · {line.delivery.slot}</p>
            </div>
            <span className="font-semibold">{formatPrice(line.unitPrice * line.quantity)}</span>
          </div>
        ))}
        <div className="space-y-1 py-3 text-sm">
          <p className="flex justify-between"><span>Items</span><span>{formatPrice(order.subtotal)}</span></p>
          <p className="flex justify-between"><span>Delivery</span><span>{order.deliveryCharge ? formatPrice(order.deliveryCharge) : "FREE"}</span></p>
          {order.discount > 0 && <p className="flex justify-between text-green-700"><span>Coupon {order.coupon}</span><span>– {formatPrice(order.discount)}</span></p>}
          <p className="flex justify-between font-bold"><span>Paid via {order.paymentMethod}</span><span>{formatPrice(order.total)}</span></p>
        </div>
      </div>
    </div>
  );
}
