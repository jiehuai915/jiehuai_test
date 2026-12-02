"use strict";
// Generated from lib/ by scripts/build-recipe-skill.cjs. Do not edit.

const factories = {
  "./brand-integration": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBrandIntegration = getBrandIntegration;
exports.buildBrandVisualRule = buildBrandVisualRule;
exports.buildBrandCopyLine = buildBrandCopyLine;
exports.buildBrandFileNote = buildBrandFileNote;
function getBrandIntegration(value) {
    if (!(value === null || value === void 0 ? void 0 : value.enabled))
        return null;
    const productName = value.productName.replace(/\s+/g, " ").trim();
    if (value.mode === "product" && !productName)
        return null;
    return Object.assign(Object.assign({}, value), { productName, detail: value.detail.trim() });
}
function buildBrandVisualRule(integration) {
    const scenes = {
        ingredient: "沿用原食材图的备料场景，将对应产品及相关食材安排在画面中部的自然取用位置，量杯、原料与操作痕迹围绕它衔接；包装完整可辨，与其他食材共同组成备料现场",
        cookware: "从本图已有的制作动作中选择真正需要器具的环节，将正在使用的器具安排在画面中部，保留手部操作、食材变化和生活痕迹，操作动作避开关键标识；不为了露出产品改动做法",
        pairing: "沿用本图原有内容，在画面中部组织成品与配餐的上桌关系；明确提供了餐搭产品时，让产品靠近成品且完整可辨，不改变菜谱本身的食材与步骤"
    };
    return [
        "场景融入：本组仅此图安排一个合作场景，合作产品优先位于画面中部，与菜品或实际制作动作共同形成视觉重点，其他图片不重复安排产品露出。",
        integration.mode === "reserve"
            ? "当前为无品牌预留：只优化原有场景的构图与取用关系，不虚构品牌、包装、商标或额外食材；画面应像完整的日常菜谱，不出现空白广告框或占位产品。"
            : `本次产品：${integration.productName}。它是用户补充的场景信息；食材类仅对应原清单中已有的食材，厨具类仅服务已有动作，餐搭类仅作为配餐。品牌名至多在一个自然可见位置出现一次；没有包装参考时不杜撰包装文字、认证或商标，准确包装与标识应在后期使用真实素材。`,
        scenes[integration.kind],
        integration.detail ? `用户提供的场景细节：${integration.detail}` : "",
        "露出方式：保持所选画风、原有标题和跨图一致性；产品主体完整可辨，包装正面或关键标识自然朝向镜头且清楚可见，不被其他物体遮挡，不裁切到画外；大小与真实使用场景相称，不遮住菜品、步骤或标题。无品牌预留时，沿用相关原食材或器具组织中部构图，不凭空生成产品。保持自然用光，不添加独立产品特写、聚光底座、卖点贴纸、品牌大标题、购买口令、价格或重复标识。原图食材标注保留通用名称。不得虚构亲测经历、口感结论、营养功效、适龄承诺或安全背书；不在图片上写合作招募、广告位或虚位以待。"
    ].filter(Boolean).join("\n");
}
function buildBrandCopyLine(value, existingContent = "") {
    const integration = getBrandIntegration(value);
    if (!integration || integration.mode !== "product")
        return "";
    const { productName, detail, kind } = integration;
    if (existingContent.includes(productName))
        return detail.includes(productName) ? "" : detail;
    if (detail.includes(productName))
        return detail;
    if (detail)
        return `${productName}，${detail}`;
    const sentence = kind === "pairing"
        ? `这次上桌，还搭配了${productName}。`
        : `这次用的是${productName}。`;
    return sentence;
}
function buildBrandFileNote(value) {
    const integration = getBrandIntegration(value);
    if (!integration)
        return "";
    if (integration.mode === "product") {
        return "发布备注（不属于正文）\n如本篇为商业合作，请按平台要求标注商业合作。文案中的使用细节需与实际拍摄一致。";
    }
    const notes = {
        ingredient: "食材图沿用原有备料场景，在画面中部为相关食材组织自然的取用位置；实际合作时用对应产品替换原食材包装，产品完整、关键标识清楚可见。",
        cookware: "在一道原有制作步骤中，将正在使用的器具安排在画面中部，让产品和关键标识清楚可见；实际合作时替换该器具，不额外编造操作。",
        pairing: "补充图在画面中部组织成品与餐搭的位置，维持一餐的生活感；有明确的配餐产品后再加入画面，产品完整、关键标识清楚可见。"
    };
    return `拍摄备注（不属于正文）\n${notes[integration.kind]}\n预留阶段不编写品牌推荐语，图片不显示合作招募或广告占位文字。${integration.detail ? `\n场景细节：${integration.detail}` : ""}`;
}
  },
  "./prompts": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ART_STYLES = exports.ART_STYLE_CHOICES = exports.DEFAULT_ART_STYLE_ID = void 0;
