// Checks every skill and agent: front matter present, name matches the
// folder, description long enough to trigger and short enough to stay cheap,
// and no private data patterns. Run: node scripts/validate.mjs
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const problems = [];
const front = (text) => {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return null;
  return Object.fromEntries(
    m[1].split("\n").map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()]),
  );
};
const privatePatterns = [/sk_(live|test)_/i, /ghp_[A-Za-z0-9]/, /BEGIN (RSA )?PRIVATE KEY/, /@gmail\.com/i, /carcare-shopify/i];
let descriptionChars = 0;

for (const dir of await readdir(path.join(root, "skills"))) {
  const file = path.join(root, "skills", dir, "SKILL.md");
  const text = await readFile(file, "utf8");
  const meta = front(text);
  if (!meta) { problems.push(`${dir}: missing front matter`); continue; }
  if (meta.name !== dir) problems.push(`${dir}: name "${meta.name}" does not match folder`);
  const d = meta.description ?? "";
  descriptionChars += d.length;
  if (d.length < 120) problems.push(`${dir}: description too short to trigger reliably (${d.length})`);
  if (d.length > 600) problems.push(`${dir}: description too long (${d.length}), costs context every session`);
  if (!/\bUse (when|after|before)\b/.test(d)) problems.push(`${dir}: description should say when to use it`);
  if (text.split("\n").length > 200) problems.push(`${dir}: SKILL.md over 200 lines`);
}
for (const f of await readdir(path.join(root, "agents"))) {
  const meta = front(await readFile(path.join(root, "agents", f), "utf8"));
  if (!meta?.name || !meta?.description) problems.push(`agents/${f}: missing name or description`);
  if (meta?.name && `${meta.name}.md` !== f) problems.push(`agents/${f}: name does not match file`);
}
async function scan(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name === ".git") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await scan(p);
    else if (p !== new URL(import.meta.url).pathname)
      for (const re of privatePatterns)
        if (re.test(await readFile(p, "utf8"))) problems.push(`${path.relative(root, p)}: matches private pattern ${re}`);
  }
}
await scan(root);

// Obsidian vault: every [[link]] must resolve to a note (by path or name).
const notes = new Map();
async function collect(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await collect(p);
    else if (e.name.endsWith(".md")) notes.set(p, await readFile(p, "utf8"));
  }
}
const vault = path.join(root, "knowledge");
await collect(vault);
const names = new Set(
  [...notes.keys()].flatMap((p) => {
    const rel = path.relative(vault, p).replace(/\.md$/, "");
    return [rel, path.basename(rel)];
  }),
);
for (const [p, text] of notes)
  for (const [, target] of text.matchAll(/\[\[([^\]|#]+)(?:[|#][^\]]*)?\]\]/g))
    if (!names.has(target.trim()))
      problems.push(`${path.relative(root, p)}: broken link [[${target}]]`);
console.log(`vault: ${notes.size} notes`);
console.log(`skills description budget: ${descriptionChars} characters (~${Math.round(descriptionChars / 4)} tokens per session)`);
if (problems.length) { console.log(problems.join("\n")); process.exit(1); }
console.log("OK");
