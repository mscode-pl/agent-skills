import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, describe, it } from "node:test";

import { brokenLinks, checkFrontmatter, parseSkill, validateRepo } from "../scripts/validate.mjs";

const readme = "word ".repeat(40);
const description = "Builds demo emails. Use when testing.";

let root;

function write(path, content) {
  const file = join(root, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, typeof content === "string" ? content : JSON.stringify(content));
}

function repo({ skill = `---\nname: demo\ndescription: ${description}\n---\n\n# demo\n`, plugin = {} } = {}) {
  root = mkdtempSync(join(tmpdir(), "agent-skills-"));
  write(".claude-plugin/marketplace.json", {
    name: "demo-skills",
    owner: { name: "Demo" },
    plugins: [{ name: "demo", source: "./plugins/demo", description }],
  });
  write("plugins/demo/.claude-plugin/plugin.json", { name: "demo", version: "0.1.0", description, ...plugin });
  write("plugins/demo/README.md", readme);
  write("plugins/demo/skills/demo/SKILL.md", skill);
  return root;
}

const messages = (dir) => validateRepo(dir).map((problem) => problem.message);

afterEach(() => {
  if (root) rmSync(root, { recursive: true, force: true });
  root = undefined;
});

describe("validateRepo", () => {
  it("accepts a valid repo", () => {
    assert.deepEqual(messages(repo()), []);
  });

  it("accepts the real repo", () => {
    assert.deepEqual(validateRepo(join(import.meta.dirname, "..")), []);
  });

  it("requires the plugin name to match the marketplace entry", () => {
    assert.match(messages(repo({ plugin: { name: "other" } }))[0], /must equal the marketplace entry/);
  });

  it("requires semver", () => {
    assert.match(messages(repo({ plugin: { version: "1.0" } }))[0], /semver/);
  });

  it("accepts a plugin from its own mscode-pl repo and rejects other github sources", () => {
    repo();
    const withRemote = (source) => {
      write(".claude-plugin/marketplace.json", {
        name: "demo-skills",
        owner: { name: "Demo" },
        plugins: [
          { name: "demo", source: "./plugins/demo", description },
          { name: "tool", source, description },
        ],
      });
      return messages(root);
    };
    assert.deepEqual(withRemote({ source: "github", repo: "mscode-pl/tool" }), []);
    assert.match(withRemote({ source: "github", repo: "someone/tool" })[0], /github source "mscode-pl\/tool"/);
  });

  it("reports plugin folders missing from the marketplace", () => {
    repo();
    write("plugins/orphan/README.md", readme);
    assert.match(messages(root)[0], /not listed in marketplace.json/);
  });

  it("reports SKILL.md outside plugins/<plugin>/skills/<skill>/", () => {
    repo();
    write("skills/stray/SKILL.md", `---\nname: stray\ndescription: x\n---\n`);
    assert.match(messages(root)[0], /must live in plugins/);
  });

  it("reports broken links inside a skill", () => {
    assert.match(messages(repo({ skill: `---\nname: demo\ndescription: x\n---\n[fixes](references/missing.md)\n` }))[0], /broken link/);
  });

  it("reports a short README", () => {
    repo();
    write("plugins/demo/README.md", "too short");
    assert.match(messages(root)[0], /README has 2 words/);
  });
});

describe("checkFrontmatter", () => {
  it("enforces the name rules", () => {
    assert.match(checkFrontmatter({ name: "Demo", description }, "Demo")[0], /lowercase/);
    assert.match(checkFrontmatter({ name: "de--mo", description }, "de--mo")[0], /single hyphens/);
    assert.match(checkFrontmatter({ name: "demo", description }, "other")[0], /must match its folder/);
  });

  it("limits the description to 1024 characters", () => {
    assert.match(checkFrontmatter({ name: "demo", description: "x".repeat(1025) }, "demo")[0], /1025 characters/);
  });

  it("rejects unknown fields and non-string metadata", () => {
    const errors = checkFrontmatter({ name: "demo", description, version: "1", metadata: { a: 1 } }, "demo");
    assert.deepEqual(errors, ['unknown frontmatter field "version"', "metadata must map strings to strings"]);
  });
});

describe("parseSkill", () => {
  it("needs frontmatter", () => {
    assert.match(parseSkill("# no frontmatter").error, /must start with YAML frontmatter/);
  });

  it("handles CRLF line endings", () => {
    assert.equal(parseSkill("---\r\nname: demo\r\n---\r\nbody").frontmatter.name, "demo");
  });
});

describe("brokenLinks", () => {
  it("ignores URLs, anchors and code", () => {
    const md = "[a](https://x.dev) [b](#top) [c](mailto:a@b.c) `[d](nope.md)`\n```\n[e](nope.md)\n```\n";
    assert.deepEqual(brokenLinks(md, join(tmpdir(), "SKILL.md")), []);
  });
});
