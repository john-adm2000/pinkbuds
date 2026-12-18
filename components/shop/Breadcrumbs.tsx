import Link from "next/link";

export default function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
      <Link href="/" className="hover:text-pink-600">Home</Link>
      {items.map((item) => (
        <span key={item.label}>
          <span className="mx-2">›</span>
          {item.href ? (
            <Link href={item.href} className="hover:text-pink-600">{item.label}</Link>
          ) : (
            <span className="text-gray-800">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
