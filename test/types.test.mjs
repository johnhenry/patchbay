import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Runtime values each declaration file promises, following `export * from`.
function declared(file) {
  const source = readFileSync(new URL(`../src/${file}`, import.meta.url), "utf8");
  const names = [...source.matchAll(/^export (?:declare )?(?:function|const|class) (\w+)/gm)].map((m) => m[1]);
  for (const m of source.matchAll(/^export \* from "\.\/([\w-]+)\.js";/gm)) names.push(...declared(`${m[1]}.d.ts`));
  return names;
}

for (const name of ["index", "viewport", "wires"]) {
  test(`${name}.d.ts declares exactly what ${name}.mjs exports`, async () => {
    const runtime = Object.keys(await import(`../src/${name}.mjs`)).sort();
    assert.deepEqual(declared(`${name}.d.ts`).sort(), runtime);
  });
}
