# 05 · 你的第一个 dsh 插件

## 你要学到什么

- dsh 插件 == Cordis 插件：一个 `(ctx) => void` 的 apply 函数，通过 `ctx.on` / `ctx.effect` 注册行为。
- 怎样把「自己写的插件」做成可被 `dsh` 加载的包，并用 `cordis.yml` 的 `id + name` 挂载。
- `agent/pre-step` 是第一个要认识的扩展点：模型请求之前，监听器可观察/改写/拒绝。

## 文件说明

- `src/first-plugin.ts`：插件源码（中文注释），监听 `agent/pre-step` 与 `session/event`。
- `package.json`：把这个目录声明成一个 npm 包（注意 `dependencies` 里引用了 dsh 的 cordis）。
- `cordis.yml`：组合叶，用 `id` + `name` 指向本包，从而被 dsh 挂载。

## 运行（需先构建 dsh，见手册根 README）

本步的「运行」比前几步多一步：你需要让 dsh 能找到这个包。最省事的做法是
在本目录执行 `npm link`（或 `pnpm link --global`），然后在 dsh 主工程里
`npm link dsh-plugin-first`，再运行：

```sh
cd ../deepseek-harness
pnpm dsh --profile headless --patch "$(pwd)/05-dsh-first-plugin/cordis.yml" "用一句话介绍你自己"
```

把 `cordis.yml` 里的 `name: 'dsh-plugin-first'` 改成你 link 后的真实包名。

## 预期

运行后，除了正常的 agent 输出，终端会穿插出现：

```
[first-plugin] 即将进入一次模型 step
[first-plugin] session 事件: {...}
```

说明你的插件真的挂进了那棵插件树，并在每个扩展点被调用。

## 与前面基础的对应关系

回看 01–03：`ctx.on('agent/pre-step', (decision, next) => next(decision))` 和
03 里的 waterfall 拦截点写法一模一样——dsh 的「扩展点」就是 Cordis 事件，
区别只是名字（前缀 `agent/`、`tools/`、`session/`）。学会了 Cordis，
dsh 的二次开发就是「在正确的扩展点注册监听器」。
