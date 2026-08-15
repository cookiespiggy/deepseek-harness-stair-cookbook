# 10 · 理解并扩展文件系统 seam

## 你要学到什么

- dsh 的「文件能力」是 **seam**：`ctx.fs`（Definition）+ 多个 Provider（local / sandbox / e2b）+ 消费方（tool-fs）。
- **消费方只依赖 Definition，不依赖具体 Provider**——这是 seam 的核心收益：换 provider，消费方零改动。
- 两种扩展方式：观察式（监听 `fs/*` 事件，安全）与替换式（实现 fs Service Definition，注册为新 provider）。

## 文件说明

- `src/fs-observer.ts`：方式 A 的「观察式」插件（监听 `fs/write` 做审计）；方式 B 的「替换式」以注释 + 指引呈现，完整契约见 `packages/fs/fs-local/src`。
- `package.json` / `cordis.yml`：可加载的包 + 挂载配置。

## 运行（需先构建 dsh，并 link 本包，见 05 的「运行」）

```sh
cd ../deepseek-harness
pnpm dsh --profile headless --patch "$(pwd)/10-dsh-filesystem-provider/cordis.yml" "读一下某个文件的内容"
```

方式 B（替换 provider）则需把 base bundle 的 `fs-local` 行换成你的 provider 包名。

## 为什么这很重要

dsh 里大量能力都是同一个 seam 模式：`shell`、`subprocess`、`fs`、`web`、`lsp`、`skill`……
**理解一个 seam，就理解了 dsh 一半的扩展方式**。这也是官方反复强调的：
> "A seam is why one provider swap changes the whole product."

## 进阶

- 想看真实 provider 怎么写？读 `packages/fs/fs-local/src`（本地实现）与
  `packages/fs/README.md`（Definition / Provider / Consumer 三件套）。
- 想看「观察式守卫」的真实例子？读 `packages/fs/fs-observation-policy`（先读后写 + 版本守卫）。
