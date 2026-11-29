# Migrating existing emails

Use this when the user agreed to move emails to a new stack or to rebuild them in a new design. Never start a migration without that agreement.

## 1. Inventory

List every template with:

- file path and where it is sent from (class, job, controller)
- the variables it receives, with their types, including optional ones and loops
- conditional parts (`@if`, `{% if %}`, ternaries in string building)
- subject, sender and locale handling
- whether a plain-text part exists

Show the inventory to the user before writing code. It is also the test plan.

## 2. Build the shared parts first

Theme (tokens), layout (frame) and blocks, in the new stack. Then migrate the most used or most complex template first. It exercises most blocks and reveals missing ones early.

## 3. Keep the contract

The code that sends the email should change as little as possible:

- Same variable names and shapes, or one adapter function per template that maps old data to new props.
- Same subject and sender, unless the user asked for new copy.
- Escaping: values that were escaped stay escaped. Raw HTML stays raw only where it was trusted before (CMS content), and is marked as such (`blade.raw` in laravel-react-email, `dangerouslySetInnerHTML` in React Email).

## 4. Check parity

For each template, render the old and the new version with the same data, including:

- all optional fields empty
- the longest realistic values (names, product titles, addresses)
- loops with zero, one and many items
- every locale

Compare the content, not the pixels: every value, link and condition from the old email must appear in the new one. Lint the new version with email-lint.

## 5. Switch and clean up

- Switch one template at a time, or behind a flag if the project has one.
- Remove the old templates only after the new ones are sent in production, and only with the user's agreement.

## From specific stacks

| From | Notes |
| --- | --- |
| HTML built from strings | Every interpolated value was probably unescaped. Escape by default in the new stack and check each value that contained HTML on purpose. |
| Laravel `x-mail::message` Markdown mail | Variables come from the Mailable's public properties or `with()`. laravel-react-email keeps the Mailable, change it to extend `ReactMailable`. |
| `@react-email/components` (older React Email) | The current package is `react-email`, which exports the components and `render`. Imports change, components keep their props. Check the project's version before switching. |
| MJML or Maizzle to React Email | The structure maps closely: `mj-section` to `Section`, `mj-column` to `Column`, `mj-button` to `Button`. Move shared `mj-attributes` into the theme and layout components. |
| Hand-written table HTML | Keep the table structure the new stack generates, do not copy the old tables in by hand. |
