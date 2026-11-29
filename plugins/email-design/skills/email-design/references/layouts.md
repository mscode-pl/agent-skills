# Layouts

A design has two levels:

- **Frame**: the shell every email of the product shares. Canvas, header, content area, footer. Chosen once.
- **Pattern**: the arrangement of blocks inside the content area for one email. Chosen per email.

## Offering options

For a new design or a redesign, offer two or three frames, not all of them. Pick by context:

| Context | Offer |
| --- | --- |
| SaaS, dashboards, developer tools | Card, Letter |
| Shop, marketplace, booking | Card, Band |
| Agency, consulting, personal brand, B2B with Outlook users | Letter, Card |
| Brand with a strong color | Band, Card |

Build each option with the project's tokens and the same sample email (the most important one, usually the order confirmation or the invite), so the user compares frames, not content. Show them as screenshots or preview links when you can render them. Otherwise show the wireframes below with one line each on the feel and the trade-off. Then build all templates in the chosen frame.

## Frames

### Card

Content in a white card on a tinted canvas. Logo and footer sit outside the card.

```
+------------------------------------------+  page
|   [logo] Brand                           |
|  +------------------------------------+  |
|  |  EYEBROW                           |  |  card, border, radius
|  |  Heading                           |  |
|  |  Paragraph text                    |  |
|  |  [ Primary action ]                |  |
|  |  ----------------------------------|  |
|  |  Fallback link                     |  |
|  +------------------------------------+  |
|   Footer: brand, links, why you got it   |
+------------------------------------------+
```

Feel: product, app-like. Works for every pattern. The card edge disappears in Outlook for Windows if it relies on `border-radius` alone, so keep a 1px border.

### Letter

No card. Content directly on a white page, left aligned, with generous spacing. A hairline separates the footer.

```
+------------------------------------------+  page = card
|  [logo] Brand                            |
|                                          |
|  Heading                                 |
|  Paragraph text, like a written letter.  |
|  [ Primary action ]                      |
|  Fallback link                           |
|                                          |
|  ----------------------------------      |
|  Footer                                  |
+------------------------------------------+
```

Feel: personal, calm, closest to a plain-text email. Best for B2B and for emails that should not look like marketing. Survives dark mode inversion best, because there are few surfaces.

### Band

A brand color band holds the logo. Content on white below, footer on the canvas.

```
+------------------------------------------+
|##########################################|  band = primary
|##  [logo, light version]               ##|
|##########################################|
|  Heading                                 |  card
|  Paragraph text                          |
|  [ Primary action ]                      |
|------------------------------------------|
|  Footer                                  |  page
+------------------------------------------+
```

Feel: branded, retail. Needs a logo that works on the brand color. Keep the band short (64px to 96px): a tall band pushes the content below the fold on phones.

## Patterns

| Pattern | For | Blocks, in order |
| --- | --- | --- |
| Action | Verify email, reset password, invite, magic link | Eyebrow, Heading, Paragraph, Button with note (expiry), Fallback, Notice (security) |
| Code | One-time code, 2FA, pairing code | Eyebrow, Heading, Paragraph, Code, Paragraph (expiry), Notice (security) |
| Receipt | Order placed, payment received, invoice, refund | Eyebrow, Heading, Paragraph, Amount tile with Facts, Line items, Button (view order), Notice (questions) |
| Status | Shipped, server ready, subscription expiring, service suspended | Eyebrow, Heading with status Pill, Paragraph, Facts, Button, optional Steps |
| Message | New comment, ticket reply, mention | Eyebrow, Heading, Message (author, meta, quoted text), Button (reply), Paragraph (reply by email if supported) |
| Steps | Onboarding, what happens next | Eyebrow, Heading, Paragraph, Steps, Button |
| Digest | Weekly summary, list of updates | Eyebrow, Heading, Paragraph, repeated Item rows (title, meta, link), Button (see all) |
| Announcement | Product news, broadcast | Optional image, Heading, Paragraphs, Button, Paragraph |

Every pattern ends with the frame's footer. Keep one primary button. A second action is a text link.
