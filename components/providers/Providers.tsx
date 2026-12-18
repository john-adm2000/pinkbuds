"use client";

import { ReactNode } from "react";

import { CartProvider } from "@/context/CartContext";
import { LocationProvider } from "@/context/LocationContext";
import { WishlistProvider } from "@/context/WishlistContext";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <LocationProvider>
      <WishlistProvider>
        <CartProvider>{children}</CartProvider>
      </WishlistProvider>
    </LocationProvider>
  );
}
