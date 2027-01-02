// npm run check:designs: looks for the mistakes TypeScript can't see when a template is added.
// Reads files only; changes nothing. Rules: modules/designs/README.md ("Keep old templates safe").
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = path.resolve(process.argv[2] ?? path.join(import.meta.dirname, ".."));
const at = (file) => path.join(root, file);
const read = (file) => fs.readFileSync(at(file), "utf8");
const has = (file) => fs.existsSync(at(file));
const problems = [];
const problem = (where, what) => problems.push(`${where}: ${what}`);

// Designs and templates
const mock = read("lib/mock-data.ts");
const layouts = [...(mock.match(/TEMPLATE_LAYOUTS = \[([\s\S]*?)\]/)?.[1] ?? "").matchAll(/"([^"]+)"/g)].map((m) => m[1]);
const lines = (mock.match(/export const templates: Template\[\] = \[([\s\S]*?)\n\];/)?.[1] ?? "").split("\n").filter((l) => l.trim().startsWith("t("));
const templates = lines.flatMap((line) => {
  const words = [...line.matchAll(/"([^"]*)"/g)].map((m) => m[1]);
  const [id, , nameEn, event, tier] = words;
  return words.length === 9 || words.length === 10 ? [{ id, nameEn, event, tier, design: words[9] ?? "classic" }] : [];
});
if (!layouts.length || !templates.length || templates.length !== lines.length) {
  console.error("Can't read the designs or templates in lib/mock-data.ts. Its format changed: update scripts/check-designs.mjs.");
  process.exit(1);
}

// Each description by its id, however it is laid out: both languages must have words.
const describedIds = new Set();
(function visit(node) {
  if (ts.isPropertyAssignment(node) && ts.isObjectLiteralExpression(node.initializer)) {
    const words = Object.fromEntries(node.initializer.properties.map((p) => [p.name?.text, p.initializer?.text?.trim()]));
    if (words.km && words.en) describedIds.add(node.name.text);
  }
  ts.forEachChild(node, visit);
})(ts.createSourceFile("design-copy.ts", read("modules/marketing/design-copy.ts"), ts.ScriptTarget.Latest));
const guide = read("modules/designs/README.md");
const pictures = read("modules/designs/shared/OpeningThumb.tsx").match(/PICTURES = new Set\(\[([\s\S]*?)\]\)/)?.[1] ?? "";
const migrations = fs.readdirSync(at("supabase/migrations")).filter((f) => f.endsWith(".sql")).map((f) => read(`supabase/migrations/${f}`));

// A design's folder name is its id everywhere, and a folder that isn't listed is never shown.
const folders = fs.readdirSync(at("modules/designs"), { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== "shared").map((d) => d.name);
for (const id of folders) if (!layouts.includes(id)) problem(id, "its folder isn't in TEMPLATE_LAYOUTS (lib/mock-data.ts)");
const events = {};
for (const id of layouts) {
  const manifest = `modules/designs/${id}/index.ts`;
  if (!has(manifest)) { problem(id, `${manifest} is missing`); continue; }
  const text = read(manifest);
  if (!text.includes(`id: "${id}"`)) problem(id, `the id in ${manifest} isn't the folder's name`);
  events[id] = text.match(/eventTypes: \[([^\]]*)\]/)?.[1] ?? "";
  if (!guide.includes(`| \`${id}\` |`)) problem(id, "missing from the table in modules/designs/README.md");
}

