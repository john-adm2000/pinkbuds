"use client";

import { createContext, ReactNode, useContext } from "react";

import { createPersistentStore, usePersistentStore } from "@/lib/storage";

const wishlistStore = createPersistentStore<number[]>("pinkbuds-wishlist", []);

interface WishlistContextType {
  wishlist: number[];
  isWishlisted: (id: number) => boolean;
  toggleWishlist: (id: number) => void;
}

const WishlistContext = createContext<WishlistContextType | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const wishlist = usePersistentStore(wishlistStore);

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        isWishlisted: (id) => wishlist.includes(id),
        toggleWishlist: (id) =>
          wishlistStore.set((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
          ),
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used inside WishlistProvider");
  return context;
}
