# 04 · dsh 解剖与 cordis.yml 组合

## 你要学到什么

- dsh 的本质：**一棵由多层 YAML 叠加组合出来的插件树**。
- `cordis.yml` 是组合「叶子」：一个 YAML 数组，每行 `{ id, name, config?, disabled? }`。
- 补丁按 `id` 寻址，**同 id 后写胜出且整体替换 config**（不是深合并）。
- 分层顺序（见官方 `docs/architecture.md`）：`base bundle → profile → home patch → --patch overlay`。

## 文件说明

- `cordis.yml`：一个补丁叶，复用 `llm-deepseek` 这个 id，把它的 `config` 整体替换。
- 本目录没有源码——纯粹用来观察「配置如何组合」。

## 运行（无需 API Key）

```sh
# 前置：先按本手册根 README 的「前置准备」构建好 dsh
cd ../deepseek-harness
pnpm dsh --dump-config --profile headless --patch "$(pwd)/04-dsh-anatomy-and-config/cordis.yml"
```

（请替换成你机器上的绝对路径。）

## 预期

终端打印出组合后的完整插件树（一长串带 `id` 的行）。重点观察：

- `llm-deepseek` 这一行的 `config` 已变成你在 `cordis.yml` 里写的值
  （`thinking: disabled`、`reasoningEffort: low`）——证明「同 id 整体替换」成立。
- 其余行来自 `dsh-base` bundle 与 `headless` profile，它们先于你的 patch 层被应用。

## 下一步

05 起，我们不再只看配置，而是**亲手写一个 dsh 插件**并挂到这棵树上。
