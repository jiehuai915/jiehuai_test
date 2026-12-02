"use strict";

const { readFileSync } = require("node:fs");
const {
  ART_STYLES, DEFAULT_ART_STYLE_ID, hasRecipeDetailsInName,
  generateRecipePromptItems, createRecipeCopyFile
} = require("./engine.cjs");

const MAX_EXTRA_IMAGES = 100;

function record(value, field) {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error(`${field} 必须是对象。`);
  return value;
}

function text(value, field) {
  if (value === undefined) return "";
  if (typeof value !== "string") throw new Error(`${field} 必须是文本。`);
  return value;
}

function requiredText(value, field) {
  const trimmed = text(value, field).trim();
  if (!trimmed) throw new Error(`请填写 ${field}。`);
  return trimmed;
}

function choice(value, choices, field) {
  if (!choices.includes(value)) throw new Error(`${field} 须为 ${choices.join(" / ")} 之一。`);
  return value;
}

function optionalSection(value, field) {
  if (value === undefined) return undefined;
  const section = record(value, field);
  if (section.enabled !== undefined && typeof section.enabled !== "boolean") {
    throw new Error(`${field}.enabled 必须为 true 或 false。`);
  }
  return section.enabled === false ? undefined : section;
}

function generate(request) {
  const data = record(request, "输入");
  const recipeName = requiredText(data.recipeName, "recipeName（菜名）");
  if (hasRecipeDetailsInName(recipeName)) throw new Error("recipeName 只填写单行菜名；请将食材和做法分开。");

  const styleId = choice(data.styleId ?? DEFAULT_ART_STYLE_ID, ART_STYLES.map(({ id }) => id), "styleId");
  const audienceType = choice(data.audienceType ?? "general", ["general", "baby-food", "fitness-light-meal"], "audienceType");
  const source = optionalSection(data.sourceCard, "sourceCard");
  const brand = optionalSection(data.brandIntegration, "brandIntegration");
  const brandMode = brand && choice(brand.mode, ["reserve", "product"], "brandIntegration.mode");
  const input = {
    recipeName, styleId, audienceType,
    ingredients: text(data.ingredients, "ingredients"),
    steps: text(data.steps, "steps"),
    flexibleTitle: text(data.flexibleTitle, "flexibleTitle"),
    flexibleDescription: text(data.flexibleDescription, "flexibleDescription"),
    sourceCard: source && {
      enabled: true,
      attribution: requiredText(source.attribution, "sourceCard.attribution"),
      excerpt: requiredText(source.excerpt, "sourceCard.excerpt")
    },
    brandIntegration: brand && {
      enabled: true,
      mode: brandMode,
      kind: choice(brand.kind, ["ingredient", "cookware", "pairing"], "brandIntegration.kind"),
      productName: brandMode === "product" ? requiredText(brand.productName, "brandIntegration.productName") : "",
      detail: text(brand.detail, "brandIntegration.detail")
    }
  };

  const extraImages = data.extraImages ?? [];
  if (!Array.isArray(extraImages) || extraImages.length > MAX_EXTRA_IMAGES) {
    throw new Error(`extraImages 必须是数组，最多 ${MAX_EXTRA_IMAGES} 个补充图。`);
  }
  const extraFlexible = extraImages.map((value, index) => {
    const field = `extraImages[${index}]`;
    const image = record(value, field);
    return {
      id: `extra-${index + 1}`,
      title: text(image.title, `${field}.title`),
      description: text(image.description, `${field}.description`)
    };
  });
  if (data.includeCopy !== undefined && typeof data.includeCopy !== "boolean") {
    throw new Error("includeCopy 必须为 true 或 false。");
  }
  const prompts = generateRecipePromptItems(input, {
    includeCover: true, includeIngredients: true, includeSteps: true, includeFlexible: true,
    stepsPerImage: null, extraFlexible, primarySupplementLast: true
  });
  return data.includeCopy ? { prompts, copyFile: createRecipeCopyFile(input) } : { prompts };
}

const args = process.argv.slice(2);
const usage = "用法：node scripts/generate.cjs <输入 JSON 文件 | ->";
if (args.length === 1 && ["--help", "-h"].includes(args[0])) {
  console.log(usage);
} else {
  try {
    if (args.length !== 1 || (args[0].startsWith("-") && args[0] !== "-")) throw new Error(usage);
    const raw = readFileSync(args[0] === "-" ? 0 : args[0], "utf8").replace(/^\uFEFF/, "");
    console.log(JSON.stringify(generate(JSON.parse(raw)), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
