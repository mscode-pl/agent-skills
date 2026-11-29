import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import type { ComponentType } from "react";
import { createElement } from "react";
import { lint } from "@mscode-pl/email-lint";

import { renderEmail } from "../plugins/email-design/skills/email-design/assets/react-email/_components/render";
import CommentReply from "../plugins/email-design/skills/email-design/assets/react-email/comment-reply";
import OrderPlaced from "../plugins/email-design/skills/email-design/assets/react-email/order-placed";
import SignInCode from "../plugins/email-design/skills/email-design/assets/react-email/sign-in-code";
import VerifyEmail from "../plugins/email-design/skills/email-design/assets/react-email/verify-email";
import WeeklyDigest from "../plugins/email-design/skills/email-design/assets/react-email/weekly-digest";
import Welcome from "../plugins/email-design/skills/email-design/assets/react-email/welcome";
import type { Frame } from "../plugins/email-design/skills/email-design/assets/react-email/_components/theme";

// The skill documents these as acceptable degradation, see SKILL.md step 6.
const ACCEPTED = new Set([
  "html-meta-color-scheme",
  "css-at-media-prefers-color-scheme",
  "css-selector-attribute",
  "css-max-height",
  "css-overflow",
  "css-display-none",
  "css-border-radius",
  "css-word-break",
  "css-white-space",
  "css-opacity",
  "css-text-decoration-line",
  "html-target",
  "css-outline",
]);

const GMAIL_CLIP_BYTES = 102 * 1024;

type Template = { name: string; component: ComponentType<any> & { PreviewProps: object } };

const templates: Template[] = [
  { name: "verify-email", component: VerifyEmail },
  { name: "sign-in-code", component: SignInCode },
  { name: "order-placed", component: OrderPlaced },
  { name: "comment-reply", component: CommentReply },
  { name: "welcome", component: Welcome },
  { name: "weekly-digest", component: WeeklyDigest },
];

const frames: Frame[] = ["card", "letter", "band"];

type Shot = { file: string; html: string; dark?: boolean; mobile?: boolean };

const root = resolve(import.meta.dirname, "..");
const out = join(root, ".gallery-out");
const gallery = join(root, "gallery");

async function build() {
  const pages: { name: string; html: string }[] = [];
  for (const { name, component } of templates) {
    for (const locale of ["en", "pl"] as const) {
      const props = { ...component.PreviewProps, locale };
      const { html } = await renderEmail(createElement(component, props));
      pages.push({ name: `${name}.${locale}`, html });
    }
  }
  for (const frame of frames) {
    const props = { ...VerifyEmail.PreviewProps, frame };
    const { html } = await renderEmail(createElement(VerifyEmail, props));
    pages.push({ name: `frame-${frame}`, html });
  }
  return pages;
}

function check(pages: { name: string; html: string }[]) {
  const problems: string[] = [];
  for (const { name, html } of pages) {
    const result = lint(html);
    for (const error of result.parseErrors) problems.push(`${name}: parse error on line ${error.line}: ${error.message}`);
    for (const issue of result.issues) {
      if (issue.level === "error" && !ACCEPTED.has(issue.slug)) {
        problems.push(`${name}: ${issue.slug} on lines ${issue.lines.join(", ")}`);
      }
    }
    const bytes = Buffer.byteLength(html);
    if (bytes > GMAIL_CLIP_BYTES) problems.push(`${name}: ${bytes} bytes, Gmail clips above ${GMAIL_CLIP_BYTES}`);
  }
  return problems;
}

async function screenshot(shots: Shot[]) {
  const { chromium } = await import("playwright");
  const browser = await chromium.launch();
  try {
    for (const shot of shots) {
      const page = await browser.newPage({
        viewport: shot.mobile ? { width: 375, height: 640 } : { width: 680, height: 640 },
        deviceScaleFactor: 2,
        colorScheme: shot.dark ? "dark" : "light",
      });
      await page.setContent(shot.html, { waitUntil: "load" });
      await page.screenshot({ path: join(gallery, shot.file), fullPage: true });
      await page.close();
    }
  } finally {
    await browser.close();
  }
}

const pages = await build();
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const { name, html } of pages) writeFileSync(join(out, `${name}.html`), html);

const problems = check(pages);
for (const problem of problems) console.error(problem);
if (problems.length > 0) {
  console.error(`\n${problems.length} must-fix finding${problems.length === 1 ? "" : "s"}.`);
  process.exit(1);
}
console.log(`${pages.length} emails rendered to ${pathToFileURL(out).href}, no must-fix findings.`);

if (process.argv.includes("--screenshots")) {
  mkdirSync(gallery, { recursive: true });
  const byName = new Map(pages.map((page) => [page.name, page.html]));
  const shots: Shot[] = [];
  const locales: Record<string, "en" | "pl"> = {
    "verify-email": "en",
    "sign-in-code": "pl",
    "order-placed": "pl",
    "comment-reply": "en",
    welcome: "pl",
    "weekly-digest": "pl",
  };
  for (const [name, locale] of Object.entries(locales)) {
    const html = byName.get(`${name}.${locale}`)!;
    shots.push({ file: `${name}.png`, html }, { file: `${name}.dark.png`, html, dark: true });
  }
  shots.push({ file: "order-placed.mobile.png", html: byName.get("order-placed.pl")!, mobile: true });
  for (const frame of frames) shots.push({ file: `frame-${frame}.png`, html: byName.get(`frame-${frame}`)! });
  await screenshot(shots);
  console.log(`${shots.length} screenshots saved to gallery/.`);
}
