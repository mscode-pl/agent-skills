# Styles

A style is the visual treatment on top of a frame: type, borders, density and where the brand color goes. The frame decides the shell ([layouts.md](layouts.md)), the style decides how it feels. Leave the style out and the frame alone gives the quiet default look of the starter.

Each style below has a full example email in [assets/styles/](../assets/styles/), built as plain tables with inline styles, so it maps to any stack. All four show the same order confirmation and pass email-lint with only the findings SKILL.md lists as expected. Screenshots are in the repository's `gallery/` folder.

The colors in the examples are samples. Keep each style's structure and replace its colors with the project's tokens from [tokens.md](tokens.md). Check contrast again after the swap.

## Picking a style

| Context | Offer |
| --- | --- |
| Shop, marketplace, payments, invoices | Ledger, Color block |
| B2B, agency, consulting, newsletter, premium brand | Editorial |
| Brand with a strong primary color, consumer app | Color block, Outline |
| Creators, indie products, streetwear, brands with attitude | Outline, Ledger |
| No clear brand, developer tools, SaaS admin mail | None (the starter's default look) |

Offer a style together with the frame options in step 4 of the workflow: two or three combinations, each rendered with the project's tokens. One style applies to every email of the product. Do not mix styles between templates.

## Ledger

Example: [assets/styles/ledger.html](../assets/styles/ledger.html)

A till receipt. A narrow column, monospace data, dotted rules between rows and dashed edges instead of a card border.

- Frame: Card, with the card border replaced by a 2px dashed top and bottom edge and no radius.
- Width 480px instead of 560px to 600px. The narrow column is part of the look.
- Brand name as letter-spaced uppercase monospace text, centered, with the domain and city under it.
- Heading and paragraph in the sans stack, centered. Everything with numbers (order number, date, payment method, line items, total) in `fontMono`.
- Rows: a label on the left in `muted`, the value on the right, `1px dotted` bottom border. A `2px dashed` rule closes each group (order details, items, shipping).
- Line items take two rows: the name with the amount, then the quantity and unit price in `muted`.
- Total: `RAZEM PLN` or `TOTAL USD` on the left, the amount at 24px bold on the right, no currency sign next to the number.
- Button full width, square corners, `primary` background.
- Footer in monospace uppercase for the thank-you line, sentence case for the reason.

Fits Receipt, Status and Code patterns best. For Message or Digest it feels forced, so pair it with a calmer style or use the default for those templates.

Outlook: renders as designed. Dotted and dashed borders work in the Word engine, and there are no rounded corners to lose.

## Editorial

Example: [assets/styles/editorial.html](../assets/styles/editorial.html)

A printed letter or a magazine page. No card, a large serif heading, thin rules and a named sender.

- Frame: Letter.
- Masthead: the brand name in an italic serif on the left, a small uppercase label on the right (order number, issue number, date), a 2px rule in `primary` under both.
- Heading in Georgia, 34px, regular weight, `text`. Use a web serif only as the first entry in front of `Georgia, 'Times New Roman', serif`, and add the MSO font rule from [rendering.md](rendering.md) when you do.
- Body in the sans stack at 16px with 26px line height. Wider spacing than the default.
- Tables: an uppercase 12px header row, 1px rules in `line`, and a 2px rule in `primary` above the total. The total label and amount in the serif.
- Button with square corners (2px radius at most), `primary` background, generous horizontal padding.
- A signature from a real person: the name in italic serif, the role and a "reply to this email" line in small sans.
- Footer below a 1px rule.

`primary` should be dark (ink blue, deep green, black). A light brand color goes on the button only if it passes contrast, never on the rules.

Fits every pattern. Works especially well for Message, Announcement and Digest.

Outlook: the safest style next to plain text. Georgia is installed everywhere, so the heading looks the same in every client.

## Color block

Example: [assets/styles/color-block.html](../assets/styles/color-block.html)

The top of the card is a block of the brand color that carries the heading and the one number that matters. The details sit on white below.

- Frame: Card without the separate header row. The logo or brand name moves into the color block.
- Color block: `primary` background via both `bgcolor` and `background-color`, 16px top radius, the eyebrow in a light tint of `primary`, the heading in white or `onPrimary`.
- The key value under the heading at 40px bold: the amount (Receipt), the code (Code), the status (Status). Under it one muted line with the context (payment method and date, expiry).
- White part: paragraph, line items with 1px rules, button in `primary` with 10px radius.
- Footer on the page canvas, centered.

The block needs a dark or saturated `primary`. Check both the heading and the light eyebrow tint against it at 4.5:1. A light brand color (yellow, light blue) does not work as a block: use Outline or the Band frame instead.

Fits Receipt, Code, Status and Action. For Message and Digest the block has no single value to show, so put only the heading in it and keep it short (under 120px).

Outlook: the block renders, corners are square. Dark mode in the Gmail apps can darken or lighten the block, so test the heading contrast on a phone in dark mode.

## Outline

Example: [assets/styles/outline.html](../assets/styles/outline.html)

Thick black outlines, square corners, a hard offset shadow and one loud accent color.

- Frame: Card with a 2px solid border in `text` (near black) and no radius.
- Header row inside the card: the brand name as heavy letter-spaced uppercase, a reference chip (order number, plan name) on the right in the accent color with a 2px border. Build the chip as a table cell, not a padded `<span>`: Outlook ignores padding on inline elements.
- Heading heavy (800), 32px, tight letter spacing (`-1px`), short and direct.
- Line items in a bordered table: 1px rules between rows, 2px around the table and above the total. The total row has the accent background.
- Button: `text` background, white label, 2px border, an offset shadow in the accent color.
- Card shadow `6px 6px 0` in `text`. It is decoration only: Outlook and Gmail drop it, and the border alone still holds the card.

The accent is a bright color (yellow, lime, coral) that only ever sits behind dark text, never as text on white. If the brand color is dark, it becomes the border and button color and a bright partner takes the accent role.

Fits every pattern. Keep the copy short and plain: the style is loud, so the words should not be.

Outlook: close to identical, because there are no rounded corners. Only the shadows disappear.

## Building a style in a stack

- **React Email starter**: keep the `Layout` frames and blocks, and change the styles in `blocks.tsx` and `theme.ts` (fonts, borders, radius, widths). Copy the treatment from the example file, not its markup line by line.
- **MJML**: put the style in `mj-attributes` (`mj-all`, `mj-text`, `mj-button`, `mj-table`) and a few `mj-class` names, so templates stay thin.
- **Plain HTML, Blade, Maizzle**: start from the example file as the layout and replace the content cell with the template's blocks.

Every style keeps the rules from SKILL.md: tables for layout, inline styles, px sizes, one primary action, the footer reason.
