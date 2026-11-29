// Draws banner-light.svg and banner-dark.svg from a JSON spec. Text is drawn as paths, so GitHub shows
// the same letters on every machine. Usage: node banner.mjs <spec.json> [out dir]. Needs opentype.js.
import fs from "node:fs";
import path from "node:path";
import opentype from "opentype.js";

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const specFile = process.argv[2];
if (!specFile) {
  console.error("usage: node banner.mjs <spec.json> [out dir]");
  process.exit(2);
}
const spec = JSON.parse(fs.readFileSync(specFile, "utf8"));
const specDir = path.dirname(path.resolve(specFile));
const outDir = path.resolve(process.argv[3] ?? spec.out ?? ".github");
const service = spec.badgesUrl ?? "https://badges.mscode.pl";

const load = (name) => {
  const b = fs.readFileSync(path.join(here, "fonts", name));
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
};
// Each face is a latin file plus a latin-ext file; a glyph missing from the first comes from the second.
const fonts = {
  display: [load("plus-jakarta-sans-latin-800-normal.ttf"), load("plus-jakarta-sans-latin-ext-800-normal.woff")],
  body: [load("plus-jakarta-sans-latin-500-normal.ttf"), load("plus-jakarta-sans-latin-ext-500-normal.woff")],
  mono: [load("jetbrains-mono-latin-400-normal.ttf"), load("jetbrains-mono-latin-ext-400-normal.woff")],
};

function glyphFor(face, char) {
  for (const font of fonts[face]) {
    const glyph = font.charToGlyph(char);
    if (glyph && glyph.index !== 0) return { font, glyph };
  }
  return { font: fonts[face][0], glyph: fonts[face][0].charToGlyph(char) };
}

// Glyph by glyph, since opentype.js throws on some GSUB lookups in these fonts.
function layout(face, size, segments, spacing = 0) {
  const items = [];
  let width = 0;
  let prev;
  for (const [str, fill] of segments) {
    for (const char of str) {
      const { font, glyph } = glyphFor(face, char);
      const scale = size / font.unitsPerEm;
      if (prev && prev.font === font) width += font.getKerningValue(prev.glyph, glyph) * scale;
      if (prev) width += spacing;
      items.push({ font, glyph, x: width, fill });
      width += glyph.advanceWidth * scale;
      prev = { font, glyph };
    }
  }
  return { items, width };
}

// opentype.js 2.0.0 toPathData() prints NaN for values such as 398.00000000000006, so paths are written here.
const num = (v) => String(Math.round(v * 100) / 100);
function pathData(p) {
  return p.commands
    .map((c) => {
      if (c.type === "Z") return "Z";
      if (c.type === "Q") return `Q${num(c.x1)} ${num(c.y1)} ${num(c.x)} ${num(c.y)}`;
      if (c.type === "C") return `C${num(c.x1)} ${num(c.y1)} ${num(c.x2)} ${num(c.y2)} ${num(c.x)} ${num(c.y)}`;
      return `${c.type}${num(c.x)} ${num(c.y)}`;
    })
    .join("");
}

const measure = (face, size, str, spacing = 0) => layout(face, size, [[str, ""]], spacing).width;

function text(face, size, x, y, segments, { anchor = "start", spacing = 0 } = {}) {
  const { items, width } = layout(face, size, segments, spacing);
  const x0 = anchor === "middle" ? x - width / 2 : anchor === "end" ? x - width : x;
  return items
    .filter((g) => g.glyph.path && g.glyph.path.commands.length)
    .map((g) => `<path fill="${g.fill}" d="${pathData(g.glyph.getPath(x0 + g.x, y, size))}"/>`)
    .join("");
}

function fit(face, size, str, max, spacing = 0) {
  let s = size;
  while (s > 12 && measure(face, s, str, spacing) > max) s -= 1;
  return s;
}