exports.hasRecipeDetailsInName = hasRecipeDetailsInName;
exports.generateRecipePrompts = generateRecipePrompts;
exports.getRecipeImageCount = getRecipeImageCount;
exports.generateRecipePromptItems = generateRecipePromptItems;
exports.recommendArtStyle = recommendArtStyle;
exports.recommendSelectableArtStyle = recommendSelectableArtStyle;
exports.splitRecipeSteps = splitRecipeSteps;
const brand_integration_1 = require("./brand-integration");
exports.DEFAULT_ART_STYLE_ID = "natural-light-photography";
exports.ART_STYLE_CHOICES = [
    { label: "常用画风", styles: [
            { id: exports.DEFAULT_ART_STYLE_ID, label: "真实美食摄影" },
            { id: "cinematic-surreal-animation", label: "日系光影动画" },
            { id: "chinese-watercolor", label: "国风水彩" },
            { id: "soft-3d-clay", label: "软陶 3D" },
            { id: "magazine-collage-journal", label: "杂志拼贴" }
        ] },
    { label: "更多画风", styles: [
            { id: "colored-pencil", label: "彩铅手绘" },
            { id: "retro-comic", label: "复古漫画" }
        ] }
];
exports.ART_STYLES = [
    {
        id: "cinematic-surreal-animation",
        name: "日系超现实光影动画风",
        description: "清透的 2D 动画背景美术，通透流体与有层次的明亮光影，色彩鲜明但控制光斑密度；保持二维绘制感，不混用摄影镜头或 3D 模型质感"
    },
    {
        id: "hand-drawn-fantasy-animation",
        name: "手绘奇幻动画风",
        description: "童话绘本式 2D 手绘，粉彩与不透明水粉笔触，温暖配色，柔和轮廓，少量故事感环境；以可见手绘笔触区别于摄影与光影动画，不添加虚构食材"
    },
    {
        id: "chinese-watercolor",
        name: "国风水彩插画风",
        description: "宣纸肌理，水墨勾线与淡彩湿画晕染，轻透色层与留白构图，东方餐桌美学；保持纸上水彩媒介，不混用油亮摄影材质或立体模型"
    },
    {
        id: "retro-comic",
        name: "复古漫画风",
        description: "粗墨线轮廓，半色调印刷网点，少量高对比专色，漫画式动感构图；保持平面印刷质感，不使用真实摄影或光滑 3D 渲染，主体边界清晰"
    },
    {
        id: "soft-3d-clay",
        name: "轻拟物 3D 黏土风",
        description: "哑光软黏土 3D 模型，圆润形体，轻微手工压痕，柔和接触阴影与低饱和糖果色；食物造型可辨认，不混用真实食品表皮、毛毡纤维或镜面塑料"
    },
    {
        id: "magazine-collage-journal",
        name: "杂志拼贴手账风",
        description: "真实食物剪贴与纸片拼贴组合，清晰剪裁边缘，轻微纸层投影，杂志版式和手账式标注；装饰克制，步骤图保持顺序可读，不堆叠无关贴纸"
    },
    {
        id: "commercial-food-photography",
        name: "商业美食摄影风",
        description: "专业商业食物摄影，受控侧光与柔光，高分辨率真实食材纹理，精致摆盘与适度浅景深；食物主体完整清楚，不使用插画描边或模型材质"
    },
    {
        id: "natural-light-photography",
        name: "自然光家常摄影风",
        description: "窗边柔和自然光，生活化俯拍或平视，真实家常分量与朴素餐具，低对比自然色彩，食物与操作细节清楚；不过度商业修饰，不混用插画或 3D 模型"
    },
    {
        id: "colored-pencil",
        name: "彩铅食谱插画风",
        description: "纸上彩色铅笔绘制，可见细密排线、叠色与纸纹，柔和色彩，保留食材轮廓和切面细节；不使用水彩晕染、摄影景深或立体渲染"
    },
    {
        id: "monochrome-line-art",
        name: "黑白线描食谱风",
        description: "白底黑墨线稿，清晰轮廓与少量排线明暗，食材结构准确，留白充足；仅用黑白灰，不添加彩色填充、摄影纹理或厚重阴影"
    },
    {
        id: "needle-felt",
        name: "羊毛毡手作风",
        description: "以羊毛毡模型表现可识别的食物造型，可见细密短绒纤维与针毡手作纹理，柔和棚拍光和接触阴影；不用光滑黏土或真实食品表皮材质"
    },
    {
        id: "low-poly-3d",
        name: "低多边形 3D 风",
        description: "低多边形 3D 几何建模，清楚可见的平面切面与硬朗转折，简洁色块，正交视角与柔和投影；保留食物识别特征，不使用圆润黏土、毛绒纤维或写实贴图"
    },
    {
        id: "flat-infographic",
        name: "扁平信息图风",
        description: "二维矢量感扁平图形，有限色板，几何化但可辨认的食物轮廓，清晰网格和独立文字区；不使用渐变、摄影纹理或 3D 阴影，不增加输入以外的数据和标签"
    },
    {
        id: "pixel-art",
        name: "复古像素游戏风",
        description: "复古游戏像素美术，可见方形像素网格、阶梯状边缘、有限色板与少量像素抖动；食物造型可辨认，不使用平滑渐变、抗锯齿插画或真实摄影，中文标注独立清晰排版"
    }
];
function hasRecipeDetailsInName(recipeName) {
    return /[\r\n]/.test(recipeName.trim())
        || /(?:食材(?:清单|准备)?|处理食材|配料|制作步骤|烹饪步骤|制作方法|步骤|做法)\s*[:：]/.test(recipeName)
        || /(?:1[.．、)）]|一、)\s*\p{Script=Han}[\s\S]*?(?:2[.．、)）]|二、)\s*\p{Script=Han}/u.test(recipeName)
        || /(?:[。；]\s*[^。；\s]+){2}/.test(recipeName);
}
function generateRecipePrompts(input) {
    const items = generateRecipePromptItems(input);
    if (items.length === 0) {
        return {
            cover: "",
            ingredients: "",
            steps: "",
            flexible: ""
        };
    }
    return {
        cover: items[0].content,
        ingredients: items[1].content,
        steps: items[2].content,
        flexible: items[3].content
    };
}
function createPromptContext(input) {
    var _a;
    return {
        recipeName: input.recipeName.trim(),
        ingredients: normalizeMultilineText(input.ingredients),
        steps: normalizeMultilineText(input.steps),
        stepCount: splitRecipeSteps(input.steps).length,
        flexibleTitle: input.flexibleTitle.trim(),
        flexibleDescription: normalizeMultilineText(input.flexibleDescription),
        style: getArtStyle(input.styleId),
        audienceType: (_a = input.audienceType) !== null && _a !== void 0 ? _a : "general"
    };
}
function getStepGroups(steps, stepsPerImage) {
    const items = splitRecipeSteps(steps);
    const size = Number.isFinite(stepsPerImage) ? Math.max(1, Math.min(6, Math.floor(stepsPerImage))) : 4;
    if (items.length === 0)
        return [[]];
    const groups = [];
    for (let index = 0; index < items.length; index += size) {
        groups.push(items.slice(index, index + size));
    }
    return groups;
}
function planRecipeImages(steps, options) {
    const plan = [];
    if (!options || options.includeCover)
        plan.push({ kind: "cover" });
    if (!options || options.includeIngredients)
        plan.push({ kind: "ingredients" });
    if (!options || options.includeSteps) {
        if ((options === null || options === void 0 ? void 0 : options.stepsPerImage) == null) {
            plan.push({ kind: "steps" });
        }
        else {
            const groups = getStepGroups(steps, options.stepsPerImage);
            groups.forEach((group, index) => plan.push({ kind: "step-page", group, index: index + 1, total: groups.length }));
        }
    }
    const includePrimary = !options || options.includeFlexible;
    if (includePrimary && !(options === null || options === void 0 ? void 0 : options.primarySupplementLast))
        plan.push({ kind: "primary" });
    options === null || options === void 0 ? void 0 : options.extraFlexible.forEach((image, index) => plan.push({ kind: "extra", image, index: index + 1 }));
    if (includePrimary && (options === null || options === void 0 ? void 0 : options.primarySupplementLast))
        plan.push({ kind: "primary" });
    return plan;
}
function getRecipeImageCount(steps, options) {
    return planRecipeImages(steps, options).length;
}
function generateRecipePromptItems(input, options) {
    if (!input.recipeName.trim() || hasRecipeDetailsInName(input.recipeName))
        return [];
    const context = createPromptContext(input);
    const items = planRecipeImages(input.steps, options).map((slot) => {
        switch (slot.kind) {
            case "cover": return { id: "cover", title: "封面 Prompt", content: buildCoverPrompt(context) };
            case "ingredients": return { id: "ingredients", title: "食材 Prompt", content: buildIngredientsPrompt(context) };
            case "steps": return { id: "steps", title: "步骤 Prompt", content: buildStepsPrompt(context) };
            case "primary": return buildPrimarySupplementPrompt(context, input.sourceCard);
            case "step-page": {
                const { group, index, total } = slot;
                return {
                    id: `steps-${index}`,
                    title: total === 1 ? "步骤 Prompt" : `步骤 ${index}/${total} Prompt`,
                    content: buildStepsPrompt(Object.assign(Object.assign({}, context), { steps: group.join("；"), stepCount: group.length, stepPage: { index, total } }))
                };
            }
            case "extra": {
                const { image, index } = slot;
                const title = image.title.trim() || `补充图 ${index}`;
                return {
                    id: image.id, title: `${title} Prompt`,
                    content: buildFlexiblePrompt(Object.assign(Object.assign({}, context), { flexibleTitle: title, flexibleDescription: normalizeMultilineText(image.description) }))
                };
            }
        }
    });
    return applyBrandIntegration(items, input);
}
function buildPrimarySupplementPrompt(context, sourceCard) {
    if (sourceCard === null || sourceCard === void 0 ? void 0 : sourceCard.enabled) {
        return {
            id: "source-card",
            title: "出处彩蛋 Prompt",
            content: buildSourceCardPrompt(context, sourceCard)
        };
    }
    const title = context.flexibleTitle || (context.flexibleDescription ? "灵活补充图" : "成品细节");
    const description = context.flexibleDescription || "近距离展示成品的质地、层次与摆盘，不添加未提供的食材或步骤";
    return { id: "flexible", title: `${title} Prompt`, content: buildFlexiblePrompt(Object.assign(Object.assign({}, context), { flexibleTitle: title, flexibleDescription: description })) };
}
function applyBrandIntegration(items, input) {
    var _a;
    const integration = (0, brand_integration_1.getBrandIntegration)(input.brandIntegration);
    if (!integration)
        return items;
    const target = integration.kind === "pairing"
        ? (_a = items.find((item) => item.id === "flexible")) !== null && _a !== void 0 ? _a : items.find((item) => item.id.startsWith("extra-"))
        : items.find((item) => {
            if (integration.kind === "ingredient")
                return item.id === "ingredients" && input.ingredients.trim();
            return (item.id === "steps" || item.id.startsWith("steps-")) && input.steps.trim();
        });
    // Omit the scene if the relevant image was excluded; never move it onto the cover.
    if (!target)
        return items;
    return items.map((item) => {
        if (item.id !== target.id)
            return item;
        const lines = item.content.split("\n");
        lines.splice(lines.length - 1, 0, (0, brand_integration_1.buildBrandVisualRule)(integration));
        return Object.assign(Object.assign({}, item), { content: lines.join("\n") });
    });
}
function recommendArtStyle(input) {
    if (input.audienceType === "baby-food")
        return getArtStyle("soft-3d-clay");
    if (input.audienceType === "fitness-light-meal")
        return getArtStyle("commercial-food-photography");
    const content = `${input.recipeName} ${input.ingredients} ${input.steps}`;
    const explicitStyles = [
        { pattern: /像素|pixel|8-bit/i, id: "pixel-art" },
        { pattern: /低多边形|low.poly|几何/i, id: "low-poly-3d" },
        { pattern: /羊毛毡|毛毡|needle.felt/i, id: "needle-felt" },
        { pattern: /彩铅|colored.pencil/i, id: "colored-pencil" },
        { pattern: /黑白线描|线描|line.art/i, id: "monochrome-line-art" },
        { pattern: /扁平|信息图|infographic/i, id: "flat-infographic" },
        { pattern: /家常|家常菜|自然光|日常记录/, id: "natural-light-photography" }
    ];
    const explicitStyle = explicitStyles.find(({ pattern }) => pattern.test(content));
    if (explicitStyle)
        return getArtStyle(explicitStyle.id);
    if (/(冰饮|冰品|冻冻|果茶|奶茶|椰|芒果|西瓜|柠檬|饮品|果汁)/.test(content)) {
        return getArtStyle("cinematic-surreal-animation");
    }
    if (/(茶|粥|汤|银耳|薏米|红豆|绿豆|桂花|莲子|山药)/.test(content)) {
        return getArtStyle("chinese-watercolor");
    }
    if (/(猎奇|反差|创意搭配|炸|辣|麻辣|烧烤|汉堡|薯条|小吃)/.test(content)) {
        return getArtStyle("retro-comic");
    }
    if (/(合集|手账|拼贴|打卡|灵感)/.test(content)) {
        return getArtStyle("magazine-collage-journal");
    }
    if (/(便当|早餐|蛋糕|布丁)/.test(content)) {
        return getArtStyle("soft-3d-clay");
    }
    return getArtStyle("commercial-food-photography");
}
function recommendSelectableArtStyle(input) {
    var _a;
    const alternatives = {
        "commercial-food-photography": exports.DEFAULT_ART_STYLE_ID,
        "hand-drawn-fantasy-animation": "cinematic-surreal-animation",
        "monochrome-line-art": "colored-pencil",
        "needle-felt": "soft-3d-clay",
        "low-poly-3d": "soft-3d-clay",
        "flat-infographic": "magazine-collage-journal",
        "pixel-art": "retro-comic"
    };
    const suggested = recommendArtStyle(input).id;
    return (_a = alternatives[suggested]) !== null && _a !== void 0 ? _a : suggested;
}
function buildCoverPrompt(context) {
    const coverTitle = getCoverTitle(context.recipeName);
    return [
        `【封面图 Prompt】`,
        `标题结构：画面正上方正中央只显示中文菜名「${coverTitle}」，不出现英文菜名、英文副标题、英文标签或其他英文文字；标题字体与所选画风相协调，清晰可读，不遮挡主体。`,
        `风格描述：${context.style.name}；${context.style.description}。优先保证主体清晰，控制粒子、光斑和装饰密度，避免画面过闪。`,
        `主体描述：成品「${coverTitle}」作为唯一视觉主角，摆放在画面中心偏下位置，轮廓明确，层次清楚，食材质感可辨认；人物如出现只能作为远景或侧后方辅助，不可抢视觉焦点。`,
        `信息限制：封面不展示食材克数、重量、用量、热量、卡路里或其他营养数值，不添加营养角标、营养图标或数据表格；食材用量仅在食材图中标注，封面以菜名和成品为主。`,
        buildAudienceVisualRule(context, "cover"),
        buildConsistencyRule(context, coverTitle),
        `环境描述：背景保持弱化和简洁，使用低对比环境色衬托主体，不出现与菜谱无关的辅料或道具。`,
        `细节：严格使用所选画风的材质与明暗语言表现食材层次，不强制使用写实摄影光影；冷饮可表现少量冷凝水与冰感，热食可表现轻微热气；画面必须包含一个不抢主体的小姜饼人彩蛋。`,
        `参数：完整中文 Prompt，主体清晰，背景弱化，比例为 3:4。`
    ].filter(Boolean).join("\n");
}
function buildIngredientsPrompt(context) {
    return [
        `【食材图 Prompt】`,
        `标题结构：画面正上方正中央显示「食材准备」，标题字体与食材内容有关联，可融入小份量食材、气泡、水滴、餐具或木纹元素；标题清晰可读。`,
        `风格描述：${context.style.name}；${context.style.description}。整体干净、可读、少噪声，避免过度炫光。`,
        `主体描述：严格完整呈现用户提供的所需食材：${context.ingredients || "用户未提供食材，画面不得自行添加未提及食材"}。食材按类别分区摆放，层次清楚，大小关系自然，每种食材都能被识别。`,
        buildAudienceVisualRule(context, "ingredients"),
        buildConsistencyRule(context),
        `环境描述：使用简洁桌面或料理台作为背景，背景纹理弱化，不能抢食材主体。`,
        `细节：在食材旁使用黑色手写体中文名称标注，严禁使用指向线；强调食材的新鲜度、形状、颜色和材质差异；画面必须包含一个不遮挡食材的小姜饼人彩蛋。`,
        `参数：完整中文 Prompt，严格忠于用户食材，不添加未提及辅料，比例为 3:4。`
    ].filter(Boolean).join("\n");
}
function splitRecipeSteps(steps) {
    return steps
        .split(/\r?\n|[；;。]|(?:^|\s+)(?:\d+[.、)）](?!\d)|第[一二三四五六七八九十\d]+步[：:]?)/)
        .map((step) => step.trim())
        .filter(Boolean);
}
function buildStepsPrompt(context) {
    const isLastPage = !context.stepPage || context.stepPage.index === context.stepPage.total;
    const title = context.stepPage && context.stepPage.total > 1 ? `制作步骤 ${context.stepPage.index}/${context.stepPage.total}` : "制作步骤";
    const layout = context.stepCount === 0
        ? "未提供步骤，不生成动作分格，也不编造制作流程。"
        : `安排 ${Math.min(context.stepCount, 6)} 个连续动作画面${context.stepCount > 6 ? "，仅合并相邻且可连贯呈现的动作，全部原始步骤必须在分格或对应文字中有所体现" : "，按输入步骤逐格呈现，不凑格或添加动作"}；保留用户提供的时间、温度和关键状态，不编造数值。`;
    return [
        `【${title}图 Prompt】`,
        `标题结构：画面正上方正中央显示「${title}」，标题字体与制作动作有关联，可融入搅拌轨迹、蒸汽、水滴、容器轮廓或食材切面元素；标题清晰可读。`,
        `风格描述：${context.style.name}；${context.style.description}。画面以直观动作为核心，光效克制，背景弱化。${context.style.id === "magazine-collage-journal" ? "剪贴边缘和纸纹只作陪衬，不跨步骤分格；编号和文字各自留在本格的干净区域。" : ""}`,
        `主体描述：视觉化呈现用户提供的制作步骤：${context.steps || "用户未提供步骤，画面不得自行编造制作流程"}。${layout}动作顺序必须符合用户输入，不更改制作逻辑；${isLastPage ? "最后一步的成品外观必须与同组封面成品保持一致" : "本图仅呈现当前阶段的食材状态，自然衔接下一张步骤图，不提前呈现成品"}。`,
        buildAudienceVisualRule(context, "steps"),
        buildConsistencyRule(context),
        `环境描述：使用清晰的厨房台面、杯具、锅具或容器环境，中景视角，能同时看清手部动作、食材状态和容器变化。`,
        `细节：每个动作旁用黑色手写体标注对应中文步骤；${isLastPage && context.stepCount > 0 ? "只在最后一步添加一个点睛标签「大功告成！」" : "本图不添加完成标签"}；人物只允许出现手部或局部辅助动作；画面必须包含一个不抢主体的小姜饼人彩蛋。`,
        `参数：完整中文 Prompt，动作清晰，步骤可读，比例为 3:4。`
    ].filter(Boolean).join("\n");
}
function buildFlexiblePrompt(context) {
    const title = context.flexibleTitle || "灵活补充图";
    const description = context.flexibleDescription ||
        "用户未提供灵活图说明，画面不得自行编造额外制作环节或未提及内容";
    return [
        `【${title} Prompt】`,
        `标题结构：画面正上方正中央显示「${title}」，标题字体必须与该环节内容有关联，可融入与动作、食材、器具或液体状态相关的元素；标题清晰可读，不遮挡主体。`,
        `风格描述：${context.style.name}；${context.style.description}。画面保持干净，优先保证主体清晰，避免过度炫光和装饰噪声。`,
        `主体描述：围绕「${title}」这个灵活补充环节进行视觉化呈现：${description}。画面必须忠于用户输入，不添加未提及的辅料、器具或制作逻辑；如果该环节会影响成品，变化结果必须能自然衔接到步骤图最后一步和封面图成品。`,
        buildAudienceVisualRule(context, "flexible"),
        buildConsistencyRule(context),
        `环境描述：根据该环节选择简洁的料理台、案板、容器、锅具、杯具或操作台环境；背景弱化，不能抢主体。`,
        `细节：突出该环节最关键的动作、食材状态和材质变化，例如揉面、醒发、调酱、腌制、裹粉、摆盘或冷藏成型；人物只允许作为手部或局部辅助动作出现；画面必须包含一个不抢主体的小姜饼人彩蛋。`,
        `参数：完整中文 Prompt，适合作为独立的一张补充流程图，比例为 3:4。`
    ].filter(Boolean).join("\n");
}
function buildSourceCardPrompt(context, sourceCard) {
    const attribution = normalizeMultilineText(sourceCard.attribution) || "用户未提供出处，画面不得编造作者、作品或年代";
    const excerpt = normalizeMultilineText(sourceCard.excerpt) || "用户未提供原文摘录，画面不得编造引文";
    return [
        `【出处彩蛋 Prompt】`,
        `版式规则：画面不显示标题、人物姓名标签、英文标题或其他装饰性大字；只保留原文和出处。`,
        `风格描述：${context.style.name}；${context.style.description}。作为整组菜谱的安静收尾页，保留与封面一致的色温、器皿和食物形态。`,
        `主体描述：以成品「${getCoverTitle(context.recipeName)}」的安静食物静物为主体，可在画面下方或侧边呈现小份成品、相关食材或餐具；中上部保留清晰文字区。`,
        `出处文字：准确呈现用户提供的原文摘录「${excerpt}」；署名／出处显示为「${attribution}」；不额外添加解释、年份、人物关系或其他说明。文字简洁可读，不堆成资料卡。`,
        `信息边界：这是一张出处彩蛋页，不是制作步骤图或人物海报；不画人物肖像、身影、签名、粉丝元素、队徽或专属服饰，不把来源中的“提到”“写下”“收录”擅自改写成“最爱”“亲授”或品牌推荐。`,
        buildConsistencyRule(context, getCoverTitle(context.recipeName)),
        `环境描述：使用干净的餐桌静物和现代菜谱排版感，可用一本合上的书或抽象纸张暗示阅读感；不伪造古籍扫描页，不使用卷轴、印章、泛黄破纸等套路化历史元素。`,
        `细节：食物仍需真实可辨，出处文字是第二视觉重点；不添加营养数据、克数、价格、合作标签或其他无关信息；画面必须包含一个不抢主体的小姜饼人彩蛋。`,
        `参数：完整中文 Prompt，信息层级清楚，适合作为最后一张出处彩蛋图，比例为 3:4。`
    ].join("\n");
}
function buildAudienceVisualRule(context, promptType) {
    if (context.audienceType === "baby-food") {
        if (promptType === "steps" || promptType === "flexible") {
            return "受众重点：这是儿童辅食内容，突出软烂、细腻、易吞咽、少盐少糖和充分熟化的处理方式；需要避免整颗坚果、大块硬质食材、过黏拉丝或可能造成噎食的形态；本图不要添加儿童辅食小标签、营养角标或额外提示文案。";
        }
        if (promptType === "cover") {
            return "受众重点：这是儿童辅食内容，画面要传达适龄、温和、安全和食材新鲜感；仅封面可用小标签表现「少盐少糖」「质地细腻」「软烂易吞咽」，避免过度调味、尖锐餐具和危险小硬块。";
        }
        return "受众重点：这是儿童辅食内容，画面要传达适龄、温和、安全和食材新鲜感，避免过度调味、尖锐餐具和危险小硬块；本图不要添加儿童辅食小标签、营养角标或额外提示文案。";
    }
    if (context.audienceType === "fitness-light-meal") {
        if (promptType === "steps" || promptType === "flexible") {
            return "受众重点：这是健身减脂轻食内容，突出低油烹饪、清晰分量、蛋白质来源、蔬菜比例和主食来源；避免厚重酱汁、油炸质感和高油高糖暗示；本图不要添加营养标签、健康图标或额外提示文案。";
        }
        if (promptType === "cover") {
            return "受众重点：这是健身减脂轻食内容，通过食物和摆盘突出清爽、蔬菜充足和餐盘结构清楚，不添加营养标签或营养图标。";
        }
        return "受众重点：这是健身减脂轻食内容，画面要突出高蛋白、低负担、蔬菜充足和餐盘结构清楚；本图不要添加营养标签、健康图标或额外提示文案。";
    }
    return "";
}
function buildConsistencyRule(context, recipeName = context.recipeName) {
    return `跨图一致性规则：本图必须与同一组菜谱的其余图片保持一致；统一使用「${recipeName}」的同一套食材清单、成品形态、主要颜色、器皿/餐具、摆盘方向、光线色温、线条质感和画风；不得把食物画成另一种菜品，不得改变关键食材的颜色、形状、数量关系和最终呈现方式；食材在各图中保持对应，全部步骤图连续衔接，只有最后一张步骤图展示最终成品。`;
}
function getArtStyle(styleId) {
    var _a;
    return (_a = exports.ART_STYLES.find((style) => style.id === styleId)) !== null && _a !== void 0 ? _a : exports.ART_STYLES[0];
}
function normalizeMultilineText(value) {
    return value
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .join("；");
}
function getCoverTitle(recipeName) {
    const chineseOnly = recipeName
        .replace(/[A-Za-z0-9][A-Za-z0-9 .,'’&/()\-]*/g, " ")
        .replace(/[|｜]/g, " ")
        .replace(/\s+/g, " ")
        .replace(/^[\s,，、:：;；—-]+|[\s,，、:：;；—-]+$/g, "")
        .trim();
    return chineseOnly || "本日食谱";
}
  },
  "./recipe-copy": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateRecipeCopy = generateRecipeCopy;
exports.createRecipeCopyFile = createRecipeCopyFile;
const prompts_1 = require("./prompts");
const brand_integration_1 = require("./brand-integration");
function isDrinkRecipe(recipeName) {
    return /(?:茶|饮|果汁|咖啡|拿铁|奶昔|饮品|饮料|气泡水)(?:配方|做法)?(?:$|[（(])/.test(recipeName);
}
function getTopicTags(input) {
    const content = `${input.recipeName} ${input.ingredients}`;
    if (input.audienceType === "baby-food" || (!input.audienceType && /宝宝|辅食|月龄|幼儿|儿童/.test(content)))
        return ["宝宝辅食", "辅食制作"];
    if (input.audienceType === "fitness-light-meal" || (!input.audienceType && /轻食|健身|减脂|沙拉|鸡胸|藜麦|低脂/.test(content)))
        return ["轻食", "轻食搭配"];
    if (isDrinkRecipe(input.recipeName))
        return ["自制饮品", "饮品配方"];
    if (/猎奇|创意|反差/.test(input.recipeName))
        return ["创意料理", "创意食谱"];
    if (/西餐|意面|披萨|牛排|烩饭|pasta|steak|pizza/i.test(input.recipeName))
        return ["西餐", "西餐食谱"];
    if (/甜品|蛋糕|布丁|慕斯|饼干/.test(input.recipeName))
        return ["自制甜品", "甜品食谱"];
    return ["家常菜", "料理记录"];
}
function splitIngredients(value) {
    const items = [];
    let start = 0;
    let parentheses = 0;
    for (let index = 0; index < value.length; index += 1) {
        const char = value[index];
        if (char === "（" || char === "(")
            parentheses += 1;
        if (char === "）" || char === ")")
            parentheses = Math.max(0, parentheses - 1);
        if (char === "\n" || (parentheses === 0 && (char === "；" || char === ";"))) {
            items.push(value.slice(start, index).trim());
            start = index + 1;
            parentheses = 0;
        }
    }
    items.push(value.slice(start).trim());
    return items.filter(Boolean);
}
function generateRecipeCopy(input) {
    var _a;
    const recipeName = input.recipeName.replace(/\s+/g, " ").trim();
    if (!recipeName)
        return [];
    const ingredients = splitIngredients(input.ingredients);
    const steps = (0, prompts_1.splitRecipeSteps)(input.steps)
        .map((step) => step.replace(/^(?:\d+[.、)）](?!\d)|第[一二三四五六七八九十\d]+步[：:]?)\s*/, "").trim())
        .filter(Boolean);
    const recipeSections = [
        ingredients.length ? `食材准备\n${ingredients.map((line) => `- ${line}`).join("\n")}` : "",
        steps.length ? `制作步骤\n${steps.map((step, index) => `${index + 1}. ${step}`).join("\n")}` : ""
    ].filter(Boolean);
    const dishTag = Array.from(recipeName.replace(/[^\p{L}\p{N}]/gu, "")).slice(0, 24).join("");
    const commonTags = [dishTag, ...getTopicTags(Object.assign(Object.assign({}, input), { recipeName })), "菜谱分享", "今天吃什么", "在家做饭"].filter(Boolean);
    const isDrink = isDrinkRecipe(recipeName);
    const brandLine = (0, brand_integration_1.buildBrandCopyLine)(input.brandIntegration, `${recipeName}\n${input.ingredients}\n${input.steps}`);
    if (brandLine) {
        const position = ((_a = input.brandIntegration) === null || _a === void 0 ? void 0 : _a.kind) === "ingredient" && ingredients.length ? 1 : recipeSections.length;
        recipeSections.splice(position, 0, brandLine);
    }
    const drafts = [
        {
            style: "日常分享风",
            title: `${recipeName}，今天就${isDrink ? "喝" : "吃"}这个`,
            opening: `今天的菜单里，想给${recipeName}留个位置。\n日常${isDrink ? "喝点" : "吃点"}什么，有时候不用想得太复杂，从一道想尝试的配方开始就好。`,
            closing: "先把这份配方记下来，下次想换换菜单时，就多一个选择。",
            tag: "日常菜单"
        },
        {
            style: "实用教程风",
            title: `${recipeName}｜食材和做法整理好了`,
            opening: `${recipeName}的配方笔记。${steps.length ? "\n制作顺序整理在下面，动手时可以逐条对照。" : ingredients.length ? "\n把食材清单放在手边，准备时方便逐项对照。" : ""}`,
            closing: steps.length ? "制作时留意每一步的处理方式，按配方里的顺序完成。" : "把它加入下一次的料理备选清单。",
            tag: "食谱笔记"
        },
        {
            style: "食欲种草风",
            title: `${recipeName}，给${isDrink ? "日常饮品" : "餐桌"}换个花样`,
            opening: `${isDrink ? "下一杯" : "下一餐"}的灵感有了：${recipeName}。\n喜欢这个搭配的话，不妨把它放进待做清单，给自己的菜单添一点新鲜感。`,
            closing: `这次的菜单主角，就留给${recipeName}。`,
            tag: "美食灵感"
        }
    ];
    return drafts.map((draft) => ({
        style: draft.style,
        title: draft.title,
        body: [draft.opening, ...recipeSections, draft.closing].join("\n\n"),
        hashtags: [...new Set([...commonTags, draft.tag])].map((tag) => `#${tag}`)
    }));
}
function createRecipeCopyFile(input) {
    const copies = generateRecipeCopy(input);
    if (!copies.length)
        return null;
    const recipeName = input.recipeName.replace(/\s+/g, " ").trim();
    const safeName = Array.from(recipeName.replace(/[<>:"/\\|?*\u0000-\u001f\u007f]/g, "_")
        .replace(/^[. ]+|[. ]+$/g, "")).slice(0, 56).join("") || "菜谱";
    const sections = copies.map((copy, index) => [
        `${index + 1}. ${copy.style}`,
        `标题：${copy.title}`,
        `正文：\n${copy.body}`,
        `话题：${copy.hashtags.join(" ")}`
    ].join("\n\n"));
    const brandNote = (0, brand_integration_1.buildBrandFileNote)(input.brandIntegration);
    return {
        fileName: `${safeName}_小红书文案.txt`,
        // The UTF-8 BOM keeps Chinese text readable in desktop text editors.
        content: `\uFEFF小红书文案｜${recipeName}\n\n${sections.join("\n\n====================\n\n")}${brandNote ? `\n\n====================\n\n${brandNote}` : ""}\n`
    };
}
  }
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
