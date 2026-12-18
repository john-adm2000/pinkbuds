"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { unsplash } from "@/lib/catalog";

const slides = [
  {
    title: "Fresh Flowers, Delivered Today",
    text: "Hand-tied in Gurugram every morning and delivered across Delhi NCR in as little as 3 hours.",
    cta: "Shop Same Day",
    href: "/collection/same-day",
    image: unsplash("1563241527-3004b7be0ffd", 1200),
    tint: "from-pink-900/70",
  },
  {
    title: "Midnight Surprises",
    text: "Roses and cakes at the stroke of midnight — be the first to wish them.",
    cta: "Explore Midnight Gifts",
    href: "/collection/midnight",
    image: unsplash("1494972308805-463bc619d34e", 1200),
    tint: "from-rose-950/80",
  },
  {
    title: "Cakes Baked Fresh on Order",
    text: "Eggless options, custom messages and half-kg to 2 kg sizes for every celebration.",
    cta: "Order a Cake",
    href: "/category/cakes",
    image: unsplash("1578985545062-69928b1d9587", 1200),
    tint: "from-amber-950/80",
  },
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 pt-4">
      <div className="relative h-64 overflow-hidden rounded-2xl sm:h-80 lg:h-[420px]">
        {slides.map((slide, i) => (
          <div
            key={slide.title}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-opacity duration-700 ${i === index ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <Image src={slide.image} alt="" fill priority={i === 0} sizes="(max-width: 1280px) 100vw, 1280px" className="object-cover" />
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.tint} to-transparent`} />
            <div className="relative flex h-full max-w-xl flex-col justify-center p-6 text-white sm:p-12">
              <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-tight sm:text-5xl">{slide.title}</h1>
              <p className="mt-3 text-sm text-white/90 sm:text-lg">{slide.text}</p>
              <Link href={slide.href} tabIndex={i === index ? 0 : -1} className="mt-6 w-fit rounded-lg bg-white px-6 py-3 font-semibold text-pink-700 hover:bg-pink-50">
                {slide.cta}
              </Link>
            </div>
          </div>
        ))}

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
          {slides.map((slide, i) => (
            <button
              key={slide.title}
              aria-label={`Show slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-white" : "w-2 bg-white/60"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
