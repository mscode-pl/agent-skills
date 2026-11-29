# polish-copy

Write and review Polish copy in apps, emails, notifications and translation files.

The skill fixes what makes Polish UI text sound translated: greetings in the nominative instead of the vocative ("Cześć Anna" instead of "Cześć, Anno"), past tense that assumes a man is reading, broken plurals ("5 produkty"), English title case, straight quotes, hand-built number and date formats, and calques such as "Pomyślnie zapisano". It knows the spelling changes in force since 1 January 2026, and it uses [vocative](https://github.com/mscode-pl/vocative) to address people by name in JavaScript and PHP.

```bash
npx skills add mscode-pl/agent-skills --skill polish-copy
```

In Claude Code:

```
/plugin marketplace add mscode-pl/agent-skills
/plugin install polish-copy@mscode-skills
```

The skill is in [skills/polish-copy/SKILL.md](skills/polish-copy/SKILL.md).
