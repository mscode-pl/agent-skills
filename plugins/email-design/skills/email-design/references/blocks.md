# Blocks

Each block below is shown as plain HTML so it maps to any stack. In React Email build each one as a component, in MJML as `mj-*` tags or an `mj-raw` section, in Maizzle as a component. `{token}` means a value from the theme in [tokens.md](tokens.md).

Spacing follows a 4px grid. Text sizes: 12px (footer), 13px (labels, notes), 15px or 16px (body), 22px to 26px (heading), 28px to 32px (amounts, codes). Always set `line-height` in px.

## Header

Logo image, optionally the product name next to it, linked to the website.

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
  <tr>
    <td style="padding:0 0 20px;">
      <a href="https://example.com" style="text-decoration:none;">
        <img src="https://example.com/email/logo@2x.png" width="120" height="32" alt="Brand" style="display:block;border:0;">
      </a>
    </td>
  </tr>
</table>
```

- The `alt` is the brand name, so the header still reads with images off.
- A square icon plus the name as live text survives image blocking better than a wide logo image.

## Eyebrow

A short uppercase label above the heading that names the kind of email: "Invoice", "Security", "Invitation".

`font-size:12px; line-height:16px; font-weight:600; letter-spacing:1px; text-transform:uppercase; color:{muted}; margin:0 0 8px;`

Use `px` for `letter-spacing`. Outlook for Windows renders `em` values smaller than they should be.

## Heading

States the outcome or the request in a few words: "Your order is confirmed", "Reset your password".

`font-size:24px; line-height:30px; font-weight:600; color:{text}; margin:0 0 12px;`

Use a real `<h1>` once per email (React Email `Heading as="h1"`), with margins reset inline.

## Paragraph

`font-size:15px; line-height:24px; color:{body}; margin:0 0 16px;`

Keep paragraphs to two or three sentences. Put the most important value (an email address, an amount, a name) in `{text}` with `font-weight:600`.

## Button

The one primary action. Use the stack's button component (React Email `Button`, MJML `mj-button`) because it already handles Outlook padding. In plain HTML:

```html
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:24px 0;">
  <tr>
    <td bgcolor="{primary}" style="padding:12px 24px;border-radius:{radius.button}px;">
      <a href="https://example.com/verify?token=..." style="display:inline-block;font-size:15px;line-height:20px;font-weight:600;color:{onPrimary};text-decoration:none;">Verify email</a>
    </td>
  </tr>
</table>
```

- Padding and `bgcolor` on the cell keep the button sized and colored in Outlook for Windows, which ignores padding on `<a>`. Only the label is clickable. For a fully clickable button with rounded corners in Outlook, use VML (`v:roundrect`, generator at buttons.cm) or the stack's button component, which handles this.
- Label is a verb and an object: "Verify email", "Pay invoice", "View order". Not "Click here".
- A note under the button (13px, `{muted}`) carries the expiry or the condition: "The link expires in 60 minutes."
- Business recipients often sit behind link scanners (Microsoft Defender Safe Links, Mimecast) that open every link before the person does. A single-use link (invite, magic link, email change) must land on a page that asks for a click to confirm, not use up the token on the first request. Tell the user if the backend does otherwise.

## Fallback link

Below a divider, for when the button does not work.

```html
<p style="margin:0;font-size:12px;line-height:20px;color:{muted};">
  Button not working? Paste this link into your browser:<br>
  <a href="{url}" style="color:{link};word-break:break-all;">{url}</a>
</p>
```

## Facts

Label and value rows inside a tile: order number, date, plan, payment method.

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:{tile};border:1px solid {line};border-radius:{radius.tile}px;">
  <tr>
    <td style="padding:11px 16px;font-size:13px;line-height:20px;color:{muted};">Order</td>
    <td align="right" style="padding:11px 16px;font-size:14px;line-height:20px;color:{text};">#10482</td>
  </tr>
  <tr>
    <td style="padding:11px 16px;border-top:1px solid {line};font-size:13px;line-height:20px;color:{muted};">Date</td>
    <td align="right" style="padding:11px 16px;border-top:1px solid {line};font-size:14px;line-height:20px;color:{text};">29 Nov 2026</td>
  </tr>
</table>
```

