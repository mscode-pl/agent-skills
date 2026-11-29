import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, describe, it } from "node:test";

const dir = join(import.meta.dirname, "..", "plugins", "readme-design", "skills", "readme-design", "assets", "banner");
const out = mkdtempSync(join(tmpdir(), "banner-"));
after(() => rmSync(out, { recursive: true, force: true }));

// The preview card fetches images from badges.mscode.pl, so it is left out of offline tests.
const examples = readdirSync(join(dir, "examples")).filter((f) => f.endsWith(".json") && f !== "preview.json");

describe("banner.mjs", () => {
  for (const file of examples) {
    it(`renders ${file} in both themes`, () => {
      const target = join(out, file.replace(".json", ""));
      execFileSync(process.execPath, [join(dir, "banner.mjs"), join(dir, "examples", file), target]);
      const light = readFileSync(join(target, "banner-light.svg"), "utf8");
      const dark = readFileSync(join(target, "banner-dark.svg"), "utf8");
      for (const svg of [light, dark]) {
        assert.match(svg, /^<svg [^>]*width="1280" height="420"/);
        assert.doesNotMatch(svg, /NaN|undefined/);
        assert.ok(svg.length < 250_000, `${svg.length} bytes`);
      }
      assert.notEqual(light, dark);
    });
  }
});
