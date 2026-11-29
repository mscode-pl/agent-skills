import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

// Limits from https://agentskills.io/specification
const NAME_MAX = 64;
const DESCRIPTION_MAX = 1024;
const COMPATIBILITY_MAX = 500;
const BODY_MAX_LINES = 500;
const README_MIN_WORDS = 40;
const SKILL_KEYS = new Set(["name", "description", "license", "compatibility", "metadata", "allowed-tools"]);
const SKIP_DIRS = new Set([".git", "node_modules", "tests"]);

const isKebab = (value) =>
  typeof value === "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value) && value.length <= NAME_MAX;

const readJson = (file, problems) => {
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch (error) {
    problems.push({ file, message: `cannot read JSON: ${error.message}` });
    return undefined;
  }
};

const subdirs = (dir) =>
  existsSync(dir)
    ? readdirSync(dir).filter((entry) => statSync(join(dir, entry)).isDirectory())
    : [];

function walk(dir, visit) {
  for (const entry of readdirSync(dir)) {
    if (SKIP_DIRS.has(entry)) continue;
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path, visit);
    else visit(path);
  }
}

export function parseSkill(source) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(source);
  if (!match) return { error: "SKILL.md must start with YAML frontmatter between --- lines" };
  try {
    return { frontmatter: parse(match[1]) ?? {}, body: match[2] };
  } catch (error) {
    return { error: `invalid frontmatter YAML: ${error.message}` };
  }
}

export function checkFrontmatter(frontmatter, dirName) {
  const errors = [];
  if (typeof frontmatter !== "object" || Array.isArray(frontmatter)) {
    return ["frontmatter must be a YAML map"];
  }
  for (const key of Object.keys(frontmatter)) {
    if (!SKILL_KEYS.has(key)) errors.push(`unknown frontmatter field "${key}"`);
  }
  const { name, description, compatibility, metadata, license } = frontmatter;
  if (!isKebab(name)) {
    errors.push(`name must be 1-${NAME_MAX} lowercase letters, digits and single hyphens`);
  } else if (name !== dirName) {
    errors.push(`name "${name}" must match its folder "${dirName}"`);
  }
  if (typeof description !== "string" || description.trim() === "") {
    errors.push("description is required");
  } else if (description.length > DESCRIPTION_MAX) {
    errors.push(`description has ${description.length} characters, the limit is ${DESCRIPTION_MAX}`);
  }
  if (compatibility !== undefined) {
    if (typeof compatibility !== "string" || compatibility.length === 0 || compatibility.length > COMPATIBILITY_MAX) {
      errors.push(`compatibility must be 1-${COMPATIBILITY_MAX} characters`);
    }
  }
  if (license !== undefined && typeof license !== "string") errors.push("license must be a string");
  if (metadata !== undefined) {
    const valid =
      typeof metadata === "object" &&
      !Array.isArray(metadata) &&
      Object.values(metadata).every((value) => typeof value === "string");
    if (!valid) errors.push("metadata must map strings to strings");
  }
  if (frontmatter["allowed-tools"] !== undefined && typeof frontmatter["allowed-tools"] !== "string") {
    errors.push("allowed-tools must be a space-separated string");
  }
  return errors;
}

export function brokenLinks(markdown, file) {
  const broken = [];
  const withoutCode = markdown.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  for (const [, target] of withoutCode.matchAll(/\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith("#")) continue;
    const path = decodeURIComponent(target.split("#")[0]);
    if (!existsSync(resolve(dirname(file), path))) broken.push(target);
  }
  return broken;
}

function checkSkill(skillDir, problems) {
  const file = join(skillDir, "SKILL.md");
  if (!existsSync(file)) {
    problems.push({ file: skillDir, message: "skill folder has no SKILL.md" });
    return;
  }
  const parsed = parseSkill(readFileSync(file, "utf8"));
  if (parsed.error) {
    problems.push({ file, message: parsed.error });
    return;
  }
  const dirName = skillDir.split(sep).pop();
  for (const message of checkFrontmatter(parsed.frontmatter, dirName)) problems.push({ file, message });
  const lines = parsed.body.split("\n").length;
  if (lines > BODY_MAX_LINES) {
    problems.push({ file, message: `body has ${lines} lines, keep it under ${BODY_MAX_LINES} and move detail to references/` });
  }
  walk(skillDir, (path) => {
    if (!path.endsWith(".md")) return;
    for (const target of brokenLinks(readFileSync(path, "utf8"), path)) {
      problems.push({ file: path, message: `broken link: ${target}` });
    }
  });
}

