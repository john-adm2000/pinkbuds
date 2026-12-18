import type { Metadata } from "next";

import ContentPage from "@/components/layout/ContentPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <ContentPage title="Contact Us">
      <p>We&apos;re happy to help with orders, custom arrangements and corporate gifting.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="rounded-xl border p-5 hover:border-pink-400">
          <p className="font-semibold text-gray-900">Call us</p>
          <p>{site.phone}</p>
        </a>
        <a href={`https://wa.me/${site.whatsapp}`} className="rounded-xl border p-5 hover:border-pink-400">
          <p className="font-semibold text-gray-900">WhatsApp</p>
          <p>Chat with our team</p>
        </a>
        <a href={`mailto:${site.email}`} className="rounded-xl border p-5 hover:border-pink-400">
          <p className="font-semibold text-gray-900">Email</p>
          <p>{site.email}</p>
        </a>
        <div className="rounded-xl border p-5">
          <p className="font-semibold text-gray-900">Studio</p>
          <p>{site.address}</p>
          <p className="text-sm">{site.hours}</p>
        </div>
      </div>
    </ContentPage>
  );
}
