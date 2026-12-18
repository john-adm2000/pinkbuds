"use client";

import { FormEvent, useState } from "react";

import { useLocation } from "@/context/LocationContext";
import { cities } from "@/lib/delivery";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function PincodeModal({ open, onClose }: Props) {
  const { setPincode } = useLocation();
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  if (!open) return null;

  const submit = (event: FormEvent) => {
    event.preventDefault();

    if (!/^\d{6}$/.test(value)) {
      setError("Please enter a valid 6-digit pincode.");
      return;
    }

    if (!setPincode(value)) {
      setError("Sorry, we currently deliver only within Delhi NCR.");
      return;
    }

    setError("");
    setValue("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pincode-title"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <h2 id="pincode-title" className="text-xl font-bold">Where should we deliver?</h2>
            <p className="mt-1 text-sm text-gray-500">
              Enter the recipient&apos;s pincode to see delivery options.
            </p>
          </div>
          <button onClick={onClose} aria-label="Close" className="text-xl text-gray-400 hover:text-gray-700">✕</button>
        </div>

        <form onSubmit={submit} className="mt-5 flex gap-2">
          <input
            autoFocus
            inputMode="numeric"
            maxLength={6}
            value={value}
            onChange={(event) => setValue(event.target.value.replace(/\D/g, ""))}
            placeholder="e.g. 122002"
            className="flex-1 rounded-lg border px-4 py-3 outline-none focus:border-pink-500"
          />
          <button className="rounded-lg bg-pink-600 px-5 font-semibold text-white hover:bg-pink-700">
            Apply
          </button>
        </form>

        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

        <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-gray-400">We deliver in</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {cities.map((city) => (
            <span key={city.slug} className="rounded-full bg-pink-50 px-3 py-1 text-xs text-pink-700">
              {city.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
