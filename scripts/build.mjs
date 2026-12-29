// Writes every generated file from skills/ and package.json.
// node scripts/build.mjs           write the files
// node scripts/build.mjs --check   change nothing, fail if a file is out of date
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");
const read = (path) => readFileSync(join(root, path), "utf8").replace(/\r\n/g, "\n");

function readSkill(name) {
  const match = read(`skills/${name}/SKILL.md`).match(/^---\n([\s\S]*?)\n---\n+([\s\S]*)$/);
  if (!match) throw new Error(`skills/${name}/SKILL.md has no frontmatter`);
  const description = match[1].match(/^description: >\n((?: {2}.*\n?)+)/m);
  if (!description) throw new Error(`skills/${name}/SKILL.md needs "description: >"`);
  return { name, description: description[1].replace(/\s+/g, " ").trim(), body: match[2].trimEnd() };
}

const skills = readdirSync(join(root, "skills")).sort().map(readSkill);
const main = skills.find((skill) => skill.name === "ailipin");
const rules = `# ailipin\n\n${main.body}\n`;
const withHeader = (header) => `---\n${header}\n---\n\n${rules}`;
const files = new Map();

// Always-on rules, one copy per tool
for (const path of ["AGENTS.md", ".agents/rules/ailipin.md", ".clinerules/ailipin.md", ".github/copilot-instructions.md"]) {
  files.set(path, rules);
}
files.set(".cursor/rules/ailipin.mdc", withHeader("description: ailipin, answer first and no fluff\nglobs:\nalwaysApply: true"));
files.set(".kiro/steering/ailipin.md", withHeader("title: ailipin\ninclusion: always"));
files.set(".qoder/rules/ailipin.md", withHeader("trigger: always_on"));
files.set(".windsurf/rules/ailipin.md", withHeader("trigger: always_on\ndescription: ailipin, answer first and no fluff"));

// Slash commands
for (const { name, description, body } of skills) {
  if (body.includes("'''")) throw new Error(`skills/${name}/SKILL.md cannot contain '''`);
  const summary = description.split(/(?<=\.) Use when/)[0];
  files.set(`commands/${name}.toml`, `description = ${JSON.stringify(summary)}\nprompt = '''\n${body}\n\n{{args}}\n'''\n`);
  files.set(`.opencode/command/${name}.md`, `---\ndescription: ${JSON.stringify(summary)}\n---\n\n${body}\n\n$ARGUMENTS\n`);
}

// One version number, taken from package.json
const { version } = JSON.parse(read("package.json"));
for (const path of [
  ".claude-plugin/plugin.json",
  ".codex-plugin/plugin.json",
  ".devin-plugin/plugin.json",
  ".github/plugin/plugin.json",
  ".grok-plugin/plugin.json",
  ".kimi-plugin/plugin.json",
  ".qoder-plugin/plugin.json",
  "gemini-extension.json",
]) {
  files.set(path, JSON.stringify({ ...JSON.parse(read(path)), version }, null, 2) + "\n");
}

const stale = [...files].filter(([path, text]) => !existsSync(join(root, path)) || read(path) !== text).map(([path]) => path);
const orphans = ["commands", ".opencode/command"]
  .flatMap((dir) => (existsSync(join(root, dir)) ? readdirSync(join(root, dir)).map((file) => `${dir}/${file}`) : []))
  .filter((path) => !files.has(path));

if (check) {
  for (const path of stale) console.error(`out of date: ${path}`);
  for (const path of orphans) console.error(`no matching skill: ${path}`);
  if (stale.length || orphans.length) {
    console.error("Run: npm run build");
    process.exit(1);
  }
  console.log(`${files.size} generated files are up to date`);
} else {
  for (const path of stale) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), files.get(path));
  }
  for (const path of orphans) rmSync(join(root, path));
  console.log(`${stale.length} written, ${orphans.length} removed, ${files.size} total`);
}
