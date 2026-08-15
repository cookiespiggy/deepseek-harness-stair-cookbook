# 06 · 注册你的第一个模型工具

## 你要学到什么

- 「模型工具」是一个注册在 `ctx.tools` 上的 `ToolDefinition`：name / description / parameters / output / execute。
- `description` 是给模型看的——它直接决定模型会不会用、怎么用这个工具。
- `parameters` 用 JSON Schema 声明入参，dsh 会在调用前校验并冻结参数。
- `execute(args, exec)` 返回 `output.schema` 声明的规范值；`exec.signal` 用于协作取消。

## 文件说明

- `src/first-tool.ts`：用 `ctx.tools.register(...)` 注册一个 `current_time` 工具。
- `package.json` / `cordis.yml`：把它做成可加载的包并挂载（同 05 的套路）。

## 运行（需先构建 dsh，并 link 本包，见 05 的「运行」）

```sh
cd ../deepseek-harness
pnpm dsh --profile headless --patch "$(pwd)/06-dsh-first-tool/cordis.yml" "现在几点了？用 current_time 工具告诉我。"
```

把 `cordis.yml` 里的 `name` 改成你 link 后的真实包名。

## 预期

模型会调用 `current_time` 工具，并在回答里给出真实时间。你也可以在
`pnpm dsh --dump-config ...` 的输出里找到 `first-tool` 这一行，确认它已挂载。

## 进阶

- 想改工具的「模型可见呈现」？加 `presentCall` / `presentResult`（见 `ToolDefinition`）。
- 想让工具可并行执行？实现 `isConcurrencySafe(args)` 返回 `true`。
- 完整契约：`packages/core/tools/src/index.ts` 的 `ToolDefinition` 接口，以及
  `packages/README.md` 里 core/tools 条目的「Model Experience」章节。
