# Banners

The banner is 1280 x 420, in a light and a dark version. On the left: logo, title (with an optional accent word), one tagline and up to three chips. On the right: one card that shows the project working. Everything is drawn as SVG paths by [assets/banner/banner.mjs](../assets/banner/banner.mjs), so GitHub, npm and Packagist show the same letters without loading fonts.

## Picking the card

| Card | `type` | For | Shows |
| --- | --- | --- | --- |
| Terminal | `terminal` | CLI tools, installers | One command and its real output, a divider, the summary line |
| Code | `code` | Libraries, SDKs | Three to six calls with the result as a comment on the right |
| Transform | `transform` | Linters, compilers, converters, build steps | An input file, the tool as a label on the arrow, the output |
| Before and after | `diff` | Formatters, codemods, migrations, fixers | One removed and one added line, then up to three notes on what changed |
| Flow | `flow` | Services, APIs, pipelines | Three steps (request, what happens, result) with labels on the arrows |
| Collection | `collection` | Monorepos, marketplaces, organization profiles | Up to six tiles with a name and one line, one of them highlighted |
| App | `app` | Apps, dashboards, admin panels, starter kits | A browser window with a URL, a side menu, three stats and four rows |
| Preview | `preview` | Projects whose output is an image (badges, icons, charts) | Real images from a URL, in rows |

When two fit, take the one closer to the first command in the README. The banner and the "Try it" block should tell the same story.

## Content

- **Title**: the project name as people type it. `titleAccent` colors a second word (`Email` + `Lint`). The title shrinks to fit 600px; past about 18 characters, shorten it.
- **Tagline**: one sentence, under 55 characters, the benefit and not the category ("Catch product feed errors before Google does.", not "A product feed linter.").
- **Chips**: up to three facts a reader filters by: platforms, formats, runtimes ("Node 22+", "Ceneo", "CLI + MCP").
- **Card text**: real commands, real API calls and real output from the README. Lines up to about 52 monospace characters; the card does not wrap.
- No version numbers in the banner, so it does not go stale with every release.

## Spec

```json
{
  "logo": { "svg": "../logo.svg" },
  "accent": "#1a5bb5",
  "accentDark": "#5b93e6",
  "title": "Email",
  "titleAccent": "Lint",
  "tagline": "Find what Outlook will break before you hit send.",
  "chips": ["Node 22+", "Any HTML"],
  "card": { "type": "transform", "...": "see the examples" }
}
```

- `logo`: `{ "svg": "<path>" }` for a logo file with a `viewBox` (relative to the spec), `{ "text": "Brand" }` for a word mark, or leave it out.
- `accent` and `accentDark`: the brand color for each theme. The dark one is usually lighter. Both default to blue.
- Card lines are a string, or an array of strings and `[role, text]` pairs. Roles: `ink`, `muted`, `accent`, `key`, `string`, `error`, `warning`, `ok`, `comment`. In `terminal` and `code` cards, `"---"` draws a divider and `{ "left": ..., "right": ... }` puts text on the right edge.
- The `preview` card fetches its images from `badgesUrl` (default `https://badges.mscode.pl`), so it needs network access.
- Each card type has a full spec in [assets/banner/examples/](../assets/banner/examples/).

## Checks

- Look at both SVGs. Text must stay inside the card and the left column.
- Colors: the accent on the light background and the text on the dark one must stay readable. A light brand color (yellow, light green) needs a darker `accent` for the light theme.
- The SVG stays under about 200 KB. Long cards with many glyphs grow it; trim lines first.
