import { CartLine } from "@/context/CartContext";
import { availableSlots, getShippingMethod, PREP_HOURS } from "@/lib/delivery";
import { products } from "@/components/data/products";

export function isSlotExpired(line: CartLine, now: Date) {
  const product = products.find((p) => p.id === line.productId);
  const prep = product && (product.category === "cakes" || product.category === "combos") ? PREP_HOURS.cakes : PREP_HOURS.default;
  const slots = availableSlots(getShippingMethod(line.delivery.method), line.delivery.date, prep, now);
  return !slots.some((slot) => slot.label === line.delivery.slot);
}
