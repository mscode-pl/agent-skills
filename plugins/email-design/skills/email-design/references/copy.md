# Copy

Most emails are read for three seconds in a list of other emails. The sender name, subject and preview text decide whether the email is opened, and the heading and button decide whether the reader acts.

## Sender

- The product or company name, the same in every email: `Brand` or `Anna from Brand`. Not `noreply`.
- Prefer a reply-to address someone reads. If replies are not read, say where to get help in the footer.

## Subject

- Says what happened or what is needed, with the specific object: "Invoice 2026/11/014 is due on 5 December", "Anna invited you to Studio Nowak".
- The key words come first. Phones show roughly the first 30 to 50 characters.
- No ALL CAPS, no "!!!", no "Re:" or "Fwd:" tricks, no emoji unless the brand already uses them.
- Transactional subjects stay stable per template, so users can search and filter them. Put the variable part (number, name) inside a fixed pattern.
- Export the subject from the template module (for example `export const subject = (props) => ...`) so copy and subject live together.

## Preview text

- The line clients show next to or under the subject. If you do not set it, clients show the first text of the email, often "View in browser" or the alt text of the logo.
- Adds information, does not repeat the subject: subject "Your order is confirmed", preview "2 items, 189,00 zł, arriving Tuesday".
- 40 to 110 characters. React Email `Preview` pads it with invisible characters so body text does not leak into the preview. In other stacks add the padding yourself if a test send shows body text after the preview.

## Body

- Heading: the outcome or the request, in a few words.
- First paragraph: who, what and why, in one or two sentences. Name the account or object: "We received a request to reset the password for anna@example.com."
- One primary button. A second action is a text link. Three buttons means three emails, or a link to a page.
- Under the button, the condition or the expiry: "The link expires in 60 minutes."
- For security emails: what to do if the reader did not ask for this ("If this was not you, ignore this email. Your password stays the same.").
- Write to the reader as "you". Gender-neutral wording, also in languages with gendered verbs.

## Fallback and plain text

- In emails where the button is the only way in (verify, reset, invite, magic link), show the full URL under it for copying and for clients that break the button.
- Send a plain-text part with every email: React Email `render(element, { plainText: true })`, laravel-react-email builds it automatically, MJML and plain HTML need a text template or a converter. Each link goes on its own line.

## Footer

- Why the reader gets the email: "You are receiving this email because you have an account at Brand."
- Help: support address or help page.
- Marketing email: unsubscribe link and postal address. See [blocks.md](blocks.md).

## Locales

- Keep the copy for each locale in one object per template (`copy.pl`, `copy.en`), next to the markup. Markup does not change per locale.
- Format dates, amounts and numbers on the server with the locale (`Intl.DateTimeFormat`, `Intl.NumberFormat`, Laravel `Number::currency`) and pass the formatted string into the template.
- Set `lang` on `<html>` from the locale.
- Polish and other languages with long words need room: do not size buttons or pills to the English label.
- For Polish copy, also apply the polish-copy skill from the same collection when it is installed (`npx skills add mscode-pl/agent-skills --skill polish-copy`): greetings in the vocative, gender-neutral wording, plurals and formats.

## Deliverability

These are content signals. Authentication (SPF, DKIM, DMARC) matters more, but it is not part of the template.

- Text and images in balance: an email that is one big image looks like spam and says nothing with images blocked.
- Link text that matches the target. A link that says `example.com` and points elsewhere is a phishing signal.
- No URL shorteners, no links to raw IP addresses.
- Consistent sender and template over time.
