"use strict";

const { readFileSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");
const ts = require("typescript");

const root = join(__dirname, "..");
const destination = join(root, "skills", "recipe-prompt-assistant", "scripts", "engine.cjs");
const modules = ["brand-integration", "prompts", "recipe-copy"];
const factories = modules.map((name) => {
  const fileName = join(root, "lib", name + ".ts");
  const { outputText } = ts.transpileModule(readFileSync(fileName, "utf8"), {
    fileName,
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017, newLine: ts.NewLineKind.LineFeed }
  });
  return `  "./${name}": function (module, exports, require) {\n${outputText.trimEnd()}\n  }`;
});

const bundle = `"use strict";
// Generated from lib/ by scripts/build-recipe-skill.cjs. Do not edit.

const factories = {
${factories.join(",\n")}
};
const cache = new Map();

function load(id) {
  if (!Object.hasOwn(factories, id)) throw new Error("Unknown bundled module: " + id);
  if (!cache.has(id)) {
    const module = { exports: {} };
    cache.set(id, module);
    factories[id](module, module.exports, load);
  }
  return cache.get(id).exports;
}

module.exports = { ...load("./prompts"), createRecipeCopyFile: load("./recipe-copy").createRecipeCopyFile };
`;

const args = process.argv.slice(2);
if (args.length === 0) {
  writeFileSync(destination, bundle, "utf8");
} else if (args.length === 1 && args[0] === "--check") {
  if (readFileSync(destination, "utf8") !== bundle) {
    console.error("Skill engine is out of date. Run: node scripts/build-recipe-skill.cjs");
    process.exitCode = 1;
  }
} else {
  console.error("Usage: node scripts/build-recipe-skill.cjs [--check]");
  process.exitCode = 1;
}
