---
name: polish-copy
description: Write and review Polish copy in apps, emails, notifications and translation files so it reads like it was written by a Polish editor, not translated. Covers addressing people by name in the vocative (Anno, Mateuszu), gender-neutral wording for unknown readers, formal and informal address, plural forms, Polish typography (non-breaking spaces, quotes, dashes), number, money and date formats, the 2026 spelling rules, and common calques from English. Use when the user writes or reviews Polish UI text, emails or i18n files (JSON, ICU, Laravel lang, Tolgee), or asks why Polish text sounds wrong.
license: MIT
---

# polish-copy

Polish UI text fails in a few predictable ways: it greets people in the nominative ("Cześć Anna"), assumes the reader is a man ("Jeśli to nie Ty prosiłeś"), breaks plurals ("5 produkty"), and carries English word order and phrases. Fix those first. Style comes after.

## Workflow

### 1. Find the copy

- Translation files: `lang/pl/*.php` or `lang/pl.json` (Laravel), `locales/pl/*.json`, `messages/pl.json`, `*.po`, Tolgee exports.
- Hardcoded strings in components and email templates.
- Read enough existing copy to learn the product's register and tone before you change anything.

### 2. Settle the register

Decide with the user, or keep what the product already uses consistently:

| Register | Use for | Example |
| --- | --- | --- |
| Informal "Ty" | Most apps, shops, newsletters | "Zapisz zmiany", "Twoje zamówienie" |
| Formal "Pan / Pani" | Banking, law, medicine, government, older audiences | "Prosimy o potwierdzenie", "Pani zamówienie" |
| Plural "Państwo" | Formal text to an unknown reader, B2B | "Dziękujemy za Państwa zamówienie" |

Mixing them in one product is the most visible mistake. For formal text to an unknown reader, impersonal forms ("Prosimy o...", "Należy...") avoid choosing between Pan and Pani.

### 3. Review and fix

Go through the references in this order. Each lists the rules with right and wrong examples.

1. [references/grammar.md](references/grammar.md): vocative, gender, plurals, register, capitalized pronouns.
2. [references/wording.md](references/wording.md): buttons, errors, emails, calques and filler.
3. [references/typography.md](references/typography.md): spaces, quotes, dashes, numbers, money, dates, the 2026 spelling rules.
4. [references/i18n.md](references/i18n.md): ICU plural and select, vocative in code, Laravel and Tolgee.

### 4. Report

Group the changes by rule, not by file, with one before and after example per rule and the count of places changed. List separately what needs a decision from the user (register, tone, a term the product uses on purpose).

## Rules that matter most

1. Address a person by name in the vocative: "Cześć, Anno", "Dzień dobry, Panie Janie". Generate it with `@mscode-pl/vocative`, never with string tricks.
2. Never assume the reader's gender. Write "Jeśli to nie Ty", not "Jeśli to nie Ty prosiłeś". Use gendered forms only when the gender is known and passed to the template.
3. Plurals have three forms plus fractions: 1 produkt, 2 produkty, 5 produktów, 1,5 produktu. Use the plural API of the i18n library, never `count === 1 ? a : b`.
4. Sentence case in headings and buttons: "Ustawienia konta", not "Ustawienia Konta".
5. Numbers, money and dates come from `Intl` or the backend formatter for `pl-PL`: "1234,50 zł", "12 345,50 zł", "29 listopada 2026".
6. Keep Polish letters everywhere, also in subjects, slugs shown to users and SMS (an SMS with Polish letters holds 70 characters instead of 160, so shorten the text, do not strip the letters).
