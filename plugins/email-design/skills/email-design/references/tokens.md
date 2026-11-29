# Brand tokens

Emails need literal values: no CSS variables, no `rem`, no `oklch()`. Collect the brand once, convert it, and keep it in one theme file the templates import.

## Where to look

| Source | What to take |
| --- | --- |
| Tailwind config (`tailwind.config.*`) or `@theme` block in the main CSS (Tailwind 4) | Brand color, neutrals, radius, font families |
| CSS custom properties (`:root { --primary: ... }`) | Same. Resolve `var()` chains to the final value |
| Design system files (`theme.ts`, `tokens.json`) | Same |
| Existing email templates | What the emails already use. Keep it unless the user wants a redesign |
| Logo files (`public/logo.png`, `logo.svg`) | A PNG at 2x the display size, hosted on an absolute `https` URL |

Convert every color to hex. `oklch()`, `hsl()` with variables and `color-mix()` do not work in most clients. For `oklch()` and `color-mix()` use a converter: `culori` in Node (`formatHex(parse("oklch(0.55 0.2 265)"))`) or the color picker in browser dev tools.

## The email token set

Map the brand onto this small set. Do not carry over the whole web palette.

| Token | Use |
| --- | --- |
| `page` | Canvas behind the content |
| `card` | Content background |
| `tile` | Inset areas: facts table, amount, quote |
| `border` | Card edge |
| `line` | Dividers inside the card |
| `text` | Headings and strong values |
| `body` | Paragraphs |
| `muted` | Labels, secondary text, footer |
| `primary` | Button background, accent |
| `onPrimary` | Button text |
| `link` | Inline links |
| `ok`, `warn`, `danger` | Status dots and pills |
| `radius` | Card and button corners, in px |
| `fontSans`, `fontHeading`, `fontMono` | Full font stacks, see below |

## Contrast

Check every text token on the background it sits on:

- `body` and `text` on `card`: at least 4.5:1.
- `muted` on `card` and on `page`: at least 4.5:1. Muted text is where most emails fail.
- `onPrimary` on `primary`: at least 4.5:1. Brand colors such as light blue, yellow or green often need dark button text or a darker shade.

Use any contrast checker. In a new design, if a brand color fails, darken it for email use and say so in the report. In an existing design, report the failure with the darker value that passes, and change it only after a yes.

## Fonts

Write each stack as: brand font, then platform fonts, then a generic family.

```
'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif
```

Leave out `system-ui` and `ui-monospace`: several clients do not know them and email-lint reports them. `-apple-system` and `BlinkMacSystemFont` cover Apple devices.

A web font for Polish, Czech or other Central European text needs the `latin-ext` subset, or letters such as ą, ę, ł fall back to another font inside a word. Google Fonts URLs per subset differ: use the `latin-ext` file, or a URL that includes both subsets.

Gmail and Outlook do not load web fonts, so the email must look right in the fallback. Pick brand fonts that are close to the fallback in width. If the stack starts with a web font, Outlook for Windows needs the MSO font rule from [rendering.md](rendering.md), or it shows Times New Roman.

## Default theme

Use this when the project has no brand yet, then replace `primary` and the fonts as soon as it has one. It is a quiet light theme that works for any product.

```ts
export const color = {
  page: "#f4f4f5",
  card: "#ffffff",
  tile: "#f8f8f9",
  border: "#e4e4e7",
  line: "#ececef",
  text: "#18181b",
  body: "#3f3f46",
  muted: "#6b6b76",
  primary: "#18181b",
  onPrimary: "#ffffff",
  link: "#1d4ed8",
  ok: "#15803d",
  warn: "#b45309",
  danger: "#b91c1c",
} as const;

export const radius = { card: 12, button: 8, tile: 8 } as const;

export const font = {
  sans: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  heading: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  mono: "SFMono-Regular, Menlo, Consolas, 'Courier New', monospace",
} as const;
```

## Dark brands

If the brand is dark (a dark website), you can build a dark email, but:

- Gmail and Outlook can still recolor it. Test that the logo and the button stay readable.
- Use a dark gray (`#0c0f16`), not pure black, and light gray text (`#e6e8ee`), not pure white.
- Offer a light variant too. Many users read mail in light mode, and a dark email between light ones stands out more than it should.

See [dark-mode.md](dark-mode.md).
