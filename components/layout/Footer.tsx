import Link from "next/link";

import { categories, occasions } from "@/lib/catalog";
import { cities } from "@/lib/delivery";
import { site } from "@/lib/site";

const help = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "FAQs", href: "/faq" },
  { label: "Track Order", href: "/track-order" },
  { label: "Delivery Policy", href: "/policies/delivery" },
  { label: "Refund & Cancellation", href: "/policies/refund" },
  { label: "Terms & Conditions", href: "/policies/terms" },
  { label: "Privacy Policy", href: "/policies/privacy" },
];

export default function Footer() {
  return (
    <footer className="mt-16 bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <p className="text-2xl font-extrabold text-pink-400">Pink<span className="text-white">Buds</span></p>
          <p className="mt-3 text-sm leading-6 text-gray-400">
            A Gurugram florist delivering fresh flowers, cakes and gifts across Delhi NCR — same day and at midnight.
          </p>
          <div className="mt-4 space-y-1 text-sm">
            <p>{site.phone}</p>
            <p>{site.email}</p>
            <p>{site.hours}</p>
          </div>
        </div>

        <FooterColumn title="Shop" links={categories.map((c) => ({ label: c.name, href: `/category/${c.slug}` })).concat([
          { label: "Same Day Delivery", href: "/collection/same-day" },
          { label: "Midnight Delivery", href: "/collection/midnight" },
        ])} />
        <FooterColumn title="Occasions" links={occasions.map((o) => ({ label: o.name, href: `/occasion/${o.slug}` }))} />
        <FooterColumn title="We Deliver In" links={cities.map((c) => ({ label: `Flowers to ${c.name}`, href: `/city/${c.slug}` }))} />
        <FooterColumn title="Help" links={help} />
      </div>

      <div className="border-t border-gray-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-gray-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.domain}. All rights reserved.</p>
          <p>Secure payments: UPI · Cards · Net Banking · Wallets</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="mb-4 text-sm font-bold uppercase tracking-wide text-white">{title}</p>
      <ul className="space-y-2 text-sm">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link href={link.href} className="hover:text-pink-400">{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
