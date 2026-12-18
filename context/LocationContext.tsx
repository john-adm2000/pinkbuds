"use client";

import { createContext, ReactNode, useContext } from "react";

import { City, findCityByPincode } from "@/lib/delivery";
import { createPersistentStore, usePersistentStore } from "@/lib/storage";

const pincodeStore = createPersistentStore<string>("pinkbuds-pincode", "");

interface LocationContextType {
  pincode: string;
  city: City | null;
  setPincode: (pincode: string) => City | null;
  clearPincode: () => void;
}

const LocationContext = createContext<LocationContextType | null>(null);

export function LocationProvider({ children }: { children: ReactNode }) {
  const pincode = usePersistentStore(pincodeStore);
  const city = findCityByPincode(pincode);

  const setPincode = (value: string) => {
    const match = findCityByPincode(value);
    if (match) pincodeStore.set(value);
    return match;
  };

  return (
    <LocationContext.Provider
      value={{
        pincode: city ? pincode : "",
        city,
        setPincode,
        clearPincode: () => pincodeStore.set(""),
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (!context) throw new Error("useLocation must be used inside LocationProvider");
  return context;
}
