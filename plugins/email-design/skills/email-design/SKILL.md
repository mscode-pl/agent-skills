---
name: email-design
description: Design, build or rework HTML emails (transactional mail, notifications, receipts, invites, newsletters) so they look good and render in Outlook, Gmail, Apple Mail and Yahoo. Detects the email stack already in the project (React Email, laravel-react-email, MJML, Maizzle, Blade, plain HTML) or proposes one, takes colors and fonts from the project, offers layout options, and checks the result with email-lint before handing it over. Use when the user asks for a new email template, wants existing emails redesigned or migrated, or says an email looks broken or dated.
license: MIT
---

# email-design

An email has to work in clients that render HTML like it is 2007 (Outlook for Windows uses the Word engine) and in clients that rewrite or drop your CSS (Gmail). Good email design is a small set of patterns that survive both, applied with the project's own brand. Your job is to pick the right stack, design with those patterns, and prove the result with email-lint before you hand it over.

## Workflow

Work through these steps in order. Skip a step only when the answer is already known.

### 1. Understand the request

Find out, from the request or by asking:

- **What**: one email, a set (auth, billing, notifications), or a redesign of all existing emails.
- **Audience**: business users open mail in Outlook for Windows far more often than consumers do. This decides how strict to be.
- **Languages**: one locale or several. Several means the copy lives in a per-locale object, not in the markup.
- **Sender**: the product or company name, the logo, the support address, and why the recipient gets the email (for the footer).

### 2. Inspect the project

- Detect the email stack and judge it with [references/stacks.md](references/stacks.md).
- Read two or three existing templates, if there are any. Note the shared layout, the variables each template gets, and how the email is sent (Laravel Mailable, Resend, Nodemailer, SES).
- Collect the brand tokens (colors, fonts, logo, radius) with [references/tokens.md](references/tokens.md).

### 3. Decide the stack

- **Stack is fine**: keep it and follow its reference file.
- **No stack yet**: propose one from [references/stacks.md](references/stacks.md) in two or three sentences, with the reason, and wait for a yes.
- **Stack is weak** (HTML built from strings, a web CSS framework inside emails, styles that are never inlined): tell the user what breaks today, what the migration costs, and offer it. Never migrate without a yes. To migrate, follow [references/migration.md](references/migration.md).

### 4. Design

Read [references/layouts.md](references/layouts.md) and [references/styles.md](references/styles.md).

- Choose a **frame** (the shell every email shares), optionally a **style** (the visual treatment: Ledger, Editorial, Color block, Outline) and a **pattern** per email (what this one email is about).
- For a new design or a redesign, offer two or three frame and style combinations before you build. Render each with the project's tokens and show them (a screenshot or a preview link if you can, otherwise the ASCII wireframes from layouts.md). Let the user pick.
- For one more email in an existing design, keep the existing frame and style and only choose the pattern.

Existing emails in the project, or examples the user shows you, are inspiration. Take their tokens and good ideas. Do not copy another brand's emails 1:1.

### When the project and this skill disagree

- **Adding emails to an existing design**: the project's conventions win (how it formats values, whether receipts carry a fallback link, its brand colors), so the new email matches the others. List where they differ from this skill as recommendations in the report.
- **Shared code** (layout, blocks, theme, brand colors): do not change it while adding one email. Report problems you find there (contrast, Outlook breakage) with the fix and the templates it affects, and change it only after a yes.
- **A redesign or a new design**: follow this skill.
- **Nobody answers** (a choice of frame or stack, a yes for a migration): take the first option the reference tables give for the context, say that you assumed it, and do not start a migration.

### 5. Build

- One shared layout component (frame, header, footer) and small blocks, then thin templates that only arrange blocks. Specs for every block are in [references/blocks.md](references/blocks.md).
- Follow the reference file for the stack: [React Email](references/react-email.md), [laravel-react-email](references/laravel-react-email.md), [MJML](references/mjml.md), [Maizzle](references/maizzle.md) or [plain HTML](references/html.md).
- Write the copy with [references/copy.md](references/copy.md): subject, preview text, one primary action, fallback link, footer reason.
- Apply the rendering rules in [references/rendering.md](references/rendering.md) and the dark mode rules in [references/dark-mode.md](references/dark-mode.md).
- Give every template sample data (React Email `PreviewProps`, MJML sample values) so it can be previewed without a backend.
- For React Email, [assets/react-email/](assets/react-email/) is a working starter: theme, a layout with the three frames, all blocks, six templates in Polish and English, and a render helper. Copy it, then replace the brand, tokens and copy as its README says. For laravel-react-email, adapt it as [references/laravel-react-email.md](references/laravel-react-email.md) describes.

