// Renders every template with its PreviewProps through renderEmail(), so the output matches what is sent.
// `email export` renders templates without props and skips the Outlook head markup.
// Usage: npx tsx emails/_components/export.tsx [emails folder] [output folder]
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createElement, type ComponentType } from "react";

import { renderEmail } from "./render";

type Template = ComponentType<object> & { PreviewProps?: object };

const dir = resolve(process.argv[2] ?? join(import.meta.dirname, ".."));
const out = resolve(process.argv[3] ?? ".email-lint-out");
mkdirSync(out, { recursive: true });

const files = readdirSync(dir).filter((file) => /\.(tsx|jsx)$/.test(file));
let failed = 0;

for (const file of files) {
  const name = basename(file).replace(/\.(tsx|jsx)$/, "");
  const module = await import(pathToFileURL(join(dir, file)).href);
  const Email: Template | undefined = module.default;
  if (!Email) continue;
  if (!Email.PreviewProps) {
    console.error(`${file}: no PreviewProps, skipped`);
    failed++;
    continue;
  }
  const { html, text } = await renderEmail(createElement(Email, Email.PreviewProps));
  writeFileSync(join(out, `${name}.html`), html);
  writeFileSync(join(out, `${name}.txt`), text);
}

console.log(`${files.length - failed} templates rendered to ${out}`);
if (failed > 0) process.exit(1);