const themes = {
  light: {
    name: "light", bg: "#f5f5f7", ink: "#0a0a0a", grid: "#0a0a0a", glow: 0.18, muted: "#4b5563", file: "#6b7280", code: "#1f2937",
    chipFill: "#ffffff", chipFillOpacity: 1, chipStroke: "#0a0a0a", chipStrokeOpacity: 0.1,
    card: "#ffffff", cardStroke: "#0a0a0a", cardStrokeOpacity: 0.1, dot: "#0a0a0a", dotOpacity: 0.12,
    roles: { key: null, string: "#9a5b00", error: "#c62828", warning: "#a35c00", ok: "#047857", comment: "#6b7280" },
    diffDel: "#c62828", diffAdd: "#047857", diffOpacity: 0.1,
  },
  dark: {
    name: "dark", bg: "#040d1a", ink: "#ffffff", grid: "#ffffff", glow: 0.55, muted: "#9fb0c8", file: "#6f84a3", code: "#e6edf3",
    chipFill: "#ffffff", chipFillOpacity: 0.06, chipStroke: "#ffffff", chipStrokeOpacity: 0.12,
    card: "#0b1728", cardStroke: "#ffffff", cardStrokeOpacity: 0.12, dot: "#ffffff", dotOpacity: 0.18,
    roles: { key: null, string: "#e3b867", error: "#f87171", warning: "#fbbf24", ok: "#6ee7a8", comment: "#6f84a3" },
    diffDel: "#f87171", diffAdd: "#6ee7a8", diffOpacity: 0.14,
  },
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

// A line is a string, or an array of strings and [role, text] pairs. Roles: ink, muted, accent, key,
// string, error, warning, ok, comment.
function segs(t, line, base = t.code) {
  const parts = typeof line === "string" ? [line] : line ?? [];
  return parts.map((p) => {
    if (typeof p === "string") return [p, base];
    const [role, str] = p;
    const color = role === "ink" ? t.ink : role === "muted" ? t.muted : role === "accent" ? t.accent : t.roles[role] ?? (role === "key" ? t.accent : base);
    return [str, color];
  });
}
const plain = (line) => (typeof line === "string" ? line : (line ?? []).map((p) => (typeof p === "string" ? p : p[1])).join(""));

function cardBox(t, x, y, w, h, { file, highlight, dots = true } = {}) {
  const stroke = highlight ? `stroke="${t.accent}" stroke-opacity="0.55"` : `stroke="${t.cardStroke}" stroke-opacity="${t.cardStrokeOpacity}"`;
  let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${t.card}" ${stroke}/>`;
  if (dots) out += [26, 44, 62].map((dx) => `<circle cx="${x + dx}" cy="${y + 26}" r="5" fill="${t.dot}" fill-opacity="${t.dotOpacity}"/>`).join("");
  if (file) out += text("mono", 14, x + w - 24, y + 31, [[file, t.file]], { anchor: "end" });
  return out;
}

const rule = (t, x1, x2, y) => `<path d="M${x1} ${y}H${x2}" stroke="${t.cardStroke}" stroke-opacity="${t.cardStrokeOpacity}"/>`;

function pill(t, cx, y, label) {
  const w = Math.ceil(measure("mono", 13, label)) + 32;
  return `<rect x="${cx}" y="${y}" width="${w}" height="30" rx="15" fill="${t.accent}"/>` + text("mono", 13, cx + w / 2, y + 20, [[label, "#ffffff"]], { anchor: "middle" });
}

const arrow = (t, x, y1, y2) =>
  `<path d="M${x} ${y1}V${y2 - 6}" stroke="${t.accent}" stroke-width="2" stroke-dasharray="4 5"/><path d="M${x - 7} ${y2 - 10}L${x} ${y2 - 2}L${x + 7} ${y2 - 10}" fill="none" stroke="${t.accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;

// Lines inside a card: "---" draws a divider, { left, right } puts a part on the right edge.
function lines(t, x, w, y0, list, { size = 15, step = 34 } = {}) {
  let out = "";
  let y = y0;
  for (const line of list ?? []) {
    if (line === "---") {
      out += rule(t, x, x + w, y - 12);
      y += 28;
      continue;
    }
    if (line && typeof line === "object" && !Array.isArray(line)) {
      out += text("mono", size, x, y, segs(t, line.left));
      out += text("mono", size, x + w, y, segs(t, line.right, t.muted), { anchor: "end" });
    } else {
      out += text("mono", size, x, y, segs(t, line));
    }
    y += step;
  }
  return out;
}

const X = 700;
const W = 508;

const cards = {
  terminal(t, c) {
    return cardBox(t, X, 58, W, 300, { file: c.file ?? "terminal", highlight: true }) + lines(t, X + 26, W - 52, 112, c.lines);
  },
  code(t, c) {
    return cardBox(t, X, 58, W, 300, { file: c.file ?? "example.ts", highlight: true }) + lines(t, X + 26, W - 52, 112, c.lines);
  },
  transform(t, c) {
    return (
      cardBox(t, X, 62, W, 118, { file: c.from.file }) + lines(t, X + 26, W - 52, 140, c.from.lines, { step: 30 }) +
      arrow(t, 954, 190, 232) + pill(t, 976, 194, c.label) +
      cardBox(t, X, 240, W, 118, { file: c.to.file, highlight: true }) + lines(t, X + 26, W - 52, 300, c.to.lines, { step: 30 })
    );
  },
  flow(t, c) {
    const steps = c.steps.slice(0, 3);
    let out = "";
    const ys = [58, 174, 288];
    steps.forEach((s, i) => {
      const y = ys[i];
      out += cardBox(t, X, y, W, 70, { dots: false, highlight: i === steps.length - 1 });
      out += text("mono", 15, X + 24, y + 41, segs(t, s.line));
      if (s.note) out += text("mono", 14, X + W - 24, y + 41, [[s.note, t.muted]], { anchor: "end" });
      if (i < steps.length - 1) {
        out += arrow(t, X + 40, y + 70, ys[i + 1]);
        if (c.labels?.[i]) out += pill(t, X + 64, y + 78, c.labels[i]);
      }
    });
    return out;
  },
  diff(t, c) {
    let out = cardBox(t, X, 58, W, 300, { file: c.file, highlight: true });
    const row = (y, sign, line, color) =>
      `<rect x="${X + 22}" y="${y - 24}" width="${W - 44}" height="36" rx="8" fill="${color}" fill-opacity="${t.diffOpacity}"/>` +
      text("mono", 15, X + 36, y, [[sign + " ", color], ...segs(t, line)]);
    out += row(122, "-", c.before, t.diffDel);
    out += row(168, "+", c.after, t.diffAdd);
    out += rule(t, X + 26, X + W - 26, 202);
    out += lines(t, X + 26, W - 52, 236, c.notes, { size: 14, step: 32 });
    return out;
  },
  collection(t, c) {
    const items = c.items.slice(0, 6);
    let out = "";
    const w = (W - 12) / 2;
    items.forEach((it, i) => {
      const x = X + (i % 2) * (w + 12);
      const y = 58 + Math.floor(i / 2) * 104;
      out += cardBox(t, x, y, w, 92, { dots: false, highlight: Boolean(it.highlight) });
      out += text("mono", 15, x + 20, y + 38, [[it.name, t.ink]]);
      const size = fit("mono", 13, it.text ?? "", w - 40);
      out += text("mono", size, x + 20, y + 66, [[it.text ?? "", t.muted]]);
    });
    return out;
  },
  app(t, c) {
    let out = cardBox(t, X, 58, W, 300, { file: c.url, highlight: true });
    out += `<path d="M${X + 132} 110V358" stroke="${t.cardStroke}" stroke-opacity="${t.cardStrokeOpacity}"/>`;
    (c.nav ?? []).slice(0, 5).forEach((n, i) => {
      out += text("body", 14, X + 22, 138 + i * 30, [[n, i === 0 ? t.accent : t.muted]]);
    });
    const stats = (c.stats ?? []).slice(0, 3);
    const sw = (W - 132 - 24 - 20 - (stats.length - 1) * 10) / Math.max(stats.length, 1);
    stats.forEach((s, i) => {
      const x = X + 152 + i * (sw + 10);
      out += `<rect x="${x}" y="118" width="${sw}" height="64" rx="10" fill="none" stroke="${t.cardStroke}" stroke-opacity="${t.cardStrokeOpacity}"/>`;
      out += text("body", 12, x + 12, 140, [[s.label, t.muted]]);
      out += text("display", 22, x + 12, 170, [[s.value, t.ink]]);
    });
    (c.rows ?? []).slice(0, 4).forEach((r, i) => {
      const y = 220 + i * 36;
      out += text("body", 14, X + 152, y, [[r.left, t.ink]]);
      out += text("mono", 13, X + W - 24, y, [[r.right, t.roles[r.tone] ?? t.muted]], { anchor: "end" });
      if (i < 3) out += rule(t, X + 152, X + W - 24, y + 13);
    });
    return out;
  },
  async preview(t, c) {
    let out = cardBox(t, X, 58, W, 300, { file: c.file ?? "README", highlight: true });
    let y = 112;
    for (const rowPaths of c.badges ?? []) {
      let x = X + 26;
      for (const p of rowPaths) {
        const item = await embed(`${p}${p.includes("?") ? "&" : "?"}theme=${t.name}`, x, y, 26);
        out += item.svg;
        x += item.width + 10;
      }
      y += 36;
    }
    if (c.icons) {
      out += rule(t, X + 26, X + W - 26, y + 8);
      out += (await embed(`/icons?i=${c.icons}&theme=${t.name}`, X + 26, y + 24, 46)).svg;
    }
    return out;
  },
};

async function embed(p, x, y, height) {
  const res = await fetch(service + p);
  if (!res.ok) throw new Error(`${res.status} for ${service + p}`);
  const svg = await res.text();
  const w = Number(svg.match(/width="([\d.]+)"/)[1]);
  const h = Number(svg.match(/height="([\d.]+)"/)[1]);
  const width = (w * height) / h;
  return { width, svg: svg.replace(/^<svg [^>]*?width="[\d.]+" height="[\d.]+"/, `<svg xmlns="http://www.w3.org/2000/svg" x="${x.toFixed(1)}" y="${y}" width="${width.toFixed(1)}" height="${height}"`) };
}

function logo(t) {
  const l = spec.logo;
  if (!l) return "";
  if (l.text) return text("display", 26, 72, 86, [[l.text, t.ink]], { spacing: -0.5 });
  const src = fs.readFileSync(path.resolve(specDir, l.svg), "utf8");
  const [, vb] = src.match(/viewBox="([^"]+)"/) ?? [];
  if (!vb) throw new Error(`${l.svg} has no viewBox`);
  const [vx, vy, , vh] = vb.split(/[\s,]+/).map(Number);
  const inner = src.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/\sfill="[^"]*"/g, "");
  const s = (l.height ?? 23) / vh;
  return `<g fill="${t.ink}" transform="translate(72 64) scale(${s.toFixed(5)}) translate(${-vx} ${-vy})">${inner}</g>`;
}

function chips(t) {
  let x = 72;
  let out = "";
  for (const label of (spec.chips ?? []).slice(0, 3)) {
    const w = Math.max(100, Math.ceil(measure("mono", 14, label)) + 40);
    out += `<rect x="${x}" y="290" width="${w}" height="32" rx="16" fill="${t.chipFill}" fill-opacity="${t.chipFillOpacity}" stroke="${t.chipStroke}" stroke-opacity="${t.chipStrokeOpacity}"/>`;
    out += text("mono", 14, x + w / 2, 311, [[label, t.muted]], { anchor: "middle" });
    x += w + 10;
  }
  return out;
}

async function banner(t) {
  const title = [[spec.title, t.ink]];
  if (spec.titleAccent) title.push([` ${spec.titleAccent}`, t.accent]);
  const titleSize = fit("display", 66, title.map((s) => s[0]).join(""), 600, -1.5);
  const tagSize = fit("body", 22, spec.tagline ?? "", 600);
  const card = cards[spec.card?.type];
  if (!card) throw new Error(`card.type must be one of: ${Object.keys(cards).join(", ")}`);
  const label = spec.label ?? `${spec.title}${spec.titleAccent ? ` ${spec.titleAccent}` : ""}: ${spec.tagline ?? ""}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="420" viewBox="0 0 1280 420" role="img" aria-label="${esc(label)}">
<defs>
<pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="${t.grid}" stroke-opacity="0.05"/></pattern>
<radialGradient id="glow" cx="0.8" cy="0.45" r="0.6"><stop offset="0" stop-color="${t.accent}" stop-opacity="${t.glow}"/><stop offset="1" stop-color="${t.accent}" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1280" height="420" rx="24" fill="${t.bg}"/>
<rect width="1280" height="420" rx="24" fill="url(#grid)"/>
<rect width="1280" height="420" rx="24" fill="url(#glow)"/>
${logo(t)}
${text("display", titleSize, 70, 214, title, { spacing: -1.5 })}
${text("body", tagSize, 72, 262, [[spec.tagline ?? "", t.muted]])}
${chips(t)}
${await card(t, spec.card)}
</svg>
`;
}

fs.mkdirSync(outDir, { recursive: true });
const accent = { light: spec.accent ?? "#1a5bb5", dark: spec.accentDark ?? spec.accent ?? "#5b93e6" };
for (const base of Object.values(themes)) {
  const t = { ...base, accent: accent[base.name] };
  const file = path.join(outDir, `banner-${t.name}.svg`);
  fs.writeFileSync(file, await banner(t));
  console.log(`wrote ${file}`);
}
