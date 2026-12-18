"use client";

import { CartLine } from "@/context/CartContext";
import { createPersistentStore } from "@/lib/storage";

export interface Address {
  name: string;
  mobile: string;
  line1: string;
  line2: string;
  landmark: string;
  pincode: string;
  city: string;
  type: "Home" | "Office" | "Other";
}

export interface Order {
  id: string;
  createdAt: string;
  lines: CartLine[];
  recipient: Address;
  sender: { name: string; mobile: string; email: string };
  paymentMethod: string;
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  total: number;
  coupon: string | null;
  status: "Confirmed" | "Being prepared" | "Out for delivery" | "Delivered";
}

export const ordersStore = createPersistentStore<Order[]>("pinkbuds-orders", []);

export function newOrderId() {
  return `PB${Date.now().toString().slice(-8)}`;
}

/** Strips formatting and a leading +91 / 0 so pasted numbers compare as 10 digits. */
export function normalizeMobile(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length > 10 ? digits.replace(/^(91|0)/, "") : digits;
}
