<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/banner-dark.svg">
    <img src=".github/banner-light.svg" alt="Agent Skills by MSCode: emails that render everywhere, copy that reads right" width="100%">
  </picture>
</p>

<p align="center">
  <a href="https://github.com/mscode-pl/agent-skills/actions/workflows/ci.yml"><img src="https://badges.mscode.pl/github/actions/mscode-pl/agent-skills/ci.yml?branch=master&label=checks" alt="Checks"></a>
  <a href="https://github.com/mscode-pl/agent-skills"><img src="https://badges.mscode.pl/github/stars/mscode-pl/agent-skills" alt="Stars"></a>
  <a href="LICENSE"><img src="https://badges.mscode.pl/badge/license/MIT/blue" alt="MIT license"></a>
</p>

<p align="center">
  Skills for Claude Code, Codex, Cursor and other agents that follow the <a href="https://agentskills.io">Agent Skills</a> format. Each skill is a folder of instructions and references the agent loads only when a task needs it.
</p>

## Skills

| Skill | What it does |
| --- | --- |
| [email-design](plugins/email-design) | Designs, builds and reworks HTML emails in React Email, laravel-react-email, MJML or plain HTML, then checks them with email-lint. Ships a React Email starter, see the [gallery](gallery). |
| [polish-copy](plugins/polish-copy) | Writes and reviews Polish UI, email and i18n copy: vocative greetings, gender-neutral wording, plurals, typography, formats and the 2026 spelling rules. |
| [readme-design](plugins/readme-design) | Writes and reworks project READMEs: a light and dark SVG banner with eight card types, badges, a structure per project type, and checked commands and links. |
| [email-lint](https://github.com/mscode-pl/email-lint) | Reviews email templates for Outlook, Gmail, Apple Mail and Yahoo support and proposes fixes in the source. Lives next to the linter. |
| [feed-lint](https://github.com/mscode-pl/feed-lint) | Checks Google Merchant and Ceneo product feeds, fixes the export code and builds new exports. Lives next to the linter. |

<p>
  <img src="gallery/order-placed.png" alt="Order confirmation built by the email-design starter" width="49%">
  <img src="gallery/verify-email.dark.png" alt="Email confirmation in dark mode" width="49%">
</p>

## Install

With the [skills CLI](https://github.com/vercel-labs/skills), for any supported agent:

```bash
npx skills add mscode-pl/agent-skills --skill email-design
npx skills add mscode-pl/agent-skills --skill polish-copy
npx skills add mscode-pl/agent-skills --skill readme-design
npx skills add mscode-pl/email-lint
npx skills add mscode-pl/feed-lint
```

As Claude Code plugins, one per skill:

```
/plugin marketplace add mscode-pl/agent-skills
/plugin install email-design@mscode-skills
/plugin install polish-copy@mscode-skills
/plugin install readme-design@mscode-skills
/plugin install email-lint@mscode-skills
/plugin install feed-lint@mscode-skills
```

The email-lint and feed-lint plugins also start their MCP servers.

## Skills in other MSCode repos

email-lint and feed-lint keep their skills in their own repos, so a skill changes together with the rules it explains. The marketplace above points to those repos, and nothing is copied here.

## Layout

```
.claude-plugin/marketplace.json     the mscode-skills marketplace
plugins/<plugin>/
  .claude-plugin/plugin.json
  README.md
  skills/<skill>/SKILL.md           the skill, with references/ and assets/ next to it
```

`pnpm validate` checks every manifest and skill against the [Agent Skills specification](https://agentskills.io/specification) and the plugin marketplace rules. `pnpm test` runs the checks on fixtures. `pnpm typecheck` and `pnpm gallery` type-check the starter templates, render them and fail on any must-fix email-lint finding.

## License

[MIT](LICENSE)

<p align="center">
  <a href="https://mscode.pl">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/mscode-logo-white.svg">
      <img src=".github/mscode-logo-black.svg" alt="MSCode" height="28">
    </picture>
  </a>
</p>

<p align="center">
  Built and maintained by <a href="https://mscode.pl">MSCode</a>, a Polish software house that makes websites and web and mobile apps.
</p>
