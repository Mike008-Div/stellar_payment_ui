
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import * as publicApi from "../index.js";

const typeEntry = readFileSync("src/index.d.ts", "utf-8");

function getTypeScriptExports(source) {
  const exports = [];
  const pattern = /export\s+declare\s+(?:const|function)\s+(\w+)/g;

  for (const match of source.matchAll(pattern)) {
    exports.push(match[1]);
  }

  return exports.sort();
}

describe("Public API export parity", () => {
  it("keeps JavaScript exports and TypeScript declarations in sync", () => {
    const jsExports = Object.keys(publicApi).sort();
    const typeExports = getTypeScriptExports(typeEntry);

    expect(typeExports).toEqual(jsExports);
  });
});
