# Dark mode

You do not control dark mode in most clients. Design so the email reads well in all three cases:

1. **No change**: the client shows your colors.
2. **Partial inversion**: the client darkens light backgrounds and lightens dark text, but keeps colors it considers dark already.
3. **Full inversion**: the client inverts almost every color, including ones already dark.

Which client does what depends on the platform and changes over time, so test on real devices. What the caniemail data says about the two standard controls:

| Control | Supported in | Not supported in |
| --- | --- | --- |
| `@media (prefers-color-scheme: dark)` | Apple Mail (macOS, iOS), Outlook for Mac, Outlook.com, Outlook iOS and Android, Samsung Email | Gmail (all), Outlook for Windows, Yahoo, Thunderbird |
| `<meta name="color-scheme">` | Apple Mail for macOS, Thunderbird. Gmail apps accept only the value `light only` | Most other clients |

## Rules

- **Design light first.** It is the case every client handles.
- **Avoid pure white on pure black.** A white card is fine, but `#ffffff` text on `#000000` inverts into harsh contrast. Use near-black text and dark grays from [tokens.md](tokens.md).
- **Logos**: a transparent PNG with dark artwork disappears on a dark background. Use a logo with its own background shape, or add a thin light outline or glow around dark artwork so it survives inversion.
- **Text in images** cannot be inverted with the rest. Avoid it, or put such images on their own solid background.
- **Do not rely on color alone.** Status pills keep their word ("Paid"), not only the dot color.
- **Borders over shadows.** Shadows vanish in dark mode and in Gmail. A 1px border keeps the card edge.

## Custom dark styles

Add them only for clients that support them, as an enhancement:

```html
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<style>
  @media (prefers-color-scheme: dark) {
    .bg-page { background-color: #0c0f16 !important; }
    .bg-card { background-color: #151922 !important; }
    .text-main { color: #e6e8ee !important; }
    .text-body { color: #c4c8d2 !important; }
    .logo-light { display: none !important; }
    .logo-dark { display: block !important; max-height: none !important; }
  }
  [data-ogsc] .text-main { color: #e6e8ee !important; }
  [data-ogsb] .bg-card { background-color: #151922 !important; }
</style>
```

- `!important` is needed to override the inline styles.
- Outlook.com and the Outlook apps add `data-ogsc` (text color) and `data-ogsb` (background) attributes when they show an email in dark mode. Selectors such as `[data-ogsc] .text-main` are the usual way to style that state.
- A dark logo swap needs both images in the markup, the dark one hidden by default (`display:none; max-height:0; overflow:hidden;` on a wrapper). Outlook for Windows does not hide a `display:none` image, so wrap it in `<!--[if !mso]><!-->` ... `<!--<![endif]-->`.
- In React Email put the `<style>` in `<Head>` and the class names on components with `className`. In MJML use `mj-style` and `css-class`.

## Dark brands

A dark email (dark design in light mode) is valid, but:

- `<meta name="color-scheme" content="dark">` does not lock it. Only Apple Mail for macOS and Thunderbird read the meta, and the Gmail apps accept only `light only`.
- The Gmail and Outlook apps can still recolor a dark email in dark mode, and some lighten dark backgrounds. Check that the button and the logo keep contrast in both states, with a test send to a phone in dark mode.
- Keep a light variant ready. See [tokens.md](tokens.md).
