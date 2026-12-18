import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-6xl font-bold text-pink-600">404</p>
      <h1 className="mt-4 text-2xl font-bold">This page has wilted</h1>
      <p className="mt-2 text-gray-500">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/" className="mt-6 inline-block rounded-lg bg-pink-600 px-6 py-3 font-semibold text-white">Back to Home</Link>
    </div>
  );
}
