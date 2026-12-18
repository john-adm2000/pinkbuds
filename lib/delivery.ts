export interface City {
  slug: string;
  name: string;
  state: string;
  image: string;
  areas: string[];
  pincodeRanges: [number, number][];
}

export const cities: City[] = [
  {
    slug: "gurugram",
    name: "Gurugram",
    state: "Haryana",
    image: "/images/products/premium-bouquet.png",
    areas: ["DLF Phase 1–5", "Sohna Road", "Golf Course Road", "Sector 56", "Cyber City", "MG Road"],
    pincodeRanges: [[122001, 122022], [122050, 122052], [122101, 122103]],
  },
  {
    slug: "delhi",
    name: "Delhi",
    state: "Delhi",
    image: "/images/products/rose.png",
    areas: ["Connaught Place", "South Delhi", "Dwarka", "Rohini", "Lajpat Nagar", "Karol Bagh"],
    pincodeRanges: [[110001, 110097]],
  },
  {
    slug: "noida",
    name: "Noida",
    state: "Uttar Pradesh",
    image: "/images/products/tulip.png",
    areas: ["Sector 18", "Sector 62", "Sector 137", "Noida Extension", "Sector 50"],
    pincodeRanges: [[201301, 201305], [201307, 201307], [201309, 201309], [201311, 201311], [201313, 201314], [201316, 201317]],
  },
  {
    slug: "greater-noida",
    name: "Greater Noida",
    state: "Uttar Pradesh",
    image: "/images/products/lily.png",
    areas: ["Pari Chowk", "Alpha 1", "Knowledge Park", "Gaur City"],
    pincodeRanges: [[201306, 201306], [201308, 201308], [201310, 201310], [201312, 201312], [201315, 201315], [201318, 201318]],
  },
  {
    slug: "ghaziabad",
    name: "Ghaziabad",
    state: "Uttar Pradesh",
    image: "/images/products/basket.png",
    areas: ["Indirapuram", "Vaishali", "Raj Nagar", "Vasundhara", "Crossings Republik"],
    pincodeRanges: [[201001, 201017]],
  },
  {
    slug: "faridabad",
    name: "Faridabad",
    state: "Haryana",
    image: "/images/products/bouquet.png",
    areas: ["Sector 15", "NIT", "Greater Faridabad", "Ballabhgarh"],
    pincodeRanges: [[121001, 121012], [121101, 121102]],
  },
];

export function findCityByPincode(pincode: string): City | null {
  if (!/^\d{6}$/.test(pincode)) return null;

  const pin = Number(pincode);

  return (
    cities.find((city) =>
      city.pincodeRanges.some(([from, to]) => pin >= from && pin <= to)
    ) ?? null
  );
}

export function getCity(slug: string) {
  return cities.find((city) => city.slug === slug);
}

export type ShippingMethodId =
  | "standard"
  | "fixed-time"
  | "early-morning"
  | "midnight";

export interface TimeSlot {
  label: string;
  startHour: number;
  endHour: number;
}

export interface ShippingMethod {
  id: ShippingMethodId;
  name: string;
  description: string;
  charge: number;
  slots: TimeSlot[];
}

const hourSlots = (from: number, to: number, size: number): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  for (let start = from; start + size <= to; start += size) {
    slots.push({
      label: `${formatHour(start)} – ${formatHour(start + size)}`,
      startHour: start,
      endHour: start + size,
    });
  }
  return slots;
};

export function formatHour(hour: number) {
  const h = hour % 24;
  const suffix = h >= 12 ? "PM" : "AM";
  const display = h % 12 === 0 ? 12 : h % 12;
  return `${display}:00 ${suffix}`;
}

export const shippingMethods: ShippingMethod[] = [
  {
    id: "standard",
    name: "Standard Delivery",
    description: "Any time within a 4-hour window",
    charge: 49,
    slots: hourSlots(9, 21, 4),
  },
  {
    id: "fixed-time",
    name: "Fixed Time Delivery",
    description: "Pick a precise 2-hour window",
    charge: 199,
    slots: hourSlots(9, 21, 2),
  },
  {
    id: "early-morning",
    name: "Early Morning Delivery",
    description: "Start their day with a surprise",
    charge: 249,
    slots: [{ label: "7:00 AM – 9:00 AM", startHour: 7, endHour: 9 }],
  },
  {
    id: "midnight",
    name: "Midnight Delivery",
    description: "Be the first to wish them",
    charge: 299,
    slots: [{ label: "11:00 PM – 11:59 PM", startHour: 23, endHour: 24 }],
  },
];

export const FREE_STANDARD_DELIVERY_ABOVE = 999;

export function getShippingMethod(id: ShippingMethodId) {
  return shippingMethods.find((method) => method.id === id)!;
}

export function toDateKey(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function fromDateKey(key: string) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function formatDateKey(key: string) {
  return fromDateKey(key).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

const IST_OFFSET_MINUTES = 330;

/** Delhi NCR wall-clock time, regardless of the shopper's time zone. */
export function indiaNow(now = new Date()) {
  return new Date(now.getTime() + (IST_OFFSET_MINUTES + now.getTimezoneOffset()) * 60_000);
}

export function upcomingDates(days: number, instant = new Date()) {
  const now = indiaNow(instant);
  return Array.from({ length: days }, (_, i) => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    return toDateKey(date);
  });
}

/** Hours of preparation needed before a slot can start. */
export const PREP_HOURS = { default: 3, cakes: 4 };

export function availableSlots(
  method: ShippingMethod,
  dateKey: string,
  prepHours: number,
  instant = new Date()
) {
  const now = indiaNow(instant);
  const date = fromDateKey(dateKey);
  const isToday = toDateKey(now) === dateKey;
  const isTomorrow =
    toDateKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)) === dateKey;

  if (date < fromDateKey(toDateKey(now))) return [];

  if (!isToday) {
    // Early-morning slots need the order placed by 9 PM the previous day.
    if (method.id === "early-morning" && isTomorrow && now.getHours() >= 21) {
      return [];
    }
    return method.slots;
  }

  if (method.id === "early-morning") return [];

  const earliest = now.getHours() + now.getMinutes() / 60 + prepHours;

  if (method.id === "midnight") {
    return now.getHours() < 21 ? method.slots : [];
  }

  return method.slots.filter((slot) => slot.startHour >= earliest);
}

export function earliestDeliveryLabel(
  sameDay: boolean,
  prepHours: number,
  now = new Date()
) {
  if (sameDay) {
    const today = upcomingDates(1, now)[0];
    const hasSlot = shippingMethods.some(
      (method) =>
        method.id !== "midnight" &&
        availableSlots(method, today, prepHours, now).length > 0
    );
    if (hasSlot) return "Today";
  }
  return "Tomorrow";
}
