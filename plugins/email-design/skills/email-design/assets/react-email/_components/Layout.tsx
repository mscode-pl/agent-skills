import { Body, Column, Container, Head, Html, Img, Link, Preview, Row, Section, Text } from "react-email";
import type { ReactNode } from "react";

import { brand, color, dark, font, frame as defaultFrame, radius, width, type Frame, type Locale } from "./theme";

const footerCopy = {
  en: {
    reason: `You are receiving this email because you have an account at ${brand.name}.`,
    help: "Help",
  },
  pl: {
    reason: `Otrzymujesz tę wiadomość, ponieważ masz konto w ${brand.name}.`,
    help: "Pomoc",
  },
};

const darkStyles = `
  @media (prefers-color-scheme: dark) {
    .ed-page { background-color: ${dark.page} !important; }
    .ed-card { background-color: ${dark.card} !important; border-color: ${dark.line} !important; }
    .ed-tile { background-color: ${dark.tile} !important; border-color: ${dark.line} !important; }
    .ed-line { border-color: ${dark.line} !important; }
    .ed-text { color: ${dark.text} !important; }
    .ed-body { color: ${dark.body} !important; }
    .ed-muted { color: ${dark.muted} !important; }
    .ed-link { color: ${dark.link} !important; }
    .ed-button { background-color: ${dark.primary} !important; color: ${dark.onPrimary} !important; }
    .ed-mark { background-color: ${dark.primary} !important; color: ${dark.onPrimary} !important; }
  }
  [data-ogsc] .ed-text { color: ${dark.text} !important; }
  [data-ogsc] .ed-body { color: ${dark.body} !important; }
  [data-ogsc] .ed-muted { color: ${dark.muted} !important; }
  [data-ogsb] .ed-card { background-color: ${dark.card} !important; }
  @media only screen and (max-width: 480px) {
    .ed-pad { padding: 24px 20px !important; }
  }
`;

export function Layout(props: {
  locale: Locale;
  subject: string;
  preview: string;
  reason?: ReactNode;
  frame?: Frame;
  children: ReactNode;
}) {
  const { locale, subject, preview, children } = props;
  const frame = props.frame ?? defaultFrame;
  const t = footerCopy[locale];
  const page = frame === "letter" ? color.card : color.page;

  return (
    <Html lang={locale} dir="ltr" className="ed-page" style={{ backgroundColor: page }}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="format-detection" content="telephone=no, date=no, address=no, email=no" />
        <meta name="color-scheme" content="light dark" />
        <meta name="supported-color-schemes" content="light dark" />
        <title>{subject}</title>
        <style>{darkStyles}</style>
      </Head>
      <Preview useTitleTag={false}>{preview}</Preview>
      <Body className="ed-page" style={{ margin: 0, padding: 0, backgroundColor: page }}>
        {/* Gmail drops <body> styles, so the canvas color also lives on this full-width cell. */}
        <Section className="ed-page" style={{ backgroundColor: page, padding: "40px 12px", fontFamily: font.sans }}>
        <Container style={{ width: "100%", maxWidth: width }}>
          {frame === "band" ? <Band /> : <Header />}
          <Section
            className={frame === "letter" ? undefined : "ed-card"}
            tdClassName="ed-pad"
            style={contentStyle(frame)}
          >
            {children}
          </Section>
          <Footer reason={props.reason ?? t.reason} help={t.help} rule={frame === "letter"} />
        </Container>
        </Section>
      </Body>
    </Html>
  );
}

function contentStyle(frame: Frame) {
  if (frame === "letter") return { padding: "8px 4px 8px" };
  const base = {
    backgroundColor: color.card,
    border: `1px solid ${color.border}`,
    padding: "32px 28px",
  };
  if (frame === "band") {
    return { ...base, borderTop: "0", borderRadius: `0 0 ${radius.card}px ${radius.card}px` };
  }
  return { ...base, borderRadius: radius.card };
}

function Mark({ inverse }: { inverse?: boolean }) {
  if (brand.logoUrl) {
    return (
      <Img
        src={brand.logoUrl}
        width={String(brand.logoWidth)}
        height={String(brand.logoHeight)}
        alt={brand.name}
        style={{ display: "block", border: 0 }}
      />
    );
  }
  const markColor = inverse ? color.onPrimary : color.primary;
  const letterColor = inverse ? color.primary : color.onPrimary;
  return (
    <Row style={{ width: "auto" }} align="left">
      <Column
        data-skip-in-text
        className={inverse ? undefined : "ed-mark"}
        width="28"
        height="28"
        align="center"
        style={{
          width: 28,
          borderRadius: 7,
          backgroundColor: markColor,
          color: letterColor,
          fontSize: 15,
          lineHeight: "28px",
          fontWeight: 700,
          textAlign: "center",
        }}
      >
        {brand.name.charAt(0)}
      </Column>
      <Column style={{ paddingLeft: 10 }}>
        <Text
          className={inverse ? undefined : "ed-text"}
          style={{
            margin: 0,
            fontSize: 16,
            lineHeight: "28px",
            fontWeight: 600,
            color: inverse ? color.onPrimary : color.text,
          }}
        >
          {brand.name}
        </Text>
      </Column>
    </Row>
  );
}

function Header() {
  return (
    <Section style={{ padding: "0 4px 20px" }}>
      <Link href={brand.url} style={{ textDecoration: "none" }}>
        <Mark />
      </Link>
    </Section>
  );
}

function Band() {
  return (
    <Section
      style={{
        backgroundColor: color.primary,
        borderRadius: `${radius.card}px ${radius.card}px 0 0`,
        padding: "22px 28px",
      }}
    >
      <Link href={brand.url} style={{ textDecoration: "none" }}>
        <Mark inverse />
      </Link>
    </Section>
  );
}

function Footer({ reason, help, rule }: { reason: ReactNode; help: string; rule: boolean }) {
  const link = { color: color.muted, textDecoration: "underline" };
  const host = brand.url.replace(/^https?:\/\//, "");
  return (
    <Section
      className={rule ? "ed-line" : undefined}
      style={{ padding: "24px 4px 0", borderTop: rule ? `1px solid ${color.line}` : undefined, marginTop: rule ? 24 : 0 }}
    >
      <Text className="ed-muted" style={{ margin: 0, fontSize: 12, lineHeight: "20px", color: color.muted }}>
        <Link className="ed-muted" href={brand.url} style={link}>
          {host}
        </Link>
        {"  |  "}
        <Link className="ed-muted" href={`mailto:${brand.supportEmail}`} style={link}>
          {help}: {brand.supportEmail}
        </Link>
      </Text>
      <Text className="ed-muted" style={{ margin: "8px 0 0", fontSize: 12, lineHeight: "18px", color: color.muted }}>
        {reason}
      </Text>
    </Section>
  );
}
