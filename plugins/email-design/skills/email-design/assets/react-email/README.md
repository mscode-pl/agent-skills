# React Email starter

A working set of templates built with the rules in this skill. It passes email-lint with no must-fix findings. Copy it into the project's emails folder and adapt it. Do not ship it with the sample brand.

```
_components/
  theme.ts        brand, frame, colors, dark colors, radius, fonts
  Layout.tsx      Html, Head, preview text, header, the three frames, footer, dark mode styles
  blocks.tsx      Eyebrow, Title, Paragraph, Strong, Button, Fallback, Tile, Facts, AmountTile,
                  LineItems, Pill, Notice, Code, Message, Steps
  render.ts       renderEmail(): HTML with the Outlook head markup, and plain text
verify-email.tsx  Action pattern
sign-in-code.tsx  Code pattern
order-placed.tsx  Receipt pattern
comment-reply.tsx Message pattern
welcome.tsx       Steps pattern
```

Requires the `react-email` package (6.x). Projects on `@react-email/components` change the imports in `_components/` and keep the rest.

## Adapt it

1. `theme.ts`: set `brand` (name, URL, support address, logo), pick `frame`, and replace the colors and fonts with the project's tokens from [../../references/tokens.md](../../references/tokens.md). Keep the dark colors in step with the light ones and check contrast.
2. Rename or delete templates. Keep the `copy` object per locale, the `subject` export and `PreviewProps` in every template you keep.
3. Replace the sample copy. The footer `reason` lives in `Layout.tsx`, a template can override it.
4. Send with `renderEmail()` from `_components/render.ts`, which returns `html` and `text`.
5. Export and lint:

```bash
npx email export --dir emails --outDir .email-lint-out --pretty
npx -y @mscode-pl/email-lint .email-lint-out --format json
```

## Decisions worth keeping

- The canvas color sits on a full-width `Section` as well as on `<body>`, because Gmail drops `<body>` styles and React Email's `Body` cannot pass a class to its inner cell.
- Sized elements (the logo mark, avatars, step numbers) are table cells with `width` and `height` attributes, not `<div>` or `<span>` boxes.
- Comment text arrives as an array of lines joined with `<br>`, because Outlook for Windows ignores `white-space`.
- Amounts, dates and durations are props, formatted by the sending code for the locale.
