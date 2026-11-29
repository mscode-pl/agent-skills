import { Eyebrow, Fallback, Button, Notice, Paragraph, Strong, Title } from "./_components/blocks";
import { Layout } from "./_components/Layout";
import { brand, type Frame, type Locale } from "./_components/theme";

export type VerifyEmailProps = {
  locale: Locale;
  email: string;
  url: string;
  expiresIn: string;
  frame?: Frame;
};

const copy = {
  en: {
    subject: `Confirm your email address for ${brand.name}`,
    preview: (email: string) => `One click to confirm ${email} and finish setting up your account.`,
    eyebrow: "Account",
    title: "Confirm your email",
    body: (email: string) => (
      <>
        Confirm that <Strong>{email}</Strong> is your address, so we can send you receipts and security alerts.
      </>
    ),
    cta: "Confirm email",
    note: (expiresIn: string) => `The link expires in ${expiresIn}.`,
    fallback: "Button not working? Paste this link into your browser:",
    noticeTitle: "Did not sign up?",
    notice: "Ignore this email. Nothing is created until the address is confirmed.",
  },
  pl: {
    subject: `Potwierdź adres e-mail w ${brand.name}`,
    preview: (email: string) => `Jedno kliknięcie, aby potwierdzić ${email} i dokończyć zakładanie konta.`,
    eyebrow: "Konto",
    title: "Potwierdź adres e-mail",
    body: (email: string) => (
      <>
        Potwierdź, że <Strong>{email}</Strong> to Twój adres. Wyślemy na niego potwierdzenia płatności i alerty bezpieczeństwa.
      </>
    ),
    cta: "Potwierdź adres",
    note: (expiresIn: string) => `Link wygasa za ${expiresIn}.`,
    fallback: "Przycisk nie działa? Wklej ten link do przeglądarki:",
    noticeTitle: "To nie Ty?",
    notice: "Zignoruj tę wiadomość. Konto nie powstanie bez potwierdzenia adresu.",
  },
};

export const subject = (p: VerifyEmailProps) => copy[p.locale].subject;

export default function VerifyEmail(p: VerifyEmailProps) {
  const t = copy[p.locale];
  return (
    <Layout locale={p.locale} subject={t.subject} preview={t.preview(p.email)} frame={p.frame}>
      <Eyebrow>{t.eyebrow}</Eyebrow>
      <Title>{t.title}</Title>
      <Paragraph>{t.body(p.email)}</Paragraph>
      <Button href={p.url} note={t.note(p.expiresIn)}>
        {t.cta}
      </Button>
      <Fallback href={p.url} label={t.fallback} />
      <Notice title={t.noticeTitle}>{t.notice}</Notice>
    </Layout>
  );
}

VerifyEmail.PreviewProps = {
  locale: "en",
  email: "anna.nowak@example.com",
  url: "https://lumen.example/verify?token=7f3c9a",
  expiresIn: "24 hours",
} satisfies VerifyEmailProps;
