---
name: readme-design
description: Write or rework a project README so it reads well on GitHub and npm - a light and dark banner drawn as SVG paths, badges, a centered intro, a working first command, sections in the order a newcomer needs them, and a footer. Picks the structure by project type (CLI, library, framework package, app or service, collection or organization profile), fills it with facts from the repository and renders the banner with the bundled generator. Use when the user asks for a new README, a better or more professional README, a banner or badges for a repo, or a profile README for a GitHub organization.
license: MIT
---

# readme-design

A README is read in this order: the banner and one sentence decide whether someone stays, the first command decides whether they try it, and the rest is looked up later. Your job is to build that path from facts in the repository, in a consistent visual style, and to check that every command and link in it works.

## Workflow

### 1. Collect the facts

Read before you write. Nothing in the README is invented.

- **What it is**: the package manifest (`package.json`, `composer.json`, `pyproject.toml`, `Cargo.toml`), the entry points, the CLI help (`--help`), the existing README and docs.
- **How it is installed and run**: the package name, the registry, the runtime versions (`engines`, `require.php`), the binaries.
- **Proof**: example files, tests, benchmarks or numbers already written down somewhere, screenshots. A number goes into the README only with its source.
- **Around it**: the license file, CI workflows (for the tests badge), the issue tracker, a changelog, related repos by the same owner.
- **Brand**: the logo file (SVG), the accent color from the project's CSS or design tokens. No brand: the generator's defaults.

### 2. Pick the structure

Find the project type in [references/structure.md](references/structure.md) and follow its section list. Keep the shared top block and footer from that file for every type.

When the repo already has a README, keep its facts, examples and links that still work. Change the order and the wording, not the content, unless something is wrong. List what you removed and why.

### 3. Write

- Follow the copy rules in [references/structure.md](references/structure.md): the intro paragraph, headings, the first command, tables, the "what it does not do" section.
- Run every command you put in the README, or take it from a test or CI step that runs it. Paste real output, shortened, never made up.
- Badges: pick them with [references/badges.md](references/badges.md). Four or five, never more than six.

### 4. Banner

- Pick a card type with [references/banners.md](references/banners.md). It shows the one thing that explains the project fastest: a command, a call, a before and after.
- Write a spec file for [assets/banner/banner.mjs](assets/banner/banner.mjs). The examples in [assets/banner/examples/](assets/banner/examples/) cover every card type.
- Render it:

  ```bash
  npm install --no-save opentype.js@2.0.0
  node <skill>/assets/banner/banner.mjs banner.json .github
  ```

  The script writes `.github/banner-light.svg` and `.github/banner-dark.svg`. Install opentype.js in a scratch folder if the project should not get it, and delete the spec afterwards unless the user wants to keep it next to the banners.
- Look at both files once (open them in a browser or screenshot them). Text that runs past the card or the left column means the spec is too long: shorten the text instead of shrinking it further.

### 5. Check

- Every relative link and image path exists. Every `#anchor` in the nav row matches a heading (GitHub lowercases it, drops punctuation and turns spaces into `-`).
- Every badge URL returns an image, and the tests badge points at a workflow file that exists.
- Every command runs as written from a clean checkout.
- The banner `alt` text says what the project is, and the two SVGs differ only in colors.
- No placeholder is left: `TODO`, `your-name`, example.com links that should be real.

### 6. Report

- The files created or changed.
- The structure and banner card chosen, in one line each.
- What you could not verify (a command that needs credentials, a number without a source) and left out or marked for the user.

## Rules

1. Facts only. Numbers, supported versions and features come from the repository. When a fact is missing, ask or leave it out.
2. The first code block on the page is a command the reader can run now.
3. One intro paragraph, centered, three to five sentences: what it is, the problem it removes, what makes it different.
4. Headings are what the reader wants to do ("Use it in CI", "Options"), not what the code is ("Architecture").
5. Short sentences, active voice, no marketing words ("blazing", "seamless", "powerful", "simply"). No emoji in headings.
6. Images get `alt` text. Banners use `<picture>` with a light and a dark source.
7. Keep the README one page. Reference material that is longer than a screen moves to `docs/` with a link.
