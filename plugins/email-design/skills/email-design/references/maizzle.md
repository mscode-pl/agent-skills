# Maizzle

Maizzle builds HTML emails with Tailwind CSS and inlines the CSS at build time. You write the tables yourself, so every rule in [html.md](html.md) and [rendering.md](rendering.md) applies, with Tailwind classes instead of inline styles.

Maizzle's config and component syntax changed between major versions. Read the project's `package.json` for the `@maizzle/framework` version and follow the docs for that version at maizzle.com.

## Rules for this stack

- Put the tokens from [tokens.md](tokens.md) in the Tailwind theme, in `px` and hex. Check that the built HTML has no `rem` values. The official Maizzle starter uses a px-based Tailwind preset, custom configs may not.
- Layout utilities that do not work in email (`flex`, `grid`, `gap`, `absolute`) must not appear in templates. Use tables and padding utilities on cells.
- Keep CSS inlining and unused CSS removal on in the production build.
- Shared frame and blocks go into Maizzle layouts and components, not copied between templates.

## Build and lint

```bash
npx maizzle build production
npx -y @mscode-pl/email-lint <output folder from the production config> --format json
```
