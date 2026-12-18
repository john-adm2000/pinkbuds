import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ContentPage from "@/components/layout/ContentPage";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

const policies: Record<string, { title: string; body: string[] }> = {
  delivery: {
    title: "Delivery Policy",
    body: [
      "We deliver only within Delhi NCR (Delhi, Gurugram, Noida, Greater Noida, Ghaziabad and Faridabad).",
      "Orders are delivered within the slot selected at checkout. Delivery charges depend on the slot type and are shown before you pay.",
      "If the recipient is unavailable, we will call them and the sender. We may leave the gift with a neighbour or security desk with consent, or reattempt delivery once.",
      "Flowers are seasonal; we may substitute blooms of equal or higher value while keeping the look of the arrangement.",
    ],
  },
  refund: {
    title: "Refund & Cancellation Policy",
    body: [
      "Orders can be cancelled for a full refund up to 24 hours before the delivery slot.",
      "Cancellations within 24 hours are not possible because flowers and cakes are prepared in advance.",
      "If an item arrives damaged or is significantly different from what you ordered, share a photo within 12 hours of delivery and we'll replace it or refund you.",
      "Refunds are returned to the original payment method within 5–7 working days.",
    ],
  },
  terms: {
    title: "Terms & Conditions",
    body: [
      `These terms apply to all purchases made on ${site.domain}.`,
      "Product images are for reference. Actual arrangements may vary slightly based on seasonal availability.",
      "Prices are in Indian Rupees and include all taxes.",
      "We reserve the right to refuse or cancel orders outside our delivery area or where payment fails.",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    body: [
      "We collect only the details needed to process and deliver your order: names, phone numbers, email and delivery address.",
      "We share recipient details only with our delivery team and never sell your data.",
      "Payments are processed securely by our payment partner; we do not store card details.",
      `For any privacy request, email ${site.email}.`,
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(policies).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const policy = policies[(await params).slug];
  return policy ? { title: policy.title } : {};
}

export default async function PolicyPage({ params }: Props) {
  const policy = policies[(await params).slug];

  if (!policy) notFound();

  return (
    <ContentPage title={policy.title}>
      {policy.body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </ContentPage>
  );
}
