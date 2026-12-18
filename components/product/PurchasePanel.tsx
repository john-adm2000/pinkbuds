"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import DeliveryPicker, { DeliveryChoice } from "./DeliveryPicker";
import PincodeChecker from "./PincodeChecker";
import { useCart } from "@/context/CartContext";
import { useLocation } from "@/context/LocationContext";
import { formatDateKey, getShippingMethod, PREP_HOURS } from "@/lib/delivery";
import { formatPrice } from "@/lib/productUtils";
import { useNow } from "@/lib/useNow";
import { Product } from "@/types/product";

const EGGLESS_SURCHARGE = 50;
const MESSAGE_LIMIT = 200;

type Props = {
  product: Product;
  addons: Product[];
};

export default function PurchasePanel({ product, addons }: Props) {
  const router = useRouter();
  const now = useNow();
  const { addToCart } = useCart();
  const { city, pincode } = useLocation();

  const [variant, setVariant] = useState(product.variants[0]);
  const [eggless, setEggless] = useState(false);
  const [delivery, setDelivery] = useState<DeliveryChoice>({ date: "", method: "", slot: "" });
  const [messageCard, setMessageCard] = useState("");
  const [cakeMessage, setCakeMessage] = useState("");
  const [selectedAddons, setSelectedAddons] = useState<number[]>([]);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  const unitPrice = variant.price + (eggless ? EGGLESS_SURCHARGE : 0);
  const prepHours = product.category === "cakes" || product.category === "combos" ? PREP_HOURS.cakes : PREP_HOURS.default;

  const submit = (goToCart: boolean) => {
    if (!city) return setError("Please enter a Delhi NCR pincode to check delivery.");
    if (!delivery.date || !delivery.method || !delivery.slot) return setError("Please choose a delivery date, type and time slot.");

    const deliverySelection = {
      pincode,
      city: city.name,
      date: delivery.date,
      method: delivery.method,
      slot: delivery.slot,
    };

    const lineId = addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      variant: product.variants.length > 1 ? variant.label : "",
      unitPrice,
      eggless,
      delivery: deliverySelection,
      messageCard: messageCard.trim(),
      cakeMessage: cakeMessage.trim(),
    });

    addons
      .filter((addon) => selectedAddons.includes(addon.id))
      .forEach((addon) =>
        addToCart({
          productId: addon.id,
          slug: addon.slug,
          name: addon.name,
          image: addon.image,
          variant: "",
          unitPrice: addon.price,
          eggless: false,
          delivery: deliverySelection,
          messageCard: "",
          cakeMessage: "",
          addonOf: lineId,
        })
      );

    setError("");
    setSelectedAddons([]);

    if (goToCart) {
      router.push("/cart");
    } else {
      setAdded(true);
      setTimeout(() => setAdded(false), 2500);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-bold">{formatPrice(unitPrice)}</span>
        <span className="text-lg text-gray-400 line-through">{formatPrice(variant.oldPrice)}</span>
        <span className="font-semibold text-green-600">{product.discount}</span>
      </div>
      <p className="-mt-5 text-xs text-gray-500">Inclusive of all taxes</p>

      {product.variants.length > 1 && (
        <Section title={product.category === "cakes" ? "Select weight" : "Select size"}>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((option) => (
              <button
                key={option.label}
                type="button"
                onClick={() => setVariant(option)}
                className={`rounded-lg border px-4 py-2 text-sm transition ${
                  variant.label === option.label ? "border-pink-600 bg-pink-50 font-semibold text-pink-700" : "border-gray-200 hover:border-pink-300"
                }`}
              >
                {option.label} · {formatPrice(option.price)}
              </button>
            ))}
          </div>
        </Section>
      )}

      {product.egglessOption && (
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input type="checkbox" checked={eggless} onChange={(e) => setEggless(e.target.checked)} className="accent-pink-600" />
          Make it eggless (+{formatPrice(EGGLESS_SURCHARGE)})
        </label>
      )}

      <Section title="Check delivery">
        <PincodeChecker />
      </Section>

      {city && now && (
        <DeliveryPicker
          now={now}
          value={delivery}
          onChange={(value) => {
            setDelivery(value);
            setError("");
          }}
          prepHours={prepHours}
          sameDay={product.sameDay}
          midnight={product.midnight}
        />
      )}

      {product.personalizable && (
        <Section title="Message on cake (optional)">
          <input
            value={cakeMessage}
            maxLength={30}
            onChange={(e) => setCakeMessage(e.target.value)}
            placeholder="e.g. Happy Birthday Riya"
            className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-pink-500"
          />
        </Section>
      )}

      <Section title="Free message card (optional)">
        <textarea
          value={messageCard}
          maxLength={MESSAGE_LIMIT}
          onChange={(e) => setMessageCard(e.target.value)}
          rows={3}
          placeholder="Write a heartfelt message. We'll print it on a complimentary card."
          className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-pink-500"
        />
        <p className="text-right text-xs text-gray-400">{messageCard.length}/{MESSAGE_LIMIT}</p>
      </Section>

      {addons.length > 0 && (
        <Section title="Make it extra special">
          <div className="no-scrollbar flex gap-3 overflow-x-auto">
            {addons.map((addon) => {
              const checked = selectedAddons.includes(addon.id);
              return (
                <label
                  key={addon.id}
                  className={`w-32 shrink-0 cursor-pointer overflow-hidden rounded-lg border text-xs transition ${checked ? "border-pink-600 ring-1 ring-pink-600" : "border-gray-200"}`}
                >
                  <div className="relative aspect-square">
                    <Image src={addon.image} alt={addon.name} fill sizes="128px" className="object-cover" />
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setSelectedAddons((prev) => (checked ? prev.filter((id) => id !== addon.id) : [...prev, addon.id]))
                      }
                      className="absolute right-2 top-2 h-4 w-4 accent-pink-600"
                    />
                  </div>
                  <div className="p-2">
                    <p className="line-clamp-1 font-medium">{addon.name}</p>
                    <p className="font-semibold text-pink-700">+{formatPrice(addon.price)}</p>
                  </div>
                </label>
              );
            })}
          </div>
        </Section>
      )}

      {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      {delivery.slot && delivery.method && (
        <p className="text-sm text-gray-600">
          Delivery: <strong>{formatDateKey(delivery.date)}</strong>, {getShippingMethod(delivery.method).name}, {delivery.slot}
        </p>
      )}

      <div className="sticky bottom-0 -mx-4 flex gap-3 border-t bg-white p-4 sm:static sm:mx-0 sm:border-0 sm:p-0">
        <button onClick={() => submit(false)} className="flex-1 rounded-lg border-2 border-pink-600 py-3.5 font-semibold text-pink-600 hover:bg-pink-50">
          {added ? "Added ✓" : "Add to Cart"}
        </button>
        <button onClick={() => submit(true)} className="flex-1 rounded-lg bg-pink-600 py-3.5 font-semibold text-white hover:bg-pink-700">
          Buy Now
        </button>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-sm font-semibold">{title}</p>
      {children}
    </div>
  );
}
