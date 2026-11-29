import { Button as EmailButton, Column, Heading, Link, Row, Section, Text } from "react-email";
import type { CSSProperties, ReactNode } from "react";

import { color, font, radius, toneColor, type Tone } from "./theme";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <Text
      className="ed-muted"
      style={{
        margin: "0 0 8px",
        fontSize: 12,
        lineHeight: "16px",
        fontWeight: 600,
        letterSpacing: "1px",
        textTransform: "uppercase",
        color: color.muted,
      }}
    >
      {children}
    </Text>
  );
}

export function Title({ children }: { children: ReactNode }) {
  return (
    <Heading
      as="h1"
      className="ed-text"
      style={{
        margin: "0 0 12px",
        fontSize: 24,
        lineHeight: "30px",
        fontWeight: 600,
        color: color.text,
      }}
    >
      {children}
    </Heading>
  );
}

export function Paragraph({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <Text
      className="ed-body"
      style={{ margin: "0 0 16px", fontSize: 15, lineHeight: "24px", color: color.body, ...style }}
    >
      {children}
    </Text>
  );
}

export function Strong({ children }: { children: ReactNode }) {
  return (
    <span className="ed-text" style={{ color: color.text, fontWeight: 600 }}>
      {children}
    </span>
  );
}

export function Button({ href, children, note }: { href: string; children: ReactNode; note?: ReactNode }) {
  return (
    <Section style={{ padding: "8px 0 16px" }}>
      <EmailButton
        className="ed-button"
        href={href}
        style={{
          backgroundColor: color.primary,
          borderRadius: radius.button,
          color: color.onPrimary,
          fontSize: 15,
          lineHeight: "20px",
          fontWeight: 600,
          textDecoration: "none",
          padding: "12px 24px",
        }}
      >
        {children}
      </EmailButton>
      {note ? (
        <Text className="ed-muted" style={{ margin: "12px 0 0", fontSize: 13, lineHeight: "20px", color: color.muted }}>
          {note}
        </Text>
      ) : null}
    </Section>
  );
}

export function Fallback({ href, label }: { href: string; label: string }) {
  return (
    <Section className="ed-line" style={{ borderTop: `1px solid ${color.line}`, padding: "16px 0 0", marginTop: 8 }}>
      <Text className="ed-muted" style={{ margin: 0, fontSize: 12, lineHeight: "20px", color: color.muted }}>
        {label}
        <br />
        <Link className="ed-link" href={href} style={{ color: color.link, wordBreak: "break-all" }}>
          {href}
        </Link>
      </Text>
    </Section>
  );
}

export function Tile({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <Section
      className="ed-tile"
      style={{
        margin: "8px 0 20px",
        backgroundColor: color.tile,
        border: `1px solid ${color.line}`,
        borderRadius: radius.tile,
        ...style,
      }}
    >
      {children}
    </Section>
  );
}

export type Fact = { label: string; value: ReactNode; mono?: boolean };

export function FactRows({ rows, ruleFirst }: { rows: Fact[]; ruleFirst?: boolean }) {
  return (
    <>
      {rows.map((row, i) => {
        const rule = i > 0 || ruleFirst ? `1px solid ${color.line}` : undefined;
        return (
          <Row key={row.label}>
            <Column className="ed-line" style={{ padding: "11px 16px", borderTop: rule, verticalAlign: "top" }}>
              <Text className="ed-muted" style={{ margin: 0, fontSize: 13, lineHeight: "20px", color: color.muted }}>
                {row.label}
              </Text>
            </Column>
            <Column
              className="ed-line"
              align="right"
              style={{ padding: "11px 16px", borderTop: rule, verticalAlign: "top" }}
            >
              <Text
                className="ed-text"
                style={{
                  margin: 0,
                  fontSize: row.mono ? 13 : 14,
                  lineHeight: "20px",
                  color: color.text,
                  fontFamily: row.mono ? font.mono : font.sans,
                  textAlign: "right",
                }}
              >
                {row.value}
              </Text>
            </Column>
          </Row>
        );
      })}
    </>
  );
}

export function Facts({ rows }: { rows: Fact[] }) {
  return (
    <Tile>
      <FactRows rows={rows} />
    </Tile>
  );
}

