# email-design gallery

Screenshots of the [React Email starter](../plugins/email-design/skills/email-design/assets/react-email) that ships with the email-design skill. Each template is rendered with its sample data and checked with email-lint in CI: no must-fix findings, under Gmail's 102 KB clipping limit.

The sample brand is fictional. The skill builds your emails with your own colors, fonts and logo.

## Frames

The shell every email of a product shares. The skill offers two or three of these before it builds a new design.

| Card | Letter | Band |
| --- | --- | --- |
| ![Card frame](frame-card.png) | ![Letter frame](frame-letter.png) | ![Band frame](frame-band.png) |

## Styles

Visual treatments on top of a frame, each shown on the same order confirmation. The source of each is a plain HTML file in [assets/styles](../plugins/email-design/skills/email-design/assets/styles), described in [references/styles.md](../plugins/email-design/skills/email-design/references/styles.md).

| Ledger | Editorial | Color block | Outline |
| --- | --- | --- | --- |
| ![Ledger style](style-ledger.png) | ![Editorial style](style-editorial.png) | ![Color block style](style-color-block.png) | ![Outline style](style-outline.png) |

## Templates

| Pattern | Light | Dark (Apple Mail, Outlook apps) |
| --- | --- | --- |
| Action: confirm email | ![Confirm email](verify-email.png) | ![Confirm email, dark](verify-email.dark.png) |
| Code: sign-in code | ![Sign-in code](sign-in-code.png) | ![Sign-in code, dark](sign-in-code.dark.png) |
| Receipt: order placed | ![Order placed](order-placed.png) | ![Order placed, dark](order-placed.dark.png) |
| Message: comment reply | ![Comment reply](comment-reply.png) | ![Comment reply, dark](comment-reply.dark.png) |
| Steps: welcome | ![Welcome](welcome.png) | ![Welcome, dark](welcome.dark.png) |
| Digest: weekly summary | ![Weekly summary](weekly-digest.png) | ![Weekly summary, dark](weekly-digest.dark.png) |

On a phone (375px):

<img src="order-placed.mobile.png" alt="Order placed on a phone" width="300">

## README banners

The eight card types of the readme-design banner generator, rendered from the specs in [assets/banner/examples](../plugins/readme-design/skills/readme-design/assets/banner/examples): terminal, code, transform, before and after, collection, flow, app and preview.

| Light | Dark |
| --- | --- |
| ![Banner card types, light](banners-light.png) | ![Banner card types, dark](banners-dark.png) |

## Regenerate

```bash
pnpm gallery        # render and lint every template
pnpm screenshots    # also take the screenshots, needs: pnpm exec playwright install chromium
```

Screenshots come from Chromium, which renders like Apple Mail and most webmail. Outlook for Windows shows square corners and no dark mode.
