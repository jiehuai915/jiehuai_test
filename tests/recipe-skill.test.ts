import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import test from "node:test";
import { generateRecipePromptItems, type RecipePromptInput } from "../lib/prompts";
import { createRecipeCopyFile } from "../lib/recipe-copy";

const root = join(__dirname, "..");
const cli = join(root, "skills", "recipe-prompt-assistant", "scripts", "generate.cjs");
const recipe = {
  recipeName: "宝宝南瓜蒸蛋",
  ingredients: "南瓜 80 克\n鸡蛋 1 个",
  steps: "1. 南瓜蒸软\n2. 与蛋液拌匀后蒸熟"
};

function run(input: object) {
  return spawnSync(process.execPath, [cli, "-"], { input: JSON.stringify(input), encoding: "utf8" });
}

const appDefaults = {
  ...recipe, flexibleTitle: "", flexibleDescription: "",
  styleId: "natural-light-photography", audienceType: "general"
} satisfies RecipePromptInput;

test("the standalone skill bundle matches the website source", () => {
  const result = spawnSync(process.execPath, [join(root, "scripts", "build-recipe-skill.cjs"), "--check"], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
});

test("the skill uses the exact default prompts without inferring the audience or generating copy", () => {
  const result = run(recipe);
  assert.equal(result.status, 0, result.stderr);
  const { prompts, copyFile } = JSON.parse(result.stdout);
  assert.deepEqual(prompts, generateRecipePromptItems(appDefaults));
  assert.equal(prompts.length, 4);
  assert.equal(copyFile, undefined);
  for (const { content } of prompts) assert.doesNotMatch(content, /受众重点：/);
});

test("the skill matches the website for manual audience rules, additional images, source pages, and copy", () => {
  const input = {
    ...appDefaults,
    styleId: "chinese-watercolor",
    audienceType: "baby-food",
    sourceCard: { enabled: true, attribution: "测试出处", excerpt: "测试摘录" },
    brandIntegration: { enabled: true, mode: "product", kind: "cookware", productName: "测试蒸锅", detail: "用来蒸南瓜" }
  } satisfies RecipePromptInput;
  const extra = { id: "extra-1", title: "质地细节", description: "呈现蒸熟的南瓜" };
  const result = run({ ...input, extraImages: [{ title: extra.title, description: extra.description }], includeCopy: true });
  assert.equal(result.status, 0, result.stderr);
  const { prompts, copyFile } = JSON.parse(result.stdout);
  assert.deepEqual(prompts, generateRecipePromptItems(input, {
    includeCover: true, includeIngredients: true, includeSteps: true, includeFlexible: true,
    stepsPerImage: null, extraFlexible: [extra], primarySupplementLast: true
  }));
  assert.deepEqual(prompts.map(({ id }: { id: string }) => id), ["cover", "ingredients", "steps", "extra-1", "source-card"]);
  assert.equal(prompts[2].content, generateRecipePromptItems(input)[2].content);
  assert.doesNotMatch(prompts[0].content, /80 克|测试蒸锅/);
  assert.doesNotMatch(prompts[4].content, /测试蒸锅/);
  assert.deepEqual(copyFile, createRecipeCopyFile(input));
});

test("the skill does not enable retained options marked disabled", () => {
  const result = run({
    ...recipe, sourceCard: { enabled: false, attribution: "旧出处" },
    brandIntegration: { enabled: false, productName: "旧产品" }
  });
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout).prompts, generateRecipePromptItems(appDefaults));
});

test("the skill reports incomplete required fields without returning partial prompts", () => {
  for (const [invalid, error] of [
    [{ recipeName: "栗子煨鸭\n步骤：慢煨" }, /单行菜名/],
    [{ ...recipe, sourceCard: { attribution: "测试出处" } }, /sourceCard.excerpt/],
    [{ ...recipe, includeCopy: "true" }, /includeCopy/],
    [{ ...recipe, extraImages: Array.from({ length: 101 }, () => ({})) }, /最多 100/]
  ] as const) {
    const result = run(invalid);
    assert.equal(result.status, 1);
    assert.equal(result.stdout, "");
    assert.match(result.stderr, error);
  }
});
