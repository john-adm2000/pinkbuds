"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import OrderSummary from "@/components/cart/OrderSummary";
import { useCart } from "@/context/CartContext";
import { isSlotExpired } from "@/lib/cartValidation";
import { findCityByPincode } from "@/lib/delivery";
import { Address, newOrderId, normalizeMobile, Order, ordersStore } from "@/lib/orders";
import { useNow } from "@/lib/useNow";

const paymentMethods = [
  { id: "upi", label: "UPI", note: "Google Pay, PhonePe, Paytm & more" },
  { id: "card", label: "Credit / Debit Card", note: "Visa, Mastercard, RuPay, Amex" },
  { id: "netbanking", label: "Net Banking", note: "All major Indian banks" },
  { id: "wallet", label: "Wallets", note: "Paytm, Amazon Pay, Mobikwik" },
];

const emptyAddress: Address = { name: "", mobile: "", line1: "", line2: "", landmark: "", pincode: "", city: "", type: "Home" };

export default function CheckoutPage() {
  const router = useRouter();
  const now = useNow();
  const cart = useCart();

  const cartPincode = cart.cart[0]?.delivery.pincode ?? "";
  const [recipient, setRecipient] = useState<Address>(emptyAddress);
  const [sender, setSender] = useState({ name: "", mobile: "", email: "" });
  const [payment, setPayment] = useState("upi");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [placing, setPlacing] = useState(false);

  if (cart.cart.length === 0 && !placing) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Nothing to check out</h1>
        <Link href="/shop" className="mt-6 inline-block rounded-lg bg-pink-600 px-6 py-3 font-semibold text-white">Browse products</Link>
      </div>
    );
  }

  const city = findCityByPincode(cartPincode);

  const validate = () => {
    const next: Record<string, string> = {};
    const mobile = /^[6-9]\d{9}$/;
    if (!recipient.name.trim()) next.rName = "Recipient name is required";
    if (!mobile.test(normalizeMobile(recipient.mobile))) next.rMobile = "Enter a valid 10-digit mobile number";
    if (recipient.line1.trim().length < 5) next.line1 = "Enter house / flat no. and street";
    if (!sender.name.trim()) next.sName = "Your name is required";
    if (!mobile.test(normalizeMobile(sender.mobile))) next.sMobile = "Enter a valid 10-digit mobile number";
    if (!/^\S+@\S+\.\S+$/.test(sender.email)) next.email = "Enter a valid email";
    if (now && cart.cart.some((line) => isSlotExpired(line, now))) next.slot = "A delivery slot in your cart has expired. Please update your cart.";
    if (new Set(cart.cart.map((l) => l.delivery.pincode)).size > 1) next.slot = "All items must be delivered to the same pincode.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const placeOrder = async (event: FormEvent) => {
    event.preventDefault();
    if (!validate() || !city) return;

    setPlacing(true);
    // TODO: create a Razorpay order on the server and open Razorpay Checkout here.
    await new Promise((resolve) => setTimeout(resolve, 800));

    const order: Order = {
      id: newOrderId(),
      createdAt: new Date().toISOString(),
      lines: cart.cart,
      recipient: { ...recipient, mobile: normalizeMobile(recipient.mobile), pincode: cartPincode, city: city.name },
      sender: { ...sender, mobile: normalizeMobile(sender.mobile) },
      paymentMethod: paymentMethods.find((p) => p.id === payment)!.label,
      subtotal: cart.subtotal,
      discount: cart.discount,
      deliveryCharge: cart.deliveryCharge,
      total: cart.total,
      coupon: cart.coupon?.code ?? null,
      status: "Confirmed",
    };

    ordersStore.set((prev) => [order, ...prev]);
    router.push(`/order/${order.id}`);
    cart.clearCart();
  };

  const field = (label: string, value: string, onChange: (v: string) => void, error?: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="block text-sm">
      <span className="mb-1 block text-gray-600">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-lg border px-3 py-2.5 outline-none focus:border-pink-500 ${error ? "border-red-400" : ""}`}
        {...props}
      />
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );

  const digits = (v: string) => v.replace(/[^\d+ ]/g, "").slice(0, 16);

  return (
    <form onSubmit={placeOrder} className="mx-auto max-w-7xl px-4 py-8" noValidate>
      <h1 className="text-2xl font-bold sm:text-3xl">Checkout</h1>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <section className="rounded-xl border bg-white p-5">
            <h2 className="mb-4 text-lg font-semibold">1. Recipient details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {field("Recipient name", recipient.name, (v) => setRecipient({ ...recipient, name: v }), errors.rName)}
              {field("Recipient mobile", recipient.mobile, (v) => setRecipient({ ...recipient, mobile: digits(v) }), errors.rMobile, { inputMode: "tel" })}
              <div className="sm:col-span-2">
                {field("House / flat no., building, street", recipient.line1, (v) => setRecipient({ ...recipient, line1: v }), errors.line1)}
              </div>
              {field("Area / locality (optional)", recipient.line2, (v) => setRecipient({ ...recipient, line2: v }))}
              {field("Landmark (optional)", recipient.landmark, (v) => setRecipient({ ...recipient, landmark: v }))}
              <div className="text-sm">
                <span className="mb-1 block text-gray-600">Pincode</span>
                <p className="rounded-lg border bg-gray-50 px-3 py-2.5">
                  {cartPincode} {city && <span className="text-gray-500">· {city.name}, {city.state}</span>}
                </p>
                <Link href="/cart" className="mt-1 block text-xs text-pink-600">Pincode is set from your cart items</Link>
              </div>
              <div className="text-sm">
                <span className="mb-1 block text-gray-600">Address type</span>
                <div className="flex gap-2">
                  {(["Home", "Office", "Other"] as const).map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => setRecipient({ ...recipient, type })}
                      className={`rounded-lg border px-4 py-2 ${recipient.type === type ? "border-pink-600 bg-pink-50 text-pink-700" : ""}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-xl border bg-white p-5">
            <h2 className="mb-4 text-lg font-semibold">2. Your details</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {field("Your name", sender.name, (v) => setSender({ ...sender, name: v }), errors.sName)}
              {field("Your mobile", sender.mobile, (v) => setSender({ ...sender, mobile: digits(v) }), errors.sMobile, { inputMode: "tel" })}
              {field("Email", sender.email, (v) => setSender({ ...sender, email: v }), errors.email, { type: "email" })}
            </div>
            <p className="mt-3 text-xs text-gray-500">We&apos;ll send order updates and delivery confirmation to you.</p>
          </section>

          <section className="rounded-xl border bg-white p-5">
            <h2 className="mb-4 text-lg font-semibold">3. Payment</h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {paymentMethods.map((method) => (
                <label key={method.id} className={`flex cursor-pointer gap-3 rounded-lg border p-3 ${payment === method.id ? "border-pink-600 bg-pink-50" : ""}`}>
                  <input type="radio" name="payment" checked={payment === method.id} onChange={() => setPayment(method.id)} className="mt-1 accent-pink-600" />
                  <span>
                    <span className="block text-sm font-semibold">{method.label}</span>
                    <span className="text-xs text-gray-500">{method.note}</span>
                  </span>
                </label>
              ))}
            </div>
            <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
              Demo mode: payment is simulated. Connect Razorpay to accept real payments.
            </p>
          </section>

          {errors.slot && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{errors.slot}</p>}
        </div>

        <OrderSummary>
          <button
            type="submit"
            disabled={placing}
            className="mt-5 w-full rounded-lg bg-pink-600 py-3.5 font-semibold text-white hover:bg-pink-700 disabled:opacity-60"
          >
            {placing ? "Placing order..." : "Place Order & Pay"}
          </button>
        </OrderSummary>
      </div>
    </form>
  );
}
