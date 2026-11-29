# Checklist before hand-over

Go through every item for every template you created or changed. Report the ones that fail and why they were kept.

## Lint

- [ ] email-lint shows no must-fix issues for the audience's clients.
- [ ] Every acceptable degradation that is kept was checked: the email reads well without it.
- [ ] No parse errors.

## Structure

- [ ] `lang` and `dir` on `<html>`, one `<title>` set to the subject.
- [ ] Preview text set and different from the subject.
- [ ] Content at most 600px wide, centered, readable on a 320px screen without zooming.
- [ ] Layout in tables with `role="presentation"`, or a framework that outputs them.
- [ ] Rendered HTML under 102 KB.

## Content

- [ ] One primary button, with a label that is a verb and an object.
- [ ] Full URL shown as a fallback link under the button.
- [ ] Footer says why the email was sent and how to get help.
- [ ] Marketing email only: unsubscribe link, postal address, and `List-Unsubscribe` headers in the sending code.
- [ ] Plain-text version generated and readable.
- [ ] Copy in every locale, no hardcoded strings in the markup.

## Images

- [ ] Absolute `https` URLs, PNG or JPG, `width` and `height` attributes, `alt` text.
- [ ] The email makes sense with images blocked.

## Visual

- [ ] Text contrast at least 4.5:1, also for muted text and the button label.
- [ ] Font stacks end with system fonts and the email looks right in the fallback.
- [ ] Solid `background-color` under every gradient or background image.
- [ ] Logo readable on light and dark backgrounds.

## Data

- [ ] Sample data for preview covers the long case: long names, many line items, missing optional fields.
- [ ] Nothing that must change per send is computed at build time (year, dates, totals).
- [ ] Amounts and dates formatted on the server for the locale.

## Only a real client can confirm

Say which of these apply and suggest a test send, Litmus or Email on Acid:

- VML buttons or backgrounds in Outlook for Windows.
- Dark mode in the Gmail and Outlook apps.
- Custom web fonts.
