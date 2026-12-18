import type { Metadata } from "next";

import ContentPage from "@/components/layout/ContentPage";
import { cities } from "@/lib/delivery";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <ContentPage title="About PinkBuds">
      <p>
        PinkBuds is a florist studio based in Gurugram. Every bouquet is hand-tied by our florists on the day of delivery
        using flowers sourced fresh each morning.
      </p>
      <p>
        We focus on one region so we can deliver it well. Our own delivery team covers {cities.map((c) => c.name).join(", ")},
        with same-day, fixed-time, early-morning and midnight slots.
      </p>
      <h2>Our promise</h2>
      <ul>
        <li>Fresh flowers, hand-tied on the day of delivery</li>
        <li>Cakes baked fresh on order by trusted partner bakeries</li>
        <li>On-time delivery in the slot you choose</li>
        <li>Friendly help on call and WhatsApp</li>
      </ul>
    </ContentPage>
  );
}
