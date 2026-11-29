# Rendering rules

The client facts below come from the caniemail.com data that email-lint ships. When a rule and an email-lint finding disagree, the finding is about your actual markup, so follow the finding. The fix for each finding is in the email-lint skill (`references/fixes.md`) or from the `explain_feature` MCP tool.

## Document

```html
<!doctype html>
<html lang="en" dir="ltr" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="x-apple-disable-message-reformatting">
  <meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
  <title>Subject of the email</title>
  <!--[if mso]>
  <noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript>
  <style>body, table, td, p, a, h1 { font-family: Arial, sans-serif !important; }</style>
  <![endif]-->
</head>
```

- `PixelsPerInch` stops Outlook for Windows from scaling images and widths on high-DPI screens.
- The MSO style is needed only when the stack starts with a web font. Outlook for Windows ignores the stack for a font declared with `@font-face` (or loaded by React Email's `Font`) and falls back to Times New Roman. With a stack of installed fonts only, it uses the first one it has, and the MSO style can stay out.
- React Email, MJML and Maizzle write part of this for you (React Email's `Head` already adds `x-apple-disable-message-reformatting`). Check the rendered output once and add only what is missing, see the stack file.

## Width and centering

- Outlook for Windows supports `max-width` only on `<table>`. Center the content with a table that has `width="600"` (or your width) and `style="width:100%;max-width:600px;"`, or with an MSO ghost table around a `<div>`.
- Outer wrapper: a 100% table with the `page` background, so the canvas color fills the whole viewport in every client.

## Spacing

- Outlook for Windows applies `padding` only on table cells, and a row's cells all take the largest vertical padding of that row. Put spacing on `<td>`, and avoid cells with different vertical padding in one row.
- `margin` on `<p>` and headings works in most clients but not reliably in Outlook. Reset margins inline (`margin:0 0 16px`) and prefer padding on cells for large gaps.
- An empty spacer cell (`<td height="24" style="font-size:0;line-height:0;">&nbsp;</td>`) is the most reliable vertical gap.

## Text

- `line-height` in px, plus `mso-line-height-rule:exactly` on text that must keep its line height in Outlook.
- `letter-spacing` in px. Outlook renders `em` values smaller than other clients.
- Never below 12px. Body text 15px or 16px. iOS enlarges text under 13px unless you stop it, and stopping it hurts readability.

## Responsive

- Outlook for Windows ignores `@media`. The Gmail apps ignore it for non-Google accounts, and Gmail opened in a mobile browser drops `<style>` entirely. Yahoo supports only width and height queries.
- So the base layout must already work on a 320px screen: fluid tables (`width:100%` with `max-width`), images with `max-width:100%; height:auto`, single column by default.
- Two columns that stack on phones: the hybrid pattern. Each column is an `inline-block` `<div>` with `width:100%; max-width:280px`, wrapped in an MSO ghost table with fixed-width cells. They sit side by side when there is room and stack when there is not, with no media query.
- Use media queries only to refine: larger padding on desktop, a font size tweak.

## Images

- Absolute `https` URLs. Relative paths and `localhost` never load in a mailbox.
- PNG or JPG. WebP is not shown in Outlook for Windows. An SVG file in `<img>` is rasterized by Gmail, and inline `<svg>` works only in Apple Mail, Samsung Email and Thunderbird.
- Export at 2x the display size and set the display size with the `width` attribute. Outlook for Windows uses the attribute, not CSS.
- `display:block; border:0;` removes the gap under images and the blue border on linked images.
- `alt` on every image. For decorative images use `alt=""`.

## Backgrounds

- Always set `background-color` before `background-image` or a gradient. Outlook for Windows, Yahoo and Outlook.com do not render `linear-gradient`.
- A background image that must show in Outlook for Windows needs VML (`v:rect` with `v:fill`, generator at backgrounds.cm). Most designs should not depend on it.

## Links and buttons

- Every link has an absolute URL with `https`. Tracking parameters are fine, URL shorteners hurt deliverability.
- Apple Mail turns dates, addresses and phone numbers into blue links. The `format-detection` meta helps. To restyle what it still links, use `a[x-apple-data-detectors] { color: inherit !important; text-decoration: none !important; }` in the `<style>` block.
- Buttons: see [blocks.md](blocks.md).

## Clients that matter in some markets

email-lint's default clients cover the big international ones. For Polish recipients add `wp-pl` (WP Poczta) to `--clients`. Onet and Interia are not in the caniemail data, so only a test send checks them.

## Size

- Gmail drops a `<style>` block larger than 16 KB. Keep media queries and dark mode styles small. Large Tailwind builds can cross the limit.

- Gmail clips HTML over 102 KB and hides the rest, including the footer and the unsubscribe link, behind "View entire message". Check the size of the rendered file.
- Inlined styles repeat on every element. A long receipt with many line items is the usual way to hit the limit: keep row markup small.

## Things that never work

JavaScript, forms and inputs, `<video>` and `<audio>`, `<iframe>`, external stylesheets (`<link rel="stylesheet">`), `position`, flexbox and grid in Outlook for Windows. Build without them.
