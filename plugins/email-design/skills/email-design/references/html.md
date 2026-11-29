# Plain HTML and template engines

For hand-written templates in Blade, Twig, Jinja, Handlebars, Liquid, ERB or plain `.html`. You own every table, so follow [rendering.md](rendering.md) closely.

## Skeleton

Start every layout from this and add blocks from [blocks.md](blocks.md) into the content cell.

```html
<!doctype html>
<html lang="en" dir="ltr" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <!-- document head from rendering.md -->
</head>
<body style="margin:0;padding:0;background-color:#f4f4f5;">
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">Preview text goes here.&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f4f5;">
    <tr>
      <td align="center" style="padding:40px 12px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">
          <tr>
            <td style="padding:0 0 20px;"><!-- header --></td>
          </tr>
          <tr>
            <td style="padding:32px 28px;background-color:#ffffff;border:1px solid #e4e4e7;border-radius:12px;font-family:-apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
              <!-- content blocks -->
            </td>
          </tr>
          <tr>
            <td style="padding:24px 4px 0;"><!-- footer --></td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
```

- The hidden preview `div` holds the preview text, followed by spacer characters so body text does not leak into the preview.
- `width="600"` is what Outlook for Windows uses. `max-width` with `width:100%` is what makes it fluid elsewhere.
- Set `font-family` on the content cell and on text elements. Some clients do not inherit it from `<body>`.

## Template engines

- Keep the frame in one layout file (`@extends`, `{% extends %}`, partials) and blocks in partials or components.
- Escape every value by default (`{{ }}` in Blade, Twig, Jinja). Use the raw form only for trusted HTML.
- Loops and conditions in the engine. Do not leave empty rows when an optional value is missing: wrap the whole `<tr>` in the condition.
- Inline CSS before sending if templates use a `<style>` block or classes: use a build-time inliner (`juice` in Node, `tijsverkoyen/css-to-inline-styles` in PHP, which Laravel's Markdown mail also uses). Check the result with email-lint.

## Laravel mail components

Laravel's `x-mail::message` Markdown mail renders a default theme. To restyle it, publish the components (`php artisan vendor:publish --tag=laravel-mail`) and edit `resources/views/vendor/mail/html/themes/default.css`, which Laravel inlines. For a custom design beyond colors, propose laravel-react-email or hand-written Blade layouts instead, see [stacks.md](stacks.md).

## Lint

Render the template with sample data to a `.html` file first if it has engine syntax that changes the structure (loops, includes). Blade, Twig and Handlebars syntax alone is read as text by email-lint and does not cause false reports.

```bash
npx -y @mscode-pl/email-lint "emails/**/*.html" --format json
```
