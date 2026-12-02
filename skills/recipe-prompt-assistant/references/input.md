# 输入与输出

`scripts/generate.cjs` 接收一个 UTF-8 JSON 对象。必填 `recipeName`；未填写的食材和步骤不补写。多行文本在 JSON 中用 `\n` 分隔。

| 字段 | 用途 |
| --- | --- |
| `recipeName` | 单行菜名或饮品名，不拼接简介和做法 |
| `ingredients`、`steps` | 原食材清单、原步骤，可留空 |
| `styleId` | 画风 ID；默认 `natural-light-photography` |
| `audienceType` | `general`、`baby-food` 或 `fitness-light-meal`；默认 `general` |
| `flexibleTitle`、`flexibleDescription` | 定制最后一张；不填则展示成品细节 |
| `extraImages` | 0 到 100 个补充图对象，每个可填 `title`、`description`。输入顺序即出图顺序 |
| `sourceCard` | 出处页，须提供 `attribution` 和 `excerpt`；开启时替换普通最后一张 |
| `brandIntegration` | 可选品牌融入，字段见下文 |
| `includeCopy` | 是否同时返回三种风格的小红书文案 TXT 数据，默认 `false` |

## 画风速查

| 选项 | `styleId` |
| --- | --- |
| 真实美食摄影 · 自然光 | `natural-light-photography` |
| 真实美食摄影 · 棚拍 | `commercial-food-photography` |
| 日系光影动画 | `cinematic-surreal-animation` |
| 国风水彩 | `chinese-watercolor` |
| 软陶 3D | `soft-3d-clay` |
| 杂志拼贴 | `magazine-collage-journal` |
| 彩铅手绘 | `colored-pencil` |
| 复古漫画 | `retro-comic` |

旧草稿中其余画风 ID 仍接受，但不作为新菜谱的默认推荐。画风只决定画面媒介，不决定内容规则。

## 可选图和品牌

- `sourceCard` 例：`{"attribution":"使用用户给出的作品出处","excerpt":"使用用户给出的原文摘录"}`。这只是结构示意，实际使用时不要把占位内容当真实来源。
- `brandIntegration` 的 `mode` 为 `reserve`（无品牌预留）或 `product`（已有产品）。`kind` 为 `ingredient`（食材图）、`cookware`（步骤图）或 `pairing`（补充图），可填 `detail`；`product` 必须填 `productName`。
- 不提供出处或品牌时，省略对应字段。两者也可用 `enabled: false` 明确关闭。品牌只融入已有内页，不挤到封面或出处页；没有相应场景就不放。不编品牌、包装、亲测体验或功效。

## 返回内容

`prompts` 是有序数组，每项含 `id`、`title`、`content`，可直接复制 `content` 去生图。启用 `includeCopy` 才返回 `copyFile`，包含建议文件名与 UTF-8 TXT 正文。正文里有日常分享、实用教程和食欲种草三版；适用的品牌备注单独列在正文之外。

运行示例见 [example.json](example.json)。
