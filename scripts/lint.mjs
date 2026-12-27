#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const skipDirs = new Set(["node_modules", ".git", "dist", "target"]);

function collectFiles(dir, exts) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skipDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

/** Check that CSS braces are balanced, ignoring comments and quoted strings. */
function checkCssBraces(content) {
  let depth = 0;
  let inComment = false;
  let quote = null;

  for (let i = 0; i < content.length; i += 1) {
    const ch = content[i];
    const next = content[i + 1];

    if (inComment) {
      if (ch === "*" && next === "/") {
        inComment = false;
        i += 1;
      }
      continue;
    }

    if (quote) {
      if (ch === "\\") {
        i += 1;
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }

    if (ch === "/" && next === "*") {
      inComment = true;
      i += 1;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === "{") {
      depth += 1;
    } else if (ch === "}") {
      depth -= 1;
      if (depth < 0) return "Unexpected closing brace '}'";
    }
  }

  if (inComment) return "Unterminated CSS comment";
  if (quote) return `Unterminated string literal (${quote})`;
  if (depth !== 0) return `Unclosed brace '{' (${depth} unclosed)`;
  return null;
}

let errors = 0;

const jsFiles = [
  ...collectFiles(path.join(root, "src"), [".js", ".mjs"]),
  ...collectFiles(path.join(root, "scripts"), [".js", ".mjs"]),
  ...collectFiles(path.join(root, "demo", "src"), [".js", ".mjs"]),
  path.join(root, "vite.config.js"),
  path.join(root, "demo", "vite.config.js"),
].filter((f) => fs.existsSync(f));

for (const file of jsFiles) {
  const res = spawnSync(process.execPath, ["--check", file], { encoding: "utf-8" });
  if (res.status !== 0) {
    console.error(`Syntax error in ${path.relative(root, file)}:\n${res.stderr}`);
    errors += 1;
  }
}

const jsxFiles = [
  ...collectFiles(path.join(root, "src"), [".jsx"]),
  ...collectFiles(path.join(root, "demo", "src"), [".jsx"]),
];

let esbuild = null;
try {
  esbuild = await import("esbuild");
} catch {
  // Optional when running outside an installed node_modules environment
}

if (esbuild && jsxFiles.length > 0) {
  for (const file of jsxFiles) {
    try {
      esbuild.transformSync(fs.readFileSync(file, "utf-8"), {
        loader: "jsx",
        sourcefile: file,
      });
    } catch (err) {
      console.error(`JSX syntax error in ${path.relative(root, file)}:\n${err.message}`);
      errors += 1;
    }
  }
}

const cssFiles = [
  ...collectFiles(path.join(root, "src"), [".css"]),
  ...collectFiles(path.join(root, "demo", "src"), [".css"]),
];

for (const file of cssFiles) {
  const cssErr = checkCssBraces(fs.readFileSync(file, "utf-8"));
  if (cssErr) {
    console.error(`CSS error in ${path.relative(root, file)}: ${cssErr}`);
    errors += 1;
  }
}

const jsonFiles = Array.from(
  new Set([
    path.join(root, "package.json"),
    path.join(root, ".devcontainer", "devcontainer.json"),
    ...collectFiles(path.join(root, "demo"), [".json"]),
  ])
).filter((f) => fs.existsSync(f));

for (const full of jsonFiles) {
  try {
    JSON.parse(fs.readFileSync(full, "utf-8"));
  } catch (err) {
    console.error(`Invalid JSON in ${path.relative(root, full)}: ${err.message}`);
    errors += 1;
  }
}

const textFiles = collectFiles(root, [
  ".js",
  ".mjs",
  ".jsx",
  ".ts",
  ".d.ts",
  ".css",
  ".json",
  ".md",
  ".yml",
  ".yaml",
  ".rs",
  ".html",
]);
const markerRegex = /^(<<<<<<< |=======\r?$|>>>>>>> )/m;
for (const file of textFiles) {
  const content = fs.readFileSync(file, "utf-8");
  if (markerRegex.test(content)) {
    console.error(`Merge conflict marker detected in ${path.relative(root, file)}`);
    errors += 1;
  }
}

if (errors > 0) {
  console.error(`Lint failed with ${errors} error(s).`);
  process.exit(1);
}

const jsxSummary = esbuild ? `${jsxFiles.length} JSX files, ` : "";
console.log(
  `Lint passed (${jsFiles.length} JS/MJS files, ${jsxSummary}${cssFiles.length} CSS files, ${jsonFiles.length} JSON files checked).`
);
