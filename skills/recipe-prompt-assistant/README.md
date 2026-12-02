# 菜谱提示词助手 Skill

把菜名、食材和步骤变成网站同款的菜谱配图提示词。默认四张，支持追加补充图、手选内容规则和无标题出处页。需要时，也能额外输出三种风格的小红书文案。

## 组成

```text
recipe-prompt-assistant/
├── SKILL.md                 Codex 入口：何时调用、如何处理输入和交付
├── README.md                安装、使用及维护说明
├── references/
│   ├── input.md             参数、画风 ID、出图和文案规则
│   └── example.json         可直接运行的真实菜谱格式示例
└── scripts/
    ├── generate.cjs         读取 JSON，返回各张图的提示词
    └── engine.cjs           从网站代码生成的独立模板包
```

## 在 Codex 里用

按 [Codex 技能目录说明](https://developers.openai.com/codex/skills/)，把完整的 `recipe-prompt-assistant` 目录安装到项目的 `.agents/skills/`，或安装到 `~/.agents/skills/` 供本机各项目使用。打开目标项目后，可用 `$recipe-prompt-assistant` 调用。

> $recipe-prompt-assistant 把下面的菜谱做成一组国风水彩提示词。用通用内容规则，额外加一张栗子质地图。只给提示词，不生图。

把实际菜谱接在这句话后面即可。只需要单张图时可以直接说「只给封面」；想要小红书文案或 TXT 文件时一并说明。开启出处页时，把已核实的出处和摘录一起给出。

## 在命令行用

需要 Node.js 18 或更新版本。不用打开网站，不用安装 npm 依赖，不需要 API Key，也不会上传菜谱。在 Skill 目录下运行：

```bash
node scripts/generate.cjs references/example.json
```

程序把 JSON 写到标准输出。要保留结果，可重定向到 `prompts.json`。字段和画风 ID 见 [输入与输出](references/input.md)。

## 同步网站更新

网站的 `lib/prompts.ts`、`lib/brand-integration.ts` 和 `lib/recipe-copy.ts` 是模板源头，不直接改打包生成的 `scripts/engine.cjs`。更新网站规则后，在仓库根目录运行：

```bash
node scripts/build-recipe-skill.cjs
npm test
```

单测会检查打包产物是否过期，并比较 Skill 与网站生成的结果。
