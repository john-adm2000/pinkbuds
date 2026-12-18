"use client";

import {
  availableSlots,
  formatDateKey,
  ShippingMethodId,
  shippingMethods,
  upcomingDates,
} from "@/lib/delivery";

export interface DeliveryChoice {
  date: string;
  method: ShippingMethodId | "";
  slot: string;
}

type Props = {
  now: Date;
  value: DeliveryChoice;
  onChange: (value: DeliveryChoice) => void;
  prepHours: number;
  sameDay: boolean;
  midnight: boolean;
};

export default function DeliveryPicker({ now, value, onChange, prepHours, sameDay, midnight }: Props) {
  const dates = upcomingDates(8, now).filter((_, i) => sameDay || i > 0);

  const methods = shippingMethods
    .filter((m) => midnight || m.id !== "midnight")
    .map((method) => ({ method, slots: value.date ? availableSlots(method, value.date, prepHours, now) : [] }));

  const current = methods.find((m) => m.method.id === value.method);

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-sm font-semibold">1. Select delivery date</p>
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {dates.map((date, i) => {
            const usable = methods.some((m) => availableSlots(m.method, date, prepHours, now).length > 0);
            const [weekday, ...rest] = formatDateKey(date).split(" ");
            const label = date === upcomingDates(1, now)[0] ? "Today" : i <= 1 && date === upcomingDates(2, now)[1] ? "Tomorrow" : weekday.replace(",", "");
            return (
              <button
                key={date}
                type="button"
                disabled={!usable}
                onClick={() => onChange({ date, method: "", slot: "" })}
                className={`flex w-16 shrink-0 flex-col items-center rounded-lg border px-2 py-2 text-xs transition disabled:cursor-not-allowed disabled:opacity-40 ${
                  value.date === date ? "border-pink-600 bg-pink-50 text-pink-700" : "border-gray-200 hover:border-pink-300"
                }`}
              >
                <span className="font-semibold">{label}</span>
                <span>{rest.join(" ")}</span>
              </button>
            );
          })}
        </div>
      </div>

      {value.date && (
        <div>
          <p className="mb-2 text-sm font-semibold">2. Select delivery type</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {methods.map(({ method, slots }) => (
              <button
                key={method.id}
                type="button"
                disabled={slots.length === 0}
                onClick={() => onChange({ ...value, method: method.id, slot: slots.length === 1 ? slots[0].label : "" })}
                className={`rounded-lg border p-3 text-left transition disabled:cursor-not-allowed disabled:opacity-40 ${
                  value.method === method.id ? "border-pink-600 bg-pink-50" : "border-gray-200 hover:border-pink-300"
                }`}
              >
                <span className="flex justify-between text-sm font-semibold">
                  {method.name}
                  <span className="text-pink-700">₹{method.charge}</span>
                </span>
                <span className="mt-0.5 block text-xs text-gray-500">
                  {slots.length ? method.description : "Not available for this date"}
                </span>
              </button>
            ))}
          </div>
          {value.method === "standard" && (
            <p className="mt-2 text-xs text-green-700">Standard delivery is free on orders of ₹999 and above.</p>
          )}
        </div>
      )}

      {current && current.slots.length > 1 && (
        <div>
          <p className="mb-2 text-sm font-semibold">3. Select time slot</p>
          <div className="flex flex-wrap gap-2">
            {current.slots.map((slot) => (
              <button
                key={slot.label}
                type="button"
                onClick={() => onChange({ ...value, slot: slot.label })}
                className={`rounded-lg border px-3 py-2 text-xs transition ${
                  value.slot === slot.label ? "border-pink-600 bg-pink-50 text-pink-700" : "border-gray-200 hover:border-pink-300"
                }`}
              >
                {slot.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