const described = new Set();
for (const { id, nameEn, event, tier, design } of templates) {
  if (!layouts.includes(design)) problem(id, `uses an unknown design "${design}"`);
  else if (events[design] !== undefined && !events[design].includes(`"${event}"`)) problem(id, `is for "${event}", which isn't in the eventTypes of ${design}`);
  // The public page of a design uses its first template's description.
  const page = `${design}/${nameEn}`;
  if (!described.has(page) && !describedIds.has(id)) problem(id, "has no English and Khmer description in modules/marketing/design-copy.ts");
  described.add(page);
  // An "-engagement" twin may be written as its base id and a suffix in the same file.
  const base = id.replace(/-engagement$/, "");
  if (!migrations.some((sql) => sql.includes(`'${id}'`) || (base !== id && sql.includes(`'${base}'`) && sql.includes("'-engagement'")))) problem(id, "has no migration that adds it in supabase/migrations/");
  const listed = pictures.includes(`"${base}"`);
  if (tier === "premium" && !listed) problem(id, "is Premium but isn't in PICTURES (modules/designs/shared/OpeningThumb.tsx)");
  if (listed) for (const lang of ["km", "en"]) if (!has(`public/templates/openings/${id}-${lang}.webp`)) problem(id, `has no opening picture public/templates/openings/${id}-${lang}.webp`);
  if (listed && id === base && !has(`assets/link-previews/${id}.jpg`)) problem(id, `has no link preview picture assets/link-previews/${id}.jpg (scripts/link-preview-art.mjs)`);
}

// Imports: what each file loads at once. Types are left out: they send no code. `import()` is, too, except of a list of every design.
const LISTS = /^modules\/designs\/(registry|layouts)\.tsx?$/;
const parsed = new Map();
function resolve(from, spec) {
  const base = spec.startsWith("@/") ? spec.slice(2) : spec.startsWith(".") ? path.posix.join(path.posix.dirname(from), spec) : null;
  if (base === null) return null;
  return [base, `${base}.ts`, `${base}.tsx`, `${base}/index.ts`, `${base}/index.tsx`].find((f) => /\.tsx?$/.test(f) && has(f)) ?? null;
}
function importsOf(file) {
  if (parsed.has(file)) return parsed.get(file);
  const out = [];
  for (const s of ts.createSourceFile(file, read(file), ts.ScriptTarget.Latest, false, file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS).statements) {
    if (!(ts.isImportDeclaration(s) || ts.isExportDeclaration(s)) || !s.moduleSpecifier) continue;
    const clause = ts.isImportDeclaration(s) ? s.importClause : s;
    const named = ts.isImportDeclaration(s) ? clause?.namedBindings : s.exportClause;
    const onlyTypes = clause?.isTypeOnly || (!clause?.name && named?.elements?.length && named.elements.every((e) => e.isTypeOnly));
    const to = onlyTypes ? null : resolve(file, s.moduleSpecifier.text);
    if (to) out.push(to);
  }
  for (const [, spec] of read(file).matchAll(/import\(\s*["']([^"']+)["']\s*\)/g)) {
    const to = resolve(file, spec);
    if (to && LISTS.test(to)) out.push(to);
  }
  parsed.set(file, out);
  return out;
}
const walk = (dir) => fs.readdirSync(at(dir), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${dir}/${e.name}`) : [`${dir}/${e.name}`]));
const designOf = (file) => file.match(/^modules\/designs\/([^/]+)\//)?.[1];

for (const id of folders) {
  for (const file of walk(`modules/designs/${id}`).filter((f) => /\.tsx?$/.test(f))) {
    for (const to of importsOf(file)) {
      const other = designOf(to);
      if (other && other !== id && other !== "shared") problem(id, `${file} imports another design: ${to}`);
    }
  }
}

// Pages for guests and visitors load one design at a time. The host app and /preview may load them all.
const heavy = (file) => LISTS.test(file) || folders.includes(designOf(file));
const pages = walk("app").filter((f) => /\/(page|layout|error|not-found)\.tsx$/.test(`/${f}`) && !/^app\/(app|preview|api|[^/]*-local)\//.test(f));
for (const page of pages) {
  const from = new Map([[page, null]]);
  for (const file of from.keys()) {
    if (heavy(file)) {
      const way = [];
      for (let f = file; f; f = from.get(f)) way.unshift(f);
      problem(page, `loads designs it may not show: ${way.join(" > ")}`);
      break;
    }
    for (const to of importsOf(file)) if (!from.has(to)) from.set(to, file);
  }
}

console.log(`Checked ${layouts.length} designs, ${templates.length} templates and ${pages.length} public pages.`);
if (problems.length) {
  console.error(`\n${problems.length} to fix:\n${problems.map((p) => `  - ${p}`).join("\n")}`);
  process.exit(1);
}
console.log("All good.");
