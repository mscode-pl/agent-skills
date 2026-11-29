import { Code, Eyebrow, Notice, Paragraph, Strong, Title } from "./_components/blocks";
import { Layout } from "./_components/Layout";
import { brand, type Frame, type Locale } from "./_components/theme";

export type SignInCodeProps = {
  locale: Locale;
  code: string;
  expiresIn: string;
  device: string;
  frame?: Frame;
};

const copy = {
  en: {
    subject: `Your ${brand.name} sign-in code`,
    preview: (device: string) => `Requested from ${device}. The code works once.`,
    eyebrow: "Security",
    title: "Your sign-in code",
    body: (device: string) => (
      <>
        Enter this code to sign in on <Strong>{device}</Strong>.
      </>
    ),
    expiry: (expiresIn: string) => `It expires in ${expiresIn} and works only once.`,
    noticeTitle: "Not you?",
    notice: "Someone may know your email address. Do not share the code, and change your password if this keeps happening.",
  },
  pl: {
    subject: `Kod logowania do ${brand.name}`,
    preview: (device: string) => `Prośba z urządzenia ${device}. Kod działa jeden raz.`,
    eyebrow: "Bezpieczeństwo",
    title: "Twój kod logowania",
    body: (device: string) => (
      <>
        Wpisz ten kod, aby zalogować się na urządzeniu <Strong>{device}</Strong>.
      </>
    ),
    expiry: (expiresIn: string) => `Wygasa za ${expiresIn} i działa tylko raz.`,
    noticeTitle: "To nie Ty?",
    notice: "Ktoś może znać Twój adres e-mail. Nie przekazuj nikomu kodu, a jeśli sytuacja się powtarza, zmień hasło.",
  },
};

export const subject = (p: SignInCodeProps) => copy[p.locale].subject;

export default function SignInCode(p: SignInCodeProps) {
  const t = copy[p.locale];
  return (
    <Layout locale={p.locale} subject={t.subject} preview={t.preview(p.device)} frame={p.frame}>
      <Eyebrow>{t.eyebrow}</Eyebrow>
      <Title>{t.title}</Title>
      <Paragraph>{t.body(p.device)}</Paragraph>
      <Code value={p.code} />
      <Paragraph>{t.expiry(p.expiresIn)}</Paragraph>
      <Notice title={t.noticeTitle}>{t.notice}</Notice>
    </Layout>
  );
}

SignInCode.PreviewProps = {
  locale: "pl",
  code: "482 913",
  expiresIn: "10 minut",
  device: "Chrome, Windows",
} satisfies SignInCodeProps;
