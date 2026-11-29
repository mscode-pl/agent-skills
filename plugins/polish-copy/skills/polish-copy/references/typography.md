# Typography and formats

## Non-breaking spaces

Polish typesetting keeps one-letter words with the word that follows, so a line never ends with "w", "z", "i", "a", "o", "u". This is a typesetting convention, not an orthographic rule, and it matters most in headings, buttons and short email lines.

- In HTML use `&nbsp;` or the character U+00A0 after `a i o u w z` and their capitals: "Płatność w&nbsp;BLIK", "Zamówienie z&nbsp;dostawą".
- Also keep together: a number and its unit ("15&nbsp;zł", "5&nbsp;min"), initials and surname, "nr&nbsp;10482", "s.&nbsp;12".
- In translation files, add the non-breaking spaces in the strings, or run a small filter over Polish strings at render time. Do not do it in CSS.

## Quotes

- Primary quotes: „tekst” (low-9 opening „, right double closing ”).
- Nested quotes: «tekst» inside „...”: „Kliknij «Zapisz», aby kontynuować”.
- Not "tekst" (straight) or “tekst” (English) in Polish copy.

## Dashes and hyphens

| Mark | Use | Example |
| --- | --- | --- |
| Hyphen `-` | compound words, no spaces | e-mail, biało-czerwony |
| En dash `–` with spaces | dash between clauses (pauza in Polish typesetting is usually set as an en dash) | Zamówienie przyjęte – wyślemy je jutro. |
| En dash `–` without spaces | ranges | 10–20 zł, 9:00–17:00, pon.–pt. |

Do not use a hyphen with spaces ("A - B") as a dash.

## Numbers and money

Format with `Intl.NumberFormat('pl-PL')` or the backend's formatter. Do not build formats by hand.

- Decimal comma, space (U+00A0) as the thousands separator from five digits up: "1234,50 zł", "12 345,50 zł". `Intl` follows this rule.
- Currency after the number: "189,00 zł". "PLN" in invoices and finance ("189,00 PLN"). Never "zł189" or "PLN 189".
- Percent: "23%" is the common form in UI. Keep one form across the product.
- Ordinals: "1. miejsce", "XXI wiek", "29 listopada", not "29-ego listopada".

## Dates and time

- Long form with the month in the genitive, lowercase: "29 listopada 2026". `Intl.DateTimeFormat('pl-PL', { dateStyle: 'long' })` gives exactly this.
- Short form: "29.11.2026". ISO "2026-11-29" for data, not prose.
- Weekdays and months are lowercase: "niedziela, 29 listopada".
- Time with a colon, 24-hour clock: "14:32", "9:00". "o godz. 14:32" in prose.
- Relative time: "dziś", "wczoraj", "przed chwilą", "2 dni temu". `Intl.RelativeTimeFormat('pl-PL')` handles plurals.

## Capitalization

- Sentence case for headings, buttons, menu items and email subjects: "Ustawienia konta", "Dodaj nowy projekt".
- Product and brand names keep their spelling.
- Since 1 January 2026 names of a town's or village's inhabitants are capitalized: "Krakowianin", "Warszawianka".

## Spelling rules since 1 January 2026

The Polish Language Council (Rada Języka Polskiego) changed several rules from 1 January 2026. The ones UI copy hits most:

- "nie" with adjectival participles is always written together: "nieopłacone zamówienie", "niedostarczona paczka", "nieprzeczytane wiadomości". The old exception for a deliberately separate spelling is gone.
- The particles "-by", "-bym", "-byś" are written separately after conjunctions: "czy by", "żeby" stays.
- Inhabitants of towns and villages are capitalized (see above).

Check the full list on the Council's site (rjp.pan.pl) when a rule matters for a whole product.
