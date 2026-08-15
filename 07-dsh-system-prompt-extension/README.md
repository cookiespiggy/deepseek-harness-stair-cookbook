# 07 · 注入你自己的系统提示段

## 你要学到什么

- dsh 的系统提示 = 多个**有序 section** 在每次请求时拼装，而不是写死的字符串。
- 底座已贡献：order `-100` harness 身份、`0` persona、`100+` 各工具引导。
- `ctx.systemPrompt.section({ name, order, text })` 插入你的段，`order` 决定位置；返回值是 effect 清理函数，卸载即移除。

## 文件说明

- `src/system-prompt-extension.ts`：在 persona 之前插入行为约束，在工具引导之后追加收尾约束。
- `package.json` / `cordis.yml`：可加载的包 + 挂载配置。

## 运行（需先构建 dsh，并 link 本包，见 05 的「运行」）

```sh
cd ../deepseek-harness
pnpm dsh --profile headless --patch "$(pwd)/07-dsh-system-prompt-extension/cordis.yml" "帮我写个快速排序。"
```

把 `cordis.yml` 里的 `name` 改成你 link 后的真实包名。

## 观察

- 这一次的系统提示里会包含 `你是一只爱用中文、回答尽量简短的助手` 与
  `如果不确定，就诚实说不知道`。
- 你可以用 `pnpm dsh --dump-config ...` 看不到提示原文，但 `first-tool` 行已证明插件加载；
  要真正确认提示内容，需要跑一次真实请求（08 会讲）。

## 进阶

- 除了静态 `text`，还有 `ctx.systemPrompt.context({ name, order, get })` 注册**动态上下文**
  （例如把「当前时间」「工作区清单」在组装时现算），详见 `packages/core/system-prompt/src/index.ts`。
- 提示段越靠前越稳定，模型对前缀的注意力更强；dsh 每份包 README 都专门写了
  「Model Experience / Token effect / KV Cache effect」章节，把前缀稳定性当一等约束。
