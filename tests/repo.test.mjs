import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(root, path), "utf8");
const skills = readdirSync(join(root, "skills"));
const tracked = readdirSync(root, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => join(entry.parentPath, entry.name).slice(root.length + 1).replaceAll("\\", "/"))
  .filter((path) => !/^(\.git|node_modules)\//.test(path));

test("generated files match skills/", () => {
  execFileSync(process.execPath, [join(root, "scripts/build.mjs"), "--check"], { stdio: "pipe" });
});

test("each skill is named after its folder and has a usable description", () => {
  for (const name of skills) {
    const text = read(`skills/${name}/SKILL.md`);
    assert.match(text, new RegExp(`^---\\nname: ${name}\\n`));
    const description = text.match(/description: >\n((?: {2}.*\n)+)/)[1].replace(/\s+/g, " ").trim();
    assert.ok(description.length <= 1024, `${name}: description is too long`);
    assert.match(description, /Use when/, `${name}: description must say when to use it`);
  }
});

test("each skill is listed in the README and the help card", () => {
  for (const name of skills) {
    assert.ok(read("README.md").includes(`\`/${name}\``), `README.md: ${name}`);
    assert.ok(read("skills/ailipin-help/SKILL.md").includes(`\`${name}\``), `help card: ${name}`);
  }
});

test("JSON files parse and the paths inside them exist", () => {
  const visit = (file, value) => {
    if (typeof value === "string" && value.startsWith("./")) assert.ok(existsSync(join(root, value)), `${file}: ${value}`);
    else if (value && typeof value === "object") Object.values(value).forEach((item) => visit(file, item));
  };
  for (const file of tracked.filter((path) => path.endsWith(".json"))) visit(file, JSON.parse(read(file)));
});

test("links between docs work", () => {
  for (const file of tracked.filter((path) => path.endsWith(".md"))) {
    for (const [, link] of read(file).matchAll(/\]\((?!https?:|#)([^)#\s]+)/g)) {
      assert.ok(existsSync(join(root, dirname(file), link)), `${file}: ${link}`);
    }
  }
});