function checkPlugin(root, entry, problems) {
  const pluginDir = resolve(root, entry.source);
  const manifestFile = join(pluginDir, ".claude-plugin", "plugin.json");
  if (!existsSync(manifestFile)) {
    problems.push({ file: pluginDir, message: "plugin has no .claude-plugin/plugin.json" });
    return;
  }
  const manifest = readJson(manifestFile, problems);
  if (manifest) {
    if (manifest.name !== entry.name) {
      problems.push({ file: manifestFile, message: `name "${manifest.name}" must equal the marketplace entry "${entry.name}"` });
    }
    if (!/^\d+\.\d+\.\d+$/.test(manifest.version ?? "")) {
      problems.push({ file: manifestFile, message: "version must be semver (x.y.z)" });
    }
    if (manifest.description !== entry.description) {
      problems.push({ file: manifestFile, message: "description must equal the marketplace entry description" });
    }
  }
  const readme = join(pluginDir, "README.md");
  if (!existsSync(readme)) {
    problems.push({ file: pluginDir, message: "plugin has no README.md" });
  } else {
    const prose = readFileSync(readme, "utf8").replace(/```[\s\S]*?```/g, "");
    const words = prose.split(/\s+/).filter(Boolean).length;
    if (words < README_MIN_WORDS) {
      problems.push({ file: readme, message: `README has ${words} words, the plugin directory requires ${README_MIN_WORDS}` });
    }
  }
  const skills = subdirs(join(pluginDir, "skills"));
  if (skills.length === 0) problems.push({ file: pluginDir, message: "plugin has no skills/<name>/SKILL.md" });
  for (const skill of skills) checkSkill(join(pluginDir, "skills", skill), problems);
}

export function validateRepo(root) {
  const problems = [];
  const marketplaceFile = join(root, ".claude-plugin", "marketplace.json");
  const marketplace = readJson(marketplaceFile, problems);
  if (!marketplace) return problems;

  if (!isKebab(marketplace.name)) problems.push({ file: marketplaceFile, message: "name must be kebab-case" });
  if (!marketplace.owner?.name) problems.push({ file: marketplaceFile, message: "owner.name is required" });
  const entries = Array.isArray(marketplace.plugins) ? marketplace.plugins : [];
  if (entries.length === 0) problems.push({ file: marketplaceFile, message: "plugins must list at least one plugin" });

  const seen = new Set();
  for (const entry of entries) {
    if (!isKebab(entry.name)) {
      problems.push({ file: marketplaceFile, message: `plugin name "${entry.name}" must be kebab-case` });
      continue;
    }
    if (seen.has(entry.name)) problems.push({ file: marketplaceFile, message: `plugin "${entry.name}" is listed twice` });
    seen.add(entry.name);
    if (typeof entry.source === "object" && entry.source !== null) {
      // Skills that ship next to their tool stay in that repo; CI checks their manifest there.
      if (entry.source.source !== "github" || entry.source.repo !== `mscode-pl/${entry.name}`) {
        problems.push({ file: marketplaceFile, message: `plugin "${entry.name}" must use a github source "mscode-pl/${entry.name}"` });
      }
      if (!entry.description) problems.push({ file: marketplaceFile, message: `plugin "${entry.name}" needs a description` });
      continue;
    }
    if (entry.source !== `./plugins/${entry.name}`) {
      problems.push({ file: marketplaceFile, message: `plugin "${entry.name}" must use source "./plugins/${entry.name}"` });
      continue;
    }
    if (!existsSync(resolve(root, entry.source))) {
      problems.push({ file: marketplaceFile, message: `plugin "${entry.name}" points to a missing folder` });
      continue;
    }
    if (!entry.description) problems.push({ file: marketplaceFile, message: `plugin "${entry.name}" needs a description` });
    checkPlugin(root, entry, problems);
  }

  for (const dir of subdirs(join(root, "plugins"))) {
    if (!seen.has(dir)) problems.push({ file: join(root, "plugins", dir), message: "folder is not listed in marketplace.json" });
  }

  walk(root, (path) => {
    if (!path.endsWith(`${sep}SKILL.md`)) return;
    const parts = relative(root, path).split(sep);
    const placed = parts.length === 5 && parts[0] === "plugins" && parts[2] === "skills";
    if (!placed) problems.push({ file: path, message: "SKILL.md must live in plugins/<plugin>/skills/<skill>/" });
  });

  return problems;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = resolve(process.argv[2] ?? ".");
  const problems = validateRepo(root);
  for (const { file, message } of problems) console.error(`${relative(root, file) || "."}: ${message}`);
  if (problems.length > 0) {
    console.error(`\n${problems.length} problem${problems.length === 1 ? "" : "s"} found.`);
    process.exit(1);
  }
  console.log("All plugins and skills are valid.");
}
