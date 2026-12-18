import Breadcrumbs from "@/components/shop/Breadcrumbs";

export default function ContentPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Breadcrumbs items={[{ label: title }]} />
      <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold sm:text-4xl">{title}</h1>
      <div className="mt-6 space-y-4 leading-7 text-gray-600 [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-gray-900 [&_li]:ml-5 [&_li]:list-disc">
        {children}
      </div>
    </div>
  );
}
