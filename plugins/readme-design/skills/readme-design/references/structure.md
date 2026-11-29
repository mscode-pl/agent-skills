# Structure

Every README has the same top block and footer. The sections between them depend on the project type.

## Top block

```html
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/banner-dark.svg">
    <img src=".github/banner-light.svg" alt="feed-lint: catch product feed errors before Google does" width="100%">
  </picture>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@scope/name"><img src="https://badges.mscode.pl/npm/v/@scope/name" alt="npm version"></a>
  <!-- three or four more, see badges.md -->
</p>

<p align="center">
  One paragraph: what it is, the problem it removes, what makes it different.
</p>

<p align="center">
  <a href="#try-it">Try it</a> · <a href="#options">Options</a> · <a href="#use-it-in-ci">CI</a>
</p>
```

- The banner `alt` is the name and the tagline, so the page still says what the project is when images are off.
- The intro is plain text, three to five sentences, with the one fact that makes the project worth trying (a supported format, a speed you measured, a dependency it removes). Two short lines with a `<br>` work for a library whose one-liner says it all.
- The nav row links five to seven sections, separated by ` · `. Link the sections people come back for, not every heading.
- A `---` line under the nav row is optional. Use it when the first section starts with a table or a long code block.

## Footer

```markdown
## License

MIT

---

<p align="center">
  <a href="https://example.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/logo-white.svg">
      <img src=".github/logo-black.svg" alt="Brand" height="28">
    </picture>
  </a>
</p>

<p align="center">
  Built and maintained by <a href="https://example.com">Brand</a>, one sentence about who that is.
</p>

<p align="center">
  <a href="https://example.com">example.com</a> · <a href="https://github.com/owner">More packages</a> · <a href="https://github.com/owner/repo/issues">Report an issue</a>
</p>
```

The logo footer only when the project belongs to a company or a person with other projects. A solo side project ends at License.

## Sections by project type

| Type | Sections, in order |
| --- | --- |
| **CLI tool** | Try it (one command and its real output) · Why · What it checks or does (table) · Use it in CI · Options · Use it from code · Use it from an AI agent (MCP, skill) · What it does not do · Contributing · License |
| **Library** | Install · Usage per runtime or framework (one section each) · How it works · Supported (languages, versions, platforms) · Development · License |
| **Framework package** (Laravel, Next.js, Django) | How it works (short, with the flow) · Installation (numbered steps) · Quick start (one complete example, end to end) · Feature sections · Commands · Configuration · Requirements · License |
| **App or service** | Screenshot or demo link · Features (table) · Quick start (run it locally) · Configuration (env vars table) · Deploy · Run it yourself · License |
| **Collection** (monorepo, plugin marketplace, skill set) | Table of items with one line each · Install (one block per channel) · Items in other repos · Layout (folder tree) · License |
| **Organization profile** (`.github/profile/README.md`) | Banner with the collection card · One paragraph about who you are · Table of projects grouped by topic, with a badge each · Links (site, contact) |

## Copy

- **Intro**: start with the subject and the verb: "feed-lint checks Google Merchant and Ceneo XML product feeds before you upload them." Not "A tool for..." or "Welcome to...".
- **Why**: two short paragraphs. The problem as the reader meets it, then how this project removes it. Name the alternative fairly when there is a well-known one.
- **First command**: the shortest way to see it work, with `npx`, `pipx run` or a one-file example. Put real output under it in a plain code block, shortened to 10 to 15 lines.
- **Feature tables**: two columns, the feature in bold and one or two sentences of detail. Six to eight rows.
- **Options**: a table of flag, default and effect. Generate it from `--help` when you can, so it stays true.
- **What it does not do**: a short list of real limits. It saves the reader a test and earns trust.
- **Contributing**: the three commands to install, test and run locally, and where a new rule or feature goes.
- Headings in sentence case. Code, file names, flags and package names in backticks.
