# Badges

Badges answer three questions at a glance: is it maintained (tests), is it used (version, downloads) and will it run for me (runtime, license). Four or five is the right number. Every badge links to the page that proves it, except runtime badges, which link nowhere.

## Which ones

In this order:

1. **Version**, linked to the registry page.
2. **Downloads**, monthly, linked to the registry page. Skip it for a new package with almost none.
3. **Tests**, the CI workflow, linked to the workflow runs. Label it `tests` or `checks`.
4. **Runtime**: Node, PHP, Python or framework versions the project supports, with its icon.
5. **License**, linked to the `LICENSE` file.

A service or an app replaces version and downloads with what it runs on (Cloudflare Workers, Docker). A collection uses tests, stars and license.

## badges.mscode.pl

The badges in the generator examples come from [badges.mscode.pl](https://badges.mscode.pl). They match the banner style and have a light and a dark variant. shields.io works too: keep one service per README.

| Badge | Path |
| --- | --- |
| Static | `/badge/<label>/<message>/<color>`, e.g. `/badge/node/22+/339933?icon=nodejs` |
| npm | `/npm/v/<package>`, `/npm/dm/<package>`, `/npm/l/<package>` |
| Packagist | `/packagist/v/<vendor>/<package>`, `/packagist/dt/...`, `/packagist/l/...` |
| GitHub Actions | `/github/actions/<owner>/<repo>/<workflow file>?branch=<branch>&label=tests` |
| GitHub stars, license | `/github/stars/<owner>/<repo>`, `/github/license/<owner>/<repo>` |
| Tech icons row | `/icons?i=react,ts,laravel&theme=light` (or `dark`, `color`) |

In static badges `_` is a space and `__` an underscore. `?icon=` adds a logo, `?label=` replaces the label, `?theme=dark` gives the dark variant.

```html
<a href="https://www.npmjs.com/package/@scope/name"><img src="https://badges.mscode.pl/npm/v/@scope/name" alt="npm version"></a>
<a href="https://github.com/owner/repo/actions/workflows/ci.yml"><img src="https://badges.mscode.pl/github/actions/owner/repo/ci.yml?branch=main&label=tests" alt="Tests"></a>
<img src="https://badges.mscode.pl/badge/php/8.2_to_8.5/777BB4?icon=php" alt="PHP 8.2 to 8.5">
<a href="LICENSE"><img src="https://badges.mscode.pl/npm/l/@scope/name" alt="License"></a>
```

## Rules

- Every badge has `alt` text that reads as a sentence fragment ("npm version", "Tests").
- The workflow file and branch in the tests badge exist. A badge that says "no runs" is worse than none.
- No vanity badges: "made with love", "PRs welcome", views counters, code size.
- Runtime badges state the supported range from the manifest (`engines`, `require`), not the version on your machine.
