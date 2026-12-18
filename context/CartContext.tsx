"use client";

import { createContext, ReactNode, useContext } from "react";

import {
  FREE_STANDARD_DELIVERY_ABOVE,
  getShippingMethod,
  ShippingMethodId,
} from "@/lib/delivery";
import { ordersStore } from "@/lib/orders";
import { createPersistentStore, usePersistentStore } from "@/lib/storage";

export interface DeliverySelection {
  pincode: string;
  city: string;
  date: string;
  method: ShippingMethodId;
  slot: string;
}

export interface CartLine {
  lineId: string;
  productId: number;
  slug: string;
  name: string;
  image: string;
  variant: string;
  unitPrice: number;
  eggless: boolean;
  quantity: number;
  delivery: DeliverySelection;
  messageCard: string;
  cakeMessage: string;
  addonOf?: string;
}

export interface Coupon {
  code: string;
  description: string;
  minOrder: number;
  firstOrderOnly?: boolean;
  apply: (subtotal: number) => number;
}

export const coupons: Coupon[] = [
  {
    code: "WELCOME10",
    description: "10% off your first order (up to ₹300)",
    minOrder: 0,
    firstOrderOnly: true,
    apply: (subtotal) => Math.min(300, Math.round(subtotal * 0.1)),
  },
  {
    code: "PINK150",
    description: "₹150 off on orders above ₹1,499",
    minOrder: 1499,
    apply: () => 150,
  },
];

interface CartState {
  lines: CartLine[];
  coupon: string | null;
}

const cartStore = createPersistentStore<CartState>("pinkbuds-cart-v2", {
  lines: [],
  coupon: null,
});

export type NewCartLine = Omit<CartLine, "lineId" | "quantity"> & {
  quantity?: number;
};

const deliveryKey = (d: DeliverySelection) => `${d.date}|${d.method}|${d.slot}|${d.pincode}`;

export function deliveryGroups(lines: CartLine[], subtotal: number) {
  const groups = new Map<string, { delivery: DeliverySelection; lines: CartLine[]; charge: number }>();

  for (const line of lines) {
    const key = deliveryKey(line.delivery);
    const group = groups.get(key);

    if (group) {
      group.lines.push(line);
    } else {
      const method = getShippingMethod(line.delivery.method);
      const charge =
        method.id === "standard" && subtotal >= FREE_STANDARD_DELIVERY_ABOVE
          ? 0
          : method.charge;
      groups.set(key, { delivery: line.delivery, lines: [line], charge });
    }
  }

  return [...groups.values()];
}

interface CartContextType {
  cart: CartLine[];
  addToCart: (line: NewCartLine) => string;
  removeFromCart: (lineId: string) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  deliveryCharge: number;
  coupon: Coupon | null;
  discount: number;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const state = usePersistentStore(cartStore);
  const cart = state.lines;

  const subtotal = cart.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
  const deliveryCharge = deliveryGroups(cart, subtotal).reduce((sum, group) => sum + group.charge, 0);
  const hasOrdered = usePersistentStore(ordersStore).length > 0;
  const isEligible = (c: Coupon) => subtotal >= c.minOrder && !(c.firstOrderOnly && hasOrdered);
  const coupon = coupons.find((c) => c.code === state.coupon && isEligible(c)) ?? null;
  const discount = coupon ? coupon.apply(subtotal) : 0;

  const addToCart = (line: NewCartLine) => {
    const lineId = JSON.stringify([
      line.productId,
      line.variant,
      line.eggless ? "eggless" : "egg",
      deliveryKey(line.delivery),
      line.messageCard,
      line.cakeMessage,
      line.addonOf ?? "",
    ]);

    cartStore.set((prev) => {
      const existing = prev.lines.find((item) => item.lineId === lineId);
      const quantity = line.quantity ?? 1;

      return {
        ...prev,
        lines: existing
          ? prev.lines.map((item) =>
              item.lineId === lineId ? { ...item, quantity: item.quantity + quantity } : item
            )
          : [...prev.lines, { ...line, lineId, quantity }],
      };
    });

    return lineId;
  };

  const removeFromCart = (lineId: string) =>
    cartStore.set((prev) => ({
      ...prev,
      lines: prev.lines.filter((item) => item.lineId !== lineId && item.addonOf !== lineId),
    }));

  const updateQuantity = (lineId: string, quantity: number) => {
    if (quantity <= 0) return removeFromCart(lineId);
    cartStore.set((prev) => ({
      ...prev,
      lines: prev.lines.map((item) => (item.lineId === lineId ? { ...item, quantity } : item)),
    }));
  };

  const applyCoupon = (code: string) => {
    const match = coupons.find((c) => c.code === code.trim().toUpperCase());

    if (!match) return { ok: false, message: "This coupon code is not valid." };
    if (match.firstOrderOnly && hasOrdered) {
      return { ok: false, message: `${match.code} is only valid on your first order.` };
    }
    if (subtotal < match.minOrder) {
      return { ok: false, message: `Add items worth ₹${match.minOrder - subtotal} more to use ${match.code}.` };
    }

    cartStore.set((prev) => ({ ...prev, coupon: match.code }));
    return { ok: true, message: `${match.code} applied — you saved ₹${match.apply(subtotal)}!` };
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart: () => cartStore.set({ lines: [], coupon: null }),
        cartCount: cart.reduce((sum, line) => sum + line.quantity, 0),
        subtotal,
        deliveryCharge,
        coupon,
        discount,
        applyCoupon,
        removeCoupon: () => cartStore.set((prev) => ({ ...prev, coupon: null })),
        total: Math.max(0, subtotal - discount + deliveryCharge),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
