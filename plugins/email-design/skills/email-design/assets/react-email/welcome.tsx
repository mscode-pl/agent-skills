import { Button, Eyebrow, Paragraph, Steps, Title } from "./_components/blocks";
import { Layout } from "./_components/Layout";
import { brand, type Frame, type Locale } from "./_components/theme";

export type WelcomeProps = {
  locale: Locale;
  workspace: string;
  url: string;
  frame?: Frame;
};

const copy = {
  en: {
    subject: (workspace: string) => `${workspace} is ready on ${brand.name}`,
    preview: "Three steps to your first shared project, about five minutes in total.",
    eyebrow: "Welcome",
    title: (workspace: string) => `${workspace} is ready`,
    body: "Here is what to do first. Each step takes a minute or two.",
    steps: [
      { title: "Invite your team", text: "Add people by email. They join with the role you pick." },
      { title: "Create a project", text: "Start empty or import tasks from a CSV file." },
      { title: "Connect your calendar", text: "Deadlines show up next to your meetings." },
    ],
    cta: "Open workspace",
    help: `Questions? Reply to this email and a person from the ${brand.name} team answers, usually within a day.`,
  },
  pl: {
    subject: (workspace: string) => `${workspace} czeka w ${brand.name}`,
    preview: "Trzy kroki do pierwszego wspólnego projektu, razem około pięciu minut.",
    eyebrow: "Witaj",
    title: (workspace: string) => `Przestrzeń ${workspace} jest gotowa`,
    body: "Od tego warto zacząć. Każdy krok zajmuje minutę lub dwie.",
    steps: [
      { title: "Zaproś zespół", text: "Dodaj osoby po adresie e-mail. Dołączą z wybraną przez Ciebie rolą." },
      { title: "Utwórz projekt", text: "Zacznij od zera albo zaimportuj zadania z pliku CSV." },
      { title: "Połącz kalendarz", text: "Terminy pojawią się obok spotkań." },
    ],
    cta: "Otwórz przestrzeń",
    help: `Masz pytania? Odpowiedz na tę wiadomość, a ktoś z zespołu ${brand.name} odpisze, zwykle w ciągu doby.`,
  },
};

export const subject = (p: WelcomeProps) => copy[p.locale].subject(p.workspace);

export default function Welcome(p: WelcomeProps) {
  const t = copy[p.locale];
  return (
    <Layout locale={p.locale} subject={t.subject(p.workspace)} preview={t.preview} frame={p.frame}>
      <Eyebrow>{t.eyebrow}</Eyebrow>
      <Title>{t.title(p.workspace)}</Title>
      <Paragraph>{t.body}</Paragraph>
      <Steps steps={t.steps} />
      <Button href={p.url}>{t.cta}</Button>
      <Paragraph style={{ fontSize: 13, lineHeight: "20px", margin: 0 }}>{t.help}</Paragraph>
    </Layout>
  );
}

Welcome.PreviewProps = {
  locale: "pl",
  workspace: "Studio Nowak",
  url: "https://lumen.example/w/studio-nowak",
} satisfies WelcomeProps;
