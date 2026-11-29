import { Link } from "react-email";

import { Button, Eyebrow, Facts, Items, Paragraph, Title, type Item } from "./_components/blocks";
import { Layout } from "./_components/Layout";
import { color, type Frame, type Locale } from "./_components/theme";

// Counts and dates arrive formatted, plural forms included ("18 zadań", "3 tasks").
export type WeeklyDigestProps = {
  locale: Locale;
  workspace: string;
  period: string;
  done: string;
  comments: string;
  overdue: string;
  items: Item[];
  url: string;
  settingsUrl: string;
  frame?: Frame;
};

const copy = {
  en: {
    subject: (workspace: string, period: string) => `${workspace}: your week, ${period}`,
    preview: (done: string, overdue: string) => `${done} done, ${overdue} overdue. The changes worth a look are inside.`,
    eyebrow: "Weekly summary",
    title: (workspace: string) => `Your week in ${workspace}`,
    body: (period: string) => `What changed between ${period}.`,
    facts: { done: "Done", comments: "Comments", overdue: "Overdue" },
    cta: "Open activity",
    reason: (settingsUrl: string) => (
      <>
        You get this summary every Monday because it is on for your account.{" "}
        <Link className="ed-muted" href={settingsUrl} style={{ color: color.muted, textDecoration: "underline" }}>
          Turn it off
        </Link>
        .
      </>
    ),
  },
  pl: {
    subject: (workspace: string, period: string) => `${workspace}: podsumowanie tygodnia, ${period}`,
    preview: (done: string, overdue: string) => `Zrobione: ${done}, po terminie: ${overdue}. W środku zmiany, które warto przejrzeć.`,
    eyebrow: "Podsumowanie tygodnia",
    title: (workspace: string) => `Tydzień w ${workspace}`,
    body: (period: string) => `Co się zmieniło w dniach ${period}.`,
    facts: { done: "Zrobione", comments: "Komentarze", overdue: "Po terminie" },
    cta: "Zobacz aktywność",
    reason: (settingsUrl: string) => (
      <>
        Dostajesz to podsumowanie w każdy poniedziałek, bo jest włączone na Twoim koncie.{" "}
        <Link className="ed-muted" href={settingsUrl} style={{ color: color.muted, textDecoration: "underline" }}>
          Wyłącz je
        </Link>
        .
      </>
    ),
  },
};

export const subject = (p: WeeklyDigestProps) => copy[p.locale].subject(p.workspace, p.period);

export default function WeeklyDigest(p: WeeklyDigestProps) {
  const t = copy[p.locale];
  return (
    <Layout
      locale={p.locale}
      subject={t.subject(p.workspace, p.period)}
      preview={t.preview(p.done, p.overdue)}
      reason={t.reason(p.settingsUrl)}
      frame={p.frame}
    >
      <Eyebrow>{t.eyebrow}</Eyebrow>
      <Title>{t.title(p.workspace)}</Title>
      <Paragraph>{t.body(p.period)}</Paragraph>
      <Facts
        rows={[
          { label: t.facts.done, value: p.done },
          { label: t.facts.comments, value: p.comments },
          { label: t.facts.overdue, value: p.overdue },
        ]}
      />
      <Items items={p.items} />
      <Button href={p.url}>{t.cta}</Button>
    </Layout>
  );
}

WeeklyDigest.PreviewProps = {
  locale: "pl",
  workspace: "Studio Nowak",
  period: "23–29 listopada",
  done: "18 zadań",
  comments: "42",
  overdue: "3 zadania",
  items: [
    {
      title: "Nowa strona produktu: wersja mobilna",
      href: "https://lumen.example/w/studio-nowak/t/128",
      meta: "Marta Kowalczyk, przeniesione do testów",
      summary: "Gotowe do sprawdzenia na telefonach, zrzuty w komentarzu.",
    },
    {
      title: "Migracja płatności do BLIK",
      href: "https://lumen.example/w/studio-nowak/t/131",
      meta: "Paweł Zieliński, termin minął w piątek",
    },
    {
      title: "Teksty do newslettera grudniowego",
      href: "https://lumen.example/w/studio-nowak/t/140",
      meta: "Anna Nowak, 6 nowych komentarzy",
    },
  ],
  url: "https://lumen.example/w/studio-nowak/activity",
  settingsUrl: "https://lumen.example/settings/notifications",
} satisfies WeeklyDigestProps;
