import { site } from "@/lib/site";

export default function AnnouncementBar() {
  return (
    <div className="bg-pink-700 text-xs text-white sm:text-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-4 py-2 sm:justify-between">
        <span>Same-day & midnight delivery across Delhi NCR</span>
        <span className="hidden md:block">Flat 10% off your first order — use WELCOME10</span>
        <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hidden hover:underline sm:block">
          Call us: {site.phone}
        </a>
      </div>
    </div>
  );
}
