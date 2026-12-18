"use client";

import { FormEvent, useState } from "react";

import { useLocation } from "@/context/LocationContext";

export default function PincodeChecker() {
  const { city, pincode, setPincode, clearPincode } = useLocation();
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!/^\d{6}$/.test(value)) return setError("Enter a valid 6-digit pincode.");
    if (!setPincode(value)) return setError("Sorry, we don't deliver to this pincode yet. We serve Delhi NCR only.");
    setError("");
  };

  if (city) {
    return (
      <div className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm">
        <span>
          Delivering to <strong>{city.name} – {pincode}</strong>
        </span>
        <button onClick={() => { clearPincode(); setValue(""); }} className="font-semibold text-pink-600 hover:underline">
          Change
        </button>
      </div>
    );
  }

  return (
    <div>
      <form onSubmit={submit} className="flex gap-2">
        <input
          inputMode="numeric"
          maxLength={6}
          value={value}
          onChange={(event) => setValue(event.target.value.replace(/\D/g, ""))}
          placeholder="Enter delivery pincode"
          aria-label="Delivery pincode"
          className="flex-1 rounded-lg border px-4 py-3 text-sm outline-none focus:border-pink-500"
        />
        <button className="rounded-lg border border-pink-600 px-5 text-sm font-semibold text-pink-600 hover:bg-pink-50">
          Check
        </button>
      </form>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
