import type { Metadata } from "next";

import ContentPage from "@/components/layout/ContentPage";
import { cities, shippingMethods } from "@/lib/delivery";

export const metadata: Metadata = { title: "FAQs" };

const faqs = [
  { q: "Where do you deliver?", a: `We deliver only within Delhi NCR: ${cities.map((c) => c.name).join(", ")}. Enter the recipient's pincode on any product page to confirm.` },
  { q: "Can I get same-day delivery?", a: "Yes. Most flowers can be delivered today if the slot starts at least 3 hours from now (4 hours for cakes and combos)." },
  { q: "What delivery options do you offer?", a: shippingMethods.map((m) => `${m.name} (₹${m.charge})`).join(", ") + ". Standard delivery is free on orders of ₹999 and above." },
  { q: "Until when can I book midnight delivery?", a: "Midnight delivery for the same night can be booked until 9 PM." },
  { q: "Can I add a personal message?", a: "Yes — every order includes a free printed message card. Cakes can also have a short message written on them." },
  { q: "Do you have eggless cakes?", a: "All our cakes can be made eggless for a small extra charge. Select the option on the product page." },
  { q: "Can I change or cancel my order?", a: "Contact us at least 6 hours before your delivery slot to change the address, date or time. See our refund policy for cancellations." },
];

export default function FaqPage() {
  return (
    <ContentPage title="Frequently Asked Questions">
      {faqs.map((faq) => (
        <details key={faq.q} className="rounded-xl border p-4">
          <summary className="cursor-pointer font-semibold text-gray-900">{faq.q}</summary>
          <p className="mt-2">{faq.a}</p>
        </details>
      ))}
    </ContentPage>
  );
}