- Put dividers as `border-top` on cells. Borders on `<tr>` do not render reliably.
- Long values (IDs, IBANs) in the mono stack at 13px.

## Amount tile

A tile led by the amount, with a status Pill on the right and Facts below. For receipts, invoices and refunds.

- Amount: `font-size:30px; line-height:36px; font-weight:600; color:{text}; white-space:nowrap;`.
- Label above it in the Eyebrow style: "To pay", "Paid", "Refunded".
- Format the amount for the locale and currency on the server (`1 234,56 zł`, `$1,234.56`). Never format it in the template with string tricks.

## Line items

One row per product: name and quantity on the left, price on the right. An optional 48px or 64px image cell on the left. Totals below a 1px line, the grand total in `{text}` and `font-weight:600`.

## Pill

A small status label with a colored dot: "Paid", "Overdue", "Shipped".

```html
<span style="display:inline-block;padding:3px 10px;border:1px solid {line};border-radius:999px;font-size:12px;line-height:16px;color:{body};white-space:nowrap;">
  <span style="color:{ok};">&#9679;</span>&nbsp;Paid
</span>
```

A text dot (`&#9679;`) in the status color renders everywhere. A sized `<span>` with `border-radius` can turn square or vanish in Outlook for Windows, which does not size inline elements. The word carries the meaning, the color only supports it.

## Notice

A bordered box with a bold title and one or two lines: security warnings, "questions about this invoice?".

`padding:14px 16px; border:1px solid {line}; border-radius:{radius.tile}px;` title 13px 600 `{text}`, text 13px `{muted}`.

## Code

A one-time code in large mono digits, letter-spaced, in a tile. `font-size:30px; line-height:40px; letter-spacing:6px; font-family:{fontMono};`. Codes show in lock screen notifications if you put them in the subject or preview text, so decide that on purpose.

## Message

Quoted content from another person: an initials circle or avatar image, name, meta line (time, thread), then the text. Convert line breaks to `<br>` on the server: Outlook for Windows ignores `white-space:pre-wrap`. Build the initials circle as a table cell with `width`, `height`, `bgcolor` and centered text, not as a sized `<div>`.

## Steps

A numbered list of what happens next. Number in a 22px cell, title in `{text}` 14px, description in `{muted}` 13px. Three to five steps.

## Item (digest)

A title as a link, a meta line, and an optional one-line summary, separated by 1px lines. Show at most 10 items and end with one button to the full list. Build it from Facts-style rows: a cell per item with `border-top` as the divider.

## Footer

Below the content area, 12px `{muted}`:

1. Brand name and a short descriptor.
2. Links: website, help or panel, support email.
3. Why the recipient gets this email, true for this email: "You are receiving this email because you have an account at Brand." An invite goes to someone without an account: "Anna Nowak invited you to Studio Nowak on Brand. If you do not know Anna, ignore this email."
4. For marketing email: an unsubscribe link and the sender's postal address. CAN-SPAM in the US requires both, and EU rules require consent before sending and an easy way to opt out.

A recurring digest or newsletter the reader can opt out of is a subscription message: give it a link to turn it off. The postal address is required for commercial email (offers, promotions), not for account notifications.

Gmail and Yahoo also require bulk senders to support one-click unsubscribe with the `List-Unsubscribe` and `List-Unsubscribe-Post: List-Unsubscribe=One-Click` headers. Headers are set where the email is sent (mailer or provider), not in the template, so tell the user if the project sends marketing email without them.

Do not put the year in the footer unless the stack renders it at send time. See [laravel-react-email.md](laravel-react-email.md).