### 6. Verify with email-lint

Render the HTML (each stack file says how; for React Email use the starter's export script, since `email export` renders templates without their sample props), then lint it:

- If the email-lint MCP server is connected, call `lint_email` with `path` or `html`, and `explain_feature` for any slug you do not know.
- Otherwise run `npx -y @mscode-pl/email-lint <files or folder> --format json`. Pass `--clients` when the audience is known, for example `--clients outlook,gmail,apple-mail`.

Sort the findings like the email-lint skill does:

- **Must fix**: layout collapses, content disappears or becomes unreadable in a client the audience uses. Fix it in the source template, rebuild and lint again until none are left.
- **Acceptable degradation**: rounded corners, shadows, gradients over a solid fallback, custom dark mode. Keep them only when the email still reads well without them.

Judge each finding by where it sits, not by its slug alone. The patterns in this skill cause these findings on purpose. Keep them:

- **Warnings** (partial support) for `css-margin`, `css-padding`, `css-width`, `css-max-width`, `css-height`, `css-border`, `css-font-*`, `css-line-height`, `css-letter-spacing`, `css-text-transform`, `css-display`, `css-important`, `html-width`, `html-height`: expected where the skill puts them. Padding belongs on table cells (Outlook ignores it on `<table>`, `<div>` and `<p>`). Width and `max-width` belong on tables, with a fixed `width` attribute next to `max-width`. Height belongs in the `height` attribute. The same properties on a `<div>` or `<p>` that carries the layout are must fix.
- `html-meta-color-scheme`, `css-at-media-prefers-color-scheme`, `css-selector-attribute`: the dark mode enhancement from [references/dark-mode.md](references/dark-mode.md).
- `css-opacity`, `css-max-height`, `css-max-width`, `css-overflow`, `css-display-none` on the hidden preview text.
- `css-text-decoration-line` and `html-target`: React Email's `Link` and `Button` defaults. `text-decoration` is set as well, and a link that opens in the same tab is fine.
- `css-border-radius`: square corners in Outlook for Windows. `css-box-shadow`: the Outline style's offset shadows, decoration only.
- `css-word-break` on the fallback URL, `css-white-space` on pills and amounts: text wraps differently, nothing is lost.
- `css-at-font-face` and `css-selector-universal` from React Email's `Font`: the web font is a bonus for clients that load it.
- `css-outline` from React Email's `Img`, `css-rgba` inside shadows, `css-selector-descendant` in the dark mode styles, `css-text-align` and `html-align` on cells.

After the first full review, rerun with `--quiet --ignore <the slugs you decided to keep>`, or put them in `email-lint.config.json`, so a new real error stands out instead of drowning in expected ones.

Exit code 1 from the CLI means errors were found. Delete any output folder you created for linting.

### 7. Check and report

Go through [references/checklist.md](references/checklist.md). Then report:

- the templates created or changed, with paths
- the chosen frame and style and why, in one line
- what email-lint found and how each finding was fixed or why it was kept
- what only a real client can confirm (VML in Outlook for Windows, dark mode inversion in Gmail apps), with a suggestion to send a test or use Litmus or Email on Acid

## Rules that apply to every stack

1. Layout is built from tables (`role="presentation"`), or from a framework that outputs them. No flexbox, grid, floats or positioning.
2. Content is at most 600px wide and centered. The default for new designs is 560px to 600px.
3. Styles are inline. A `<style>` block is only for media queries and dark mode, and the email must work without it.
4. Sizes are in `px`. No `rem`, `em`, `vh`, `calc()` or CSS variables in the output.
5. Images: absolute `https` URLs, PNG or JPG, `width` and `height` attributes, `alt` text, `display:block`. The email must make sense with images blocked.
6. Every font stack ends with a safe system font. Web fonts are a bonus for Apple Mail and some others.
7. Every background image or gradient has a solid `background-color` before it.
8. One primary action per email. Emails where the button is the only way in (verify, reset, invite, magic link, payment link) also show the full URL as a plain link under it. Receipts, digests and notifications can skip it.
9. No JavaScript, forms, video, `<svg>` or base64 images.
10. Preview text, `lang` on `<html>`, a plain-text version and a footer that says why the email was sent.
11. Keep the HTML under 102 KB. Gmail clips longer messages and hides the rest behind a link.
