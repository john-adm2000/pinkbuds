const points = [
  { title: "Same-day delivery", text: "Order up to 3 hours before your slot" },
  { title: "Midnight delivery", text: "Surprises at the stroke of 12" },
  { title: "Fresh, hand-tied", text: "Made in our Gurugram studio daily" },
  { title: "Secure payments", text: "UPI, cards, net banking & wallets" },
];

const reviews = [
  { name: "Ritika S.", city: "Gurugram", text: "The pink roses arrived within 3 hours and looked even better than the photos. My mom loved them!" },
  { name: "Arjun M.", city: "Noida", text: "Midnight cake and flowers for my wife's birthday were bang on time. Super smooth experience." },
  { name: "Neha K.", city: "South Delhi", text: "Fresh flowers that lasted over a week. The message card was a lovely touch." },
];

export default function WhyUs() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <div className="grid grid-cols-2 gap-3 rounded-2xl bg-pink-50 p-5 sm:grid-cols-4 sm:p-8">
        {points.map((point) => (
          <div key={point.title} className="text-center">
            <p className="font-semibold text-pink-700">{point.title}</p>
            <p className="mt-1 text-xs text-gray-600 sm:text-sm">{point.text}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-12 font-[family-name:var(--font-display)] text-2xl font-bold sm:text-3xl">Happy Customers</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {reviews.map((review) => (
          <figure key={review.name} className="rounded-xl border bg-white p-5">
            <p className="text-amber-500">★★★★★</p>
            <blockquote className="mt-2 text-sm leading-6 text-gray-600">&ldquo;{review.text}&rdquo;</blockquote>
            <figcaption className="mt-3 text-sm font-semibold">{review.name} <span className="font-normal text-gray-400">· {review.city}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
