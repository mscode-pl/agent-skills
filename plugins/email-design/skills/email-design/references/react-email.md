# React Email

Current releases ship one package, `react-email`, that exports the components (`Html`, `Body`, `Container`, `Section`, `Row`, `Column`, `Text`, `Heading`, `Button`, `Link`, `Img`, `Hr`, `Preview`, `Font`, `Tailwind`), `render` and the `email` CLI. Older projects import from `@react-email/components` and `@react-email/render`. Keep whatever the project uses unless the user asks to upgrade, and check the installed version before you copy an API from the docs.

## Structure

```
emails/                       or the folder the project already uses
  _components/
    theme.ts                  tokens from tokens.md, literal values only
    Layout.tsx                the frame: Html, Head, Preview, Body, header, footer
    blocks.tsx                Eyebrow, Title, Paragraph, Button, Fallback, Facts, Pill, Notice
    render.ts                 HTML, plain text and the Outlook head markup
  order-placed.tsx            one file per template
```

The preview server and `email export` scan subfolders too and skip only folders whose names start with `_`, and the `static` folder. Keep shared code in `_components/` with named exports. A working version of this structure is in [../assets/react-email/](../assets/react-email/).

## A template

```tsx
import { Layout } from "./_components/Layout";
import { Button, Fallback, Paragraph, Title } from "./_components/blocks";

export type VerifyEmailProps = { locale: "pl" | "en"; email: string; url: string };

const copy = {
  en: {
    subject: "Confirm your email address",
    preview: (email: string) => `One click to confirm ${email}.`,
    heading: "Confirm your email",
    cta: "Confirm email",
  },
  pl: {
    subject: "Potwierdź adres e-mail",
    preview: (email: string) => `Jedno kliknięcie, aby potwierdzić ${email}.`,
    heading: "Potwierdź adres e-mail",
    cta: "Potwierdź adres",
  },
};

export const subject = (p: VerifyEmailProps) => copy[p.locale].subject;

export default function VerifyEmail(p: VerifyEmailProps) {
  const t = copy[p.locale];
  return (
    <Layout locale={p.locale} preview={t.preview(p.email)}>
      <Title>{t.heading}</Title>
      <Paragraph>...</Paragraph>
      <Button href={p.url}>{t.cta}</Button>
      <Fallback href={p.url} />
    </Layout>
  );
}

VerifyEmail.PreviewProps = {
  locale: "en",
  email: "anna@example.com",
  url: "https://example.com/verify?token=abc",
} satisfies VerifyEmailProps;
```

- Default export is the component, `PreviewProps` feeds the preview server, `subject` keeps the subject next to the copy.
- Props are already formatted strings (dates, amounts). The template does not format.

## Styling

Two options. Pick what the project already does.

- **Inline style objects with the theme** (recommended for design systems): `style={{ color: color.text, fontSize: 15, lineHeight: "24px" }}`. Numbers become `px`. Fully predictable output.
- **Tailwind** through the `Tailwind` component. Tailwind's default spacing and font sizes are in `rem`, which email clients do not handle well: pass `config={{ presets: [pixelBasedPreset] }}` (exported by `react-email`) so utilities come out in `px`. Classes that need `<style>` (hover, responsive, dark) only work in clients that keep the style block.

## Component defaults to override

- `Container` sets `max-width: 37.5em` by default. Set it in px: `style={{ maxWidth: 600 }}`. Its padding goes to the inner cell, which is what Outlook needs.
- `Text` adds `margin: 16px 0` unless you set the margins. Set `margin` explicitly in your Paragraph and Heading blocks.
- `Button` converts its `padding` into an Outlook-safe version. Give it padding in px in `style`, not in `em`.
- `Img` needs `width` and `height` props and an absolute `src`.
- `Row` and `Column` render tables. Use them for side-by-side content instead of `<div>` with flex.

## Head extras

Who writes which part of the head:

- React Email's `Head` already writes the `Content-Type` meta and `x-apple-disable-message-reformatting`. Do not add them again.
- The Layout adds `viewport`, `format-detection`, `color-scheme`, `<title>` and the dark mode styles from [rendering.md](rendering.md) and [dark-mode.md](dark-mode.md), once.
- `renderEmail()` in `_components/render.ts` adds the VML namespaces and the Outlook DPI fix after rendering.
- The MSO `font-family` rule is needed only when the stack starts with a web font, see [rendering.md](rendering.md).

- `Preview` writes its text into a `<title>` by default. Pass `useTitleTag={false}` and put `<title>{subject}</title>` in `Head`, so the title is the subject.
- JSX cannot output HTML comments, so MSO conditionals (the Outlook DPI fix) cannot be written in `Head`. Add them after rendering, as `_components/render.ts` in the starter does with a string replace on `</head>`.
- `Body` copies its `backgroundColor` to an inner cell but puts `className` only on `<body>`, so dark mode cannot recolor that cell. Gmail also drops `<body>` styles. Put the canvas color and the dark mode class on a full-width `Section` inside `Body`.

## Render, preview, lint

```bash
npx email dev --dir emails                                       # preview server
npx tsx emails/_components/export.tsx emails .email-lint-out     # HTML and text, rendered with PreviewProps
npx -y @mscode-pl/email-lint .email-lint-out --format json
```

`email export` renders every template with no props, so templates that read a prop (`p.locale`) crash, and it skips `renderEmail()`, so the Outlook head markup is missing from what you lint. The starter's `_components/export.tsx` renders each template with its `PreviewProps` through `renderEmail()` instead. Without the starter, write the same small script.

If pnpm reports ignored build scripts for `esbuild` (used by the preview server and `tsx`), approve it with `pnpm approve-builds`.

In code:

```ts
import { render } from "react-email";

const html = await render(<VerifyEmail {...props} />);
const text = await render(<VerifyEmail {...props} />, { plainText: true });
```

Send both `html` and `text`. Delete `.email-lint-out` after the review.
