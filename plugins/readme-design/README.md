# readme-design

Write or rework a README that reads well on GitHub, npm and Packagist.

The skill reads the repository first: the package manifest, the CLI help, the examples, the CI workflows and the existing README. Then it picks a structure for the project type (CLI tool, library, framework package, app or service, collection or organization profile), writes the page from those facts, adds four or five badges that link to their proof, and draws a banner in a light and a dark version. Every command it puts in the README is run, and every link and anchor is checked.

The banner generator in [skills/readme-design/assets/banner](skills/readme-design/assets/banner) turns a small JSON spec into two SVG files with the text drawn as paths, so the banner looks the same on every machine. It has eight card types: terminal, code, transform, before and after, flow, collection, app and preview. Your logo and brand color replace the defaults.

```bash
npx skills add mscode-pl/agent-skills --skill readme-design
```

In Claude Code:

```
/plugin marketplace add mscode-pl/agent-skills
/plugin install readme-design@mscode-skills
```

The skill is in [skills/readme-design/SKILL.md](skills/readme-design/SKILL.md). The fonts are Plus Jakarta Sans and JetBrains Mono under the SIL Open Font License, see [assets/banner/fonts](skills/readme-design/assets/banner/fonts).
