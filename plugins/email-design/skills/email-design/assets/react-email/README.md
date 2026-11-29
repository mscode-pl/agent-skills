# React Email starter

A working set of templates built with the rules in this skill. It passes email-lint with no must-fix findings. Copy it into the project's emails folder and adapt it. Do not ship it with the sample brand.

```
_components/
  theme.ts        brand, frame, colors, dark colors, radius, fonts
  Layout.tsx      Html, Head, preview text, header, the three frames, footer, dark mode styles
  blocks.tsx      Eyebrow, Title, Paragraph, Strong, Button, Fallback, Tile, Facts, AmountTile,
                  LineItems, Pill, Notice, Code, Message, Steps, Items
  render.ts       renderEmail(): HTML with the Outlook head markup, and plain text
  export.tsx      renders every template with its PreviewProps, for linting
verify-email.tsx  Action pattern
sign-in-code.tsx  Code pattern
order-placed.tsx  Receipt pattern
comment-reply.tsx Message pattern
welcome.tsx       Steps pattern
weekly-digest.tsx Digest pattern
```

Requires the `react-email` package, version 6. It relies on three things older releases may not have: `Section` and `Container` moving padding onto the inner cell, `Section`'s `tdClassName`, and `Preview`'s `useTitleTag`. On `@react-email/components`, check those in the installed version first. Where they are missing, move padding onto `Column` cells, drop `tdClassName`, and remove `useTitleTag` (the title then comes from the preview text). For laravel-react-email, also read [../../references/laravel-react-email.md](../../references/laravel-react-email.md).

## Adapt it

1. `theme.ts`: set `brand` (name, URL, support address, logo), pick `frame`, and replace the colors and fonts with the project's tokens from [../../references/tokens.md](../../references/tokens.md). Keep the dark colors in step with the light ones and check contrast.
2. Rename or delete templates. Keep the `copy` object per locale, the `subject` export and `PreviewProps` in every template you keep.
3. Replace the sample copy. The footer `reason` lives in `Layout.tsx`, a template can override it.
4. Send with `renderEmail()` from `_components/render.ts`, which returns `html` and `text`.
5. Export and lint:

```bash
npx tsx emails/_components/export.tsx emails .email-lint-out
npx -y @mscode-pl/email-lint .email-lint-out --format json
```

Do not lint the output of `email export`: it renders templates without their `PreviewProps`, so they crash, and it skips `renderEmail()`.

## Decisions worth keeping

- The canvas color sits on a full-width `Section` as well as on `<body>`, because Gmail drops `<body>` styles and React Email's `Body` cannot pass a class to its inner cell.
- Sized elements (the logo mark, avatars, step numbers) are table cells with `width` and `height` attributes, not `<div>` or `<span>` boxes.
- Comment text arrives as an array of lines joined with `<br>`, because Outlook for Windows ignores `white-space`.
- Amounts, dates and durations are props, formatted by the sending code for the locale.
