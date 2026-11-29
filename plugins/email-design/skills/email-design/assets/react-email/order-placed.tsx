import { AmountTile, Button, Eyebrow, LineItems, Notice, Paragraph, Title, type LineItem } from "./_components/blocks";
import { Layout } from "./_components/Layout";
import { brand, type Frame, type Locale } from "./_components/theme";

// Amounts and dates arrive formatted for the locale. The template never formats them.
export type OrderPlacedProps = {
  locale: Locale;
  name: string;
  number: string;
  placedAt: string;
  total: string;
  paymentMethod: string;
  delivery: string;
  items: LineItem[];
  subtotal: string;
  shipping: string;
  url: string;
  frame?: Frame;
};

const copy = {
  en: {
    subject: (number: string) => `Order ${number} is confirmed`,
    preview: (count: number, total: string, delivery: string) =>
      `${count} ${count === 1 ? "item" : "items"}, ${total}, ${delivery}.`,
    eyebrow: "Order",
    title: "Thank you, your order is confirmed",
    body: (name: string) => `${name}, we have your payment and are packing your order now. We will email you the tracking link once it ships.`,
    paid: "Paid",
    paidPill: "Paid",
    facts: { number: "Order", date: "Placed", payment: "Payment", delivery: "Delivery" },
    subtotal: "Subtotal",
    shipping: "Shipping",
    total: "Total",
    cta: "View order",
    noticeTitle: "Something wrong with the order?",
    notice: `Reply to this email or write to ${brand.supportEmail}. Quote the order number.`,
  },
  pl: {
    subject: (number: string) => `Zamówienie ${number} przyjęte`,
    preview: (count: number, total: string, delivery: string) =>
      `Produkty: ${count}, razem ${total}, dostawa: ${delivery}.`,
    eyebrow: "Zamówienie",
    title: "Dziękujemy, zamówienie przyjęte",
    body: (name: string) => `${name}, płatność dotarła, a zamówienie już kompletujemy. Gdy paczka wyjdzie, wyślemy link do śledzenia.`,
    paid: "Zapłacono",
    paidPill: "Opłacone",
    facts: { number: "Zamówienie", date: "Data", payment: "Płatność", delivery: "Dostawa" },
    subtotal: "Produkty",
    shipping: "Dostawa",
    total: "Razem",
    cta: "Zobacz zamówienie",
    noticeTitle: "Coś się nie zgadza?",
    notice: `Odpowiedz na tę wiadomość albo napisz na ${brand.supportEmail}. Podaj numer zamówienia.`,
  },
};

export const subject = (p: OrderPlacedProps) => copy[p.locale].subject(p.number);

export default function OrderPlaced(p: OrderPlacedProps) {
  const t = copy[p.locale];
  return (
    <Layout
      locale={p.locale}
      subject={t.subject(p.number)}
      preview={t.preview(p.items.length, p.total, p.delivery)}
      frame={p.frame}
    >
      <Eyebrow>{t.eyebrow}</Eyebrow>
      <Title>{t.title}</Title>
      <Paragraph>{t.body(p.name)}</Paragraph>
      <AmountTile
        label={t.paid}
        amount={p.total}
        pill={{ tone: "ok", label: t.paidPill }}
        facts={[
          { label: t.facts.number, value: p.number, mono: true },
          { label: t.facts.date, value: p.placedAt },
          { label: t.facts.payment, value: p.paymentMethod },
          { label: t.facts.delivery, value: p.delivery },
        ]}
      />
      <LineItems
        items={p.items}
        totals={[
          { label: t.subtotal, value: p.subtotal },
          { label: t.shipping, value: p.shipping },
          { label: t.total, value: p.total },
        ]}
      />
      <Button href={p.url}>{t.cta}</Button>
      <Notice title={t.noticeTitle}>{t.notice}</Notice>
    </Layout>
  );
}

OrderPlaced.PreviewProps = {
  locale: "pl",
  name: "Anna",
  number: "LM-10482",
  placedAt: "29 listopada 2026",
  total: "189,00 zł",
  paymentMethod: "BLIK",
  delivery: "Paczkomat, wtorek",
  items: [
    { name: "Kubek ceramiczny, grafit", meta: "Ilość: 2", price: "98,00 zł" },
    { name: "Notes w kropki A5", meta: "Ilość: 1", price: "76,00 zł" },
  ],
  subtotal: "174,00 zł",
  shipping: "15,00 zł",
  url: "https://lumen.example/orders/LM-10482",
} satisfies OrderPlacedProps;
