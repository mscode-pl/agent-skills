# Grammar

## Vocative (wołacz)

Polish addresses people in the vocative case. The nominative in a greeting reads as careless.

| Wrong | Right |
| --- | --- |
| Cześć Anna | Cześć, Anno |
| Witaj Mateusz | Witaj, Mateuszu |
| Dzień dobry Pani Anna | Dzień dobry, Pani Anno |
| Szanowny Panie Jan | Szanowny Panie Janie |

- The vocative is set off with a comma: "Cześć, Anno", "Dziękujemy, Marku". Many brands drop the comma after "Cześć". If the product already does that everywhere, keep it consistent, but do not drop it in new formal copy.
- After a greeting that ends with a comma, the next sentence starts with a lowercase letter. After an exclamation mark, with a capital. Formal email ends the greeting with a comma.
- Formal address: "Pani Anno", "Panie Janie", or "Szanowna Pani", "Szanowny Panie" without a name. Surnames are not put in the vocative, and the vocative library does not inflect them. In written copy prefer the first name or no name to "Panie Kowalski".
- Generate the vocative in code with `@mscode-pl/vocative` (npm) or `mscode-pl/vocative` (Composer). See [i18n.md](i18n.md). It handles names from sign-in providers ("Kasia9632" gives "Kasiu") and returns an empty string when nothing usable is left, so fall back to "Cześć!" or "Dzień dobry,".
- Never build the vocative with a suffix rule in the template (`name + 'o'`). Polish has dozens of patterns: Paweł, Pawle; Marek, Marku; Piotr, Piotrze; Tomasz, Tomaszu.

## Gender

Polish verbs in the past tense, conditionals and many adjectives show gender. When the reader's gender is unknown, rephrase.

| Gendered | Neutral |
| --- | --- |
| Jeśli to nie Ty prosiłeś o zmianę hasła | Jeśli to nie Ty, zignoruj tę wiadomość |
| Zalogowałeś się z nowego urządzenia | Nowe logowanie na Twoje konto / Zalogowano z nowego urządzenia |
| Czy jesteś pewny? | Na pewno? / Czy na pewno chcesz usunąć...? |
| Zostałeś zaproszony do zespołu | Masz zaproszenie do zespołu |
| Drogi Kliencie | Dzień dobry, / Witaj, |
| Byłbyś zainteresowany? | Chcesz dowiedzieć się więcej? |
| Jesteś zalogowany jako | Konto: anna@example.com |

Techniques, in order of preference: present tense ("Masz", "Zapraszamy"), impersonal "-no/-to" forms ("Zapisano", "Wysłano"), a noun ("Prośba o zmianę hasła"), passive with "Twoje" ("Twoje hasło zostało zmienione").

Avoid slash forms ("zrobiłeś/aś", "Drogi/a"). They are hard to read and look unfinished. When the gender is known (a profile field, or `gender()` from vocative returns `m` or `f`), gendered forms are fine through an ICU `select`, see [i18n.md](i18n.md). `gender()` returns `null` for names used by both sexes: use the neutral copy then.

## Plurals

Polish has three plural forms for whole numbers, and a fourth for fractions.

| Number | Form | Example |
| --- | --- | --- |
| 1 | one | 1 produkt |
| 2 to 4, 22 to 24, 32 to 34 ... (not 12 to 14) | few | 2 produkty, 23 produkty |
| 0, 5 to 21, 25 to 31 ..., 12 to 14 | many | 0 produktów, 5 produktów, 12 produktów |
| 1,5 and other fractions | other | 1,5 produktu |

- `count === 1 ? 'produkt' : 'produkty'` is always wrong for some numbers. Use the plural support of the i18n library, see [i18n.md](i18n.md).
- Zero often reads better as a sentence: "Brak produktów", "Nie masz jeszcze zamówień".
- Do not write "produkt(y)" or "produkt/ów".

## Register and capitalized pronouns

- In letters and emails to one person, "Ty", "Twój", "Ciebie", "Ci", "Cię" (and "Wy", "Wasz" to a group) are capitalized as a sign of respect. In UI and advertising text capitalizing is allowed but not required. Pick one style per product and keep it.
- First-person pronouns ("my", "nasz", "nam") are never capitalized.
- "Pan", "Pani", "Państwo" in direct address are capitalized in letters and emails: "Dziękujemy za Pani zamówienie".
- Do not switch between "Ty" and "Państwo" inside one flow (sign-up "Ty", confirmation email "Państwo").