export function Pill({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span
      className="ed-line ed-body"
      style={{
        display: "inline-block",
        padding: "3px 10px",
        border: `1px solid ${color.line}`,
        borderRadius: 999,
        fontSize: 12,
        lineHeight: "16px",
        color: color.body,
        whiteSpace: "nowrap",
      }}
    >
      <span style={{ color: toneColor[tone] }}>&#9679;</span>&nbsp;{children}
    </span>
  );
}

export function AmountTile({
  label,
  amount,
  pill,
  facts,
}: {
  label: string;
  amount: string;
  pill?: { tone: Tone; label: string };
  facts: Fact[];
}) {
  return (
    <Tile>
      <Row>
        <Column style={{ padding: "16px 16px 14px", verticalAlign: "top" }}>
          <Eyebrow>{label}</Eyebrow>
          <Text
            className="ed-text"
            style={{
              margin: 0,
              fontSize: 30,
              lineHeight: "36px",
              fontWeight: 600,
              color: color.text,
              whiteSpace: "nowrap",
            }}
          >
            {amount}
          </Text>
        </Column>
        {pill ? (
          <Column align="right" style={{ padding: "16px 16px 14px", verticalAlign: "top" }}>
            <Pill tone={pill.tone}>{pill.label}</Pill>
          </Column>
        ) : null}
      </Row>
      <FactRows rows={facts} ruleFirst />
    </Tile>
  );
}

export type LineItem = { name: string; meta?: string; price: string };

export function LineItems({ items, totals }: { items: LineItem[]; totals: Fact[] }) {
  return (
    <Section style={{ margin: "0 0 20px" }}>
      {items.map((item) => (
        <Row key={item.name}>
          <Column className="ed-line" style={{ padding: "12px 0", borderBottom: `1px solid ${color.line}`, verticalAlign: "top" }}>
            <Text className="ed-text" style={{ margin: 0, fontSize: 14, lineHeight: "20px", color: color.text }}>
              {item.name}
            </Text>
            {item.meta ? (
              <Text className="ed-muted" style={{ margin: 0, fontSize: 13, lineHeight: "20px", color: color.muted }}>
                {item.meta}
              </Text>
            ) : null}
          </Column>
          <Column
            className="ed-line"
            align="right"
            style={{ padding: "12px 0 12px 16px", borderBottom: `1px solid ${color.line}`, verticalAlign: "top" }}
          >
            <Text className="ed-text" style={{ margin: 0, fontSize: 14, lineHeight: "20px", color: color.text, whiteSpace: "nowrap" }}>
              {item.price}
            </Text>
          </Column>
        </Row>
      ))}
      {totals.map((total, i) => {
        const last = i === totals.length - 1;
        const tone = last ? color.text : color.muted;
        return (
          <Row key={total.label}>
            <Column style={{ padding: "12px 0 0" }}>
              <Text
                className={last ? "ed-text" : "ed-muted"}
                style={{ margin: 0, fontSize: last ? 15 : 13, lineHeight: "20px", fontWeight: last ? 600 : 400, color: tone }}
              >
                {total.label}
              </Text>
            </Column>
            <Column align="right" style={{ padding: "12px 0 0" }}>
              <Text
                className={last ? "ed-text" : "ed-muted"}
                style={{ margin: 0, fontSize: last ? 15 : 13, lineHeight: "20px", fontWeight: last ? 600 : 400, color: tone, whiteSpace: "nowrap" }}
              >
                {total.value}
              </Text>
            </Column>
          </Row>
        );
      })}
    </Section>
  );
}

export function Notice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Section
      className="ed-line"
      style={{ margin: "8px 0 0", padding: "14px 16px", border: `1px solid ${color.line}`, borderRadius: radius.tile }}
    >
      <Text className="ed-text" style={{ margin: 0, fontSize: 13, lineHeight: "20px", fontWeight: 600, color: color.text }}>
        {title}
      </Text>
      <Text className="ed-muted" style={{ margin: "2px 0 0", fontSize: 13, lineHeight: "20px", color: color.muted }}>
        {children}
      </Text>
    </Section>
  );
}

