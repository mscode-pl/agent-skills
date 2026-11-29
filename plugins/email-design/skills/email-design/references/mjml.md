# MJML

MJML compiles a small markup language to table-based HTML that already handles most Outlook issues. The output is filled with data by the backend's template engine, or MJML runs at build time in Node.

## Structure

```
emails/
  partials/
    head.mjml          mj-attributes (the theme), mj-style, fonts
    header.mjml
    footer.mjml
  order-placed.mjml    one file per template, includes the partials
```

```xml
<mjml lang="en">
  <mj-head>
    <mj-title>Your order is confirmed</mj-title>
    <mj-preview>2 items, 189,00 zł, arriving Tuesday</mj-preview>
    <mj-include path="./partials/head.mjml" />
  </mj-head>
  <mj-body background-color="#f4f4f5" width="600px">
    <mj-include path="./partials/header.mjml" />
    <mj-wrapper background-color="#ffffff" border="1px solid #e4e4e7" border-radius="12px" padding="32px 28px">
      <mj-section padding="0">
        <mj-column>
          <mj-text mj-class="heading">Your order is confirmed</mj-text>
          <mj-text>...</mj-text>
          <mj-button href="{{ order_url }}">View order</mj-button>
        </mj-column>
      </mj-section>
    </mj-wrapper>
    <mj-include path="./partials/footer.mjml" />
  </mj-body>
</mjml>
```

## Theme

Put tokens in `mj-attributes` so templates stay short:

```xml
<mj-attributes>
  <mj-all font-family="-apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" />
  <mj-text font-size="15px" line-height="24px" color="#3f3f46" padding="0 0 16px" />
  <mj-button background-color="#18181b" color="#ffffff" font-size="15px" font-weight="600" border-radius="8px" inner-padding="12px 24px" align="left" />
  <mj-class name="heading" font-size="24px" line-height="30px" font-weight="600" color="#18181b" />
</mj-attributes>
```

## Rules for this stack

- Columns stack on mobile by default. Use `mj-group` to keep columns side by side on phones.
- Template variables (`{{ name }}`, `{% if %}`) pass through MJML as text. Keep control flow outside attributes where the MJML validator could reject it, or use `mj-raw` for blocks of template engine syntax.
- `mj-style inline="inline"` inlines its CSS. Without `inline`, the style stays in `<head>` and only works in clients that keep it.
- Compile at build time and commit or cache the HTML. Compiling on every send wastes CPU and hides errors until runtime.

## Build and lint

```bash
mkdir -p .email-lint-out
npx mjml "emails/*.mjml" -o .email-lint-out/
npx -y @mscode-pl/email-lint .email-lint-out --format json
```

With several input files, `-o` must be an existing folder, hence the `mkdir`. Use `--config.validationLevel=strict` in CI so invalid MJML fails the build. Delete `.email-lint-out` after the review.
