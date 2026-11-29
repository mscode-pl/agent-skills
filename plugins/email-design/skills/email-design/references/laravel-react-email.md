# laravel-react-email

[mscode-pl/laravel-react-email](https://github.com/mscode-pl/laravel-react-email) compiles React Email templates to Blade views at build time. Blade fills the real data at send time. Everything in [react-email.md](react-email.md) about components and styling applies. This file covers what is different.

## How it works

```
resources/react-email/welcome-email.tsx                 you write
php artisan react-email:build                           renders each template once
resources/views/react-email/welcome-email.blade.php     HTML view
resources/views/react-email/welcome-email-text.blade.php  plain-text view, built automatically
app/Mail/WelcomeEmail.php extends ReactMailable         picks both views from the class name
```

Templates are rendered **once, at build time**, with placeholder props. Anything the template computes is computed at build time and frozen into the Blade view.

The starter in [../assets/react-email/](../assets/react-email/) is built for a single product with a known locale. Adapt it for this stack:

- **Copy**: its templates index copy by `locale`. Take translated strings as props instead, see Locales below.
- **Brand**: `brand` in `theme.ts` is a constant. A multi-tenant app (every shop or workspace has its own name and logo) passes the brand as props (`'$$shop.name$$'`, `'$$shop.logo$$'`) and wraps the logo in `BladeIf`. The text mark takes the first letter of the name, which is a placeholder at build time: use the logo, or the name without the mark.
- **Lists**: blocks that `.map()` over a list built inside the template (Facts rows) work. Lists that come from a prop (order lines) need `BladeForEach`, or a check that the build turned the `.map()` into `@foreach`.
- **Head**: there is no hook after render, so `renderEmail()` does not run. Leave out the Outlook DPI fix (it only matters for scaled displays in Outlook for Windows), or render the whole `<head>` yourself with `dangerouslySetInnerHTML` and put the MSO block in that string.
- `_components/` works as a shared folder here too: subfolders of `resources/react-email` are not templates.

## Variables

| In the template | In the Blade view |
| --- | --- |
| Prop default `'$$name$$'`, used as `{name}` or written as `$$name$$` in text | `{{ $name }}` |
| `'$$user.email$$'` | `{{ $user['email'] }}` |
| `blade.number('total')` with `{total.toFixed(2)}` | `{{ $total }}` |
| `blade.raw('content')` | `{!! $content !!}`, only for trusted HTML |
| `<BladeIf condition="fee > 0">` with `BladeElseIf`, `BladeElse` | `@if($fee > 0)` ... |
| `<BladeForEach items="order.items" as="item">` | `@foreach($order['items'] as $item)` |
| `<BladeForElse items="rows">` with `<BladeEmpty>` | `@forelse` ... `@empty` |
| `<BladeComponent name="mail::button">` with `<BladeSlot>` | `<x-mail::button>` |

Helpers and components are imported from `@mscode-pl/laravel-react-email`.

## Rules for this stack

- **Nothing per-send in JavaScript.** `new Date()`, `getFullYear()`, `Intl` formatting, `toLocaleString()`, string math on amounts: all run at build time and freeze. Pass the value from the Mailable instead (`'$$year$$'`, a formatted `'$$total$$'`), or leave the year out of the footer.
- **Format in PHP.** Amounts, dates and plural forms are formatted in the Mailable (for example `Number::currency($total, 'PLN', 'pl')`, Carbon `translatedFormat`) and passed as strings. `.toFixed(2)` only shapes the placeholder.
- **Conditions in Blade.** Optional parts (logo, discount row, note) go in `BladeIf`, not in a JavaScript `&&`. JavaScript conditions see the placeholder, which is always truthy, so the part is always rendered or never.
- **Loops in Blade.** `.map()` on a placeholder prop or a `blade.array()` prop compiles to `@foreach` with a fixed `$item`. For named or nested loops use `BladeForEach` with `as`, and `BladeForElse` for an empty state. `.filter()`, `.sort()` and `.slice()` cannot run per send: do them in the Mailable.
- **URLs from Laravel.** Build links with `route()` or `url()` in the Mailable and pass them whole. Do not concatenate query strings in the template: values are not URL-encoded there.
- **Locales.** At build time `locale` is the placeholder `'$$locale$$'`, so `copy[locale]` is `undefined` and the build crashes. Do not index copy by a placeholder. Either pass each translated string as a prop (`'$$heading$$'`, filled with `__()` in the Mailable), or render every locale's copy inside `<BladeIf condition="locale === 'pl'">` branches. The first keeps translations in Laravel's `lang/` files, which is usually what a Laravel project wants. Check which pattern the project already uses.
- **Shared components** go in a subfolder (`resources/react-email/components/Layout.tsx`). A change there rebuilds every template.

## Commands

```bash
php artisan make:react-email OrderShipped    # Mailable and TSX template
php artisan react-email:build                # build changed templates, non-zero exit on failure
php artisan react-email:build --force        # rebuild all
php artisan react-email:dev                  # preview server on localhost:3000
```

In the `local` environment a template is rebuilt automatically when its view is missing or older than the `.tsx` file.

## Lint

```bash
php artisan react-email:build
npx -y @mscode-pl/email-lint "resources/views/react-email/**/*.blade.php" --format json
```

Blade syntax is read as text and does not cause false reports.
