# Email stacks

## Detect

Check these in order. A project can use more than one. Then ask which one new emails should use.

| Signal | Stack | Reference |
| --- | --- | --- |
| `react-email` or `@react-email/components` in `package.json`, `.tsx` files importing `Html`, `Body`, `Container` | React Email | [react-email.md](react-email.md) |
| `mscode-pl/laravel-react-email` in `composer.json`, templates in `resources/react-email/` | laravel-react-email | [laravel-react-email.md](laravel-react-email.md) |
| `mjml` in `package.json`, `.mjml` files, `<mjml>` root tag | MJML | [mjml.md](mjml.md) |
| `@maizzle/framework` in `package.json`, a `config.production.js` with a `build` key | Maizzle | [maizzle.md](maizzle.md) |
| Laravel Mailables with `markdown:` or `view:` pointing at Blade files in `resources/views/emails` or `vendor/mail` | Blade (Laravel mail components or hand-written) | [html.md](html.md) |
| `.html` or `.hbs`, `.twig`, `.liquid`, `.ejs` templates sent by a mailer | Plain HTML with a template engine | [html.md](html.md) |
| HTML built in code: template literals, string concatenation, `sprintf` | HTML from strings | [migration.md](migration.md) |

## Judge

| Stack | Keep when | Weak when |
| --- | --- | --- |
| React Email | Almost always. Components, preview server, TypeScript props, plain-text render. | Templates ignore the components and use `<div>` with flex or grid, or use Tailwind with `rem` units. |
| laravel-react-email | Laravel project with Node available at build time. | Templates compute values at build time that must change per send (dates, years, totals). See [laravel-react-email.md](laravel-react-email.md). |
| MJML | Any backend, teams that want a small markup language. Output is solid in Outlook. | Hand-edited generated HTML, or MJML compiled at send time on every request without caching. |
| Maizzle | Teams that know Tailwind and want full control of the HTML. | Templates use flex or grid utilities, or the build does not inline CSS. |
| Laravel mail components (`x-mail::message`) | Simple notifications where the default look is acceptable. | The brand needs a custom design: the default theme is hard to restyle well. |
| Plain HTML templates | One or two emails, or a template engine the team already knows, written with tables and inline styles. | `<div>` layout, a CSS framework (Bootstrap, Tailwind CDN), external stylesheets, styles only in `<style>`. |
| HTML from strings | Never for more than a one-line notice. | Always: no preview, no escaping by default, no reuse, hard to review. |

When a stack is weak, report the concrete problems (with file and line), then propose the fix: keep the stack and correct the templates, or migrate. Give the cost in templates and hours.

## Propose a stack for a new project

| Project | Propose | Why |
| --- | --- | --- |
| Node, TypeScript, Next.js, Remix, Astro, NestJS | React Email (`react-email` package) | Typed props, components, preview server, `render()` for HTML and plain text. |
| Laravel with Node in the build | laravel-react-email | React Email components, Blade fills the data at send time, a Mailable per template. |
| Laravel without Node on the server | MJML compiled on a developer machine or in CI, with the HTML committed as Blade views. Or Blade with hand-written tables | MJML needs Node to compile, not to send. With no Node anywhere, hand-written Blade is the option. |
| Python, Go, Ruby, Java, .NET | MJML compiled to HTML at build time, filled by the language's template engine | MJML output is reliable, the backend only does variable substitution. |
| Team that already writes Tailwind and wants raw HTML | Maizzle | Tailwind classes, inlined at build, full control of the markup. |

Say it in two or three sentences and wait for a yes before you install anything.