export function Code({ value }: { value: string }) {
  return (
    <Tile style={{ padding: "18px 16px" }}>
      <Text
        className="ed-text"
        style={{
          margin: 0,
          fontFamily: font.mono,
          fontSize: 30,
          lineHeight: "40px",
          letterSpacing: "6px",
          fontWeight: 600,
          textAlign: "center",
          color: color.text,
        }}
      >
        {value}
      </Text>
    </Tile>
  );
}

function initials(name: string) {
  const letters = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
  return letters || "?";
}

export function Message({ author, meta, lines }: { author: string; meta: string; lines: string[] }) {
  return (
    <Tile>
      <Row>
        <Column style={{ width: 52, padding: "14px 0 0 16px", verticalAlign: "top" }}>
          <Row style={{ width: 36 }} align="left">
            <Column
              data-skip-in-text
              className="ed-mark"
              align="center"
              width="36"
              height="36"
              style={{
                width: 36,
                borderRadius: 18,
                backgroundColor: color.primary,
                color: color.onPrimary,
                fontSize: 13,
                lineHeight: "36px",
                fontWeight: 600,
                textAlign: "center",
              }}
            >
              {initials(author)}
            </Column>
          </Row>
        </Column>
        <Column style={{ padding: "14px 16px 0 0", verticalAlign: "top" }}>
          <Text className="ed-text" style={{ margin: 0, fontSize: 14, lineHeight: "20px", fontWeight: 600, color: color.text }}>
            {author}
          </Text>
          <Text className="ed-muted" style={{ margin: 0, fontSize: 12, lineHeight: "18px", color: color.muted }}>
            {meta}
          </Text>
        </Column>
      </Row>
      <Text className="ed-body" style={{ margin: 0, padding: "12px 16px 16px", fontSize: 14, lineHeight: "22px", color: color.body }}>
        {lines.map((line, i) => (
          <span key={i}>
            {i > 0 ? <br /> : null}
            {line}
          </span>
        ))}
      </Text>
    </Tile>
  );
}

export type Step = { title: string; text: string };

export function Steps({ steps }: { steps: Step[] }) {
  return (
    <Tile style={{ padding: "6px 0" }}>
      {steps.map((step, i) => (
        <Row key={step.title}>
          <Column style={{ width: 44, padding: "10px 0 10px 16px", verticalAlign: "top" }}>
            <Row style={{ width: 24 }} align="left">
              <Column
                className="ed-line ed-muted"
                align="center"
                width="24"
                height="24"
                style={{
                  width: 22,
                  border: `1px solid ${color.border}`,
                  borderRadius: 12,
                  color: color.muted,
                  fontFamily: font.mono,
                  fontSize: 11,
                  lineHeight: "22px",
                  textAlign: "center",
                }}
              >
                {i + 1}
              </Column>
            </Row>
          </Column>
          <Column style={{ padding: "10px 16px 10px 0", verticalAlign: "top" }}>
            <Text className="ed-text" style={{ margin: 0, fontSize: 14, lineHeight: "22px", fontWeight: 600, color: color.text }}>
              {step.title}
            </Text>
            <Text className="ed-muted" style={{ margin: 0, fontSize: 13, lineHeight: "20px", color: color.muted }}>
              {step.text}
            </Text>
          </Column>
        </Row>
      ))}
    </Tile>
  );
}

export type Item = { title: string; href: string; meta: string; summary?: string };

export function Items({ items }: { items: Item[] }) {
  return (
    <Section style={{ margin: "0 0 20px" }}>
      {items.map((item, i) => (
        <Row key={item.href}>
          <Column
            className="ed-line"
            style={{ padding: "12px 0", borderTop: i > 0 ? `1px solid ${color.line}` : undefined, verticalAlign: "top" }}
          >
            <Link className="ed-text" href={item.href} style={{ color: color.text, fontSize: 14, lineHeight: "20px", fontWeight: 600, textDecoration: "none" }}>
              {item.title}
            </Link>
            <Text className="ed-muted" style={{ margin: "2px 0 0", fontSize: 12, lineHeight: "18px", color: color.muted }}>
              {item.meta}
            </Text>
            {item.summary ? (
              <Text className="ed-body" style={{ margin: "4px 0 0", fontSize: 13, lineHeight: "20px", color: color.body }}>
                {item.summary}
              </Text>
            ) : null}
          </Column>
        </Row>
      ))}
    </Section>
  );
}
