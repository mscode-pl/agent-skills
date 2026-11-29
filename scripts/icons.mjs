import { join, resolve } from "node:path";
import { chromium } from "playwright";

const root = resolve(import.meta.dirname, "..");

const frame = (glyph) => `<!doctype html><html><body style="margin:0">
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="112" fill="#18181b"/>
  ${glyph}
</svg></body></html>`;

const icons = {
  "email-design": frame(`
    <rect x="112" y="152" width="288" height="208" rx="28" fill="none" stroke="#fafafa" stroke-width="24"/>
    <path d="M128 176 L256 272 L384 176" fill="none" stroke="#fafafa" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="384" cy="356" r="56" fill="#22c55e" stroke="#18181b" stroke-width="16"/>
    <path d="M360 356 L378 374 L410 340" fill="none" stroke="#18181b" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`),
  "readme-design": frame(`
    <rect x="104" y="120" width="304" height="100" rx="20" fill="#3b82f6"/>
    <rect x="104" y="260" width="200" height="28" rx="14" fill="#fafafa"/>
    <rect x="104" y="316" width="304" height="20" rx="10" fill="#fafafa" fill-opacity="0.55"/>
    <rect x="104" y="360" width="250" height="20" rx="10" fill="#fafafa" fill-opacity="0.55"/>`),
  "polish-copy": frame(`
    <text x="256" y="320" text-anchor="middle" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="250" font-weight="700" fill="#fafafa">Ąę</text>`),
};

const browser = await chromium.launch();
try {
  for (const [plugin, html] of Object.entries(icons)) {
    const page = await browser.newPage({ viewport: { width: 512, height: 512 } });
    await page.setContent(html);
    await page.locator("svg").screenshot({ path: join(root, "plugins", plugin, ".claude-plugin", "icon.png"), omitBackground: true });
    await page.close();
  }
} finally {
  await browser.close();
}
console.log("Icons written.");
