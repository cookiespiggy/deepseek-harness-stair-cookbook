# 11 · 把插件打包成可安装的 bundle

## 你要学到什么

- **bundle** 是 dsh 的「可分发组合单位」：一个 npm 包，通过 `package.json` 的
  `dsh.bundle.patch` 指向一份 `cordis.patch.yml`，声明「我要往树里插哪些行」。
- 分层顺序（官方 `docs/architecture.md`）：`base bundle → 你的 bundle → profile
  的 cordis.patch.yml → home 级 patch → --patch overlay`。
- `dsh-base` 永远是第一个层；你写的 bundle 叠在它上面。

## 文件说明

- `package.json`：关键就是 `dsh.bundle.patch` 这个字段——它让 dsh 知道去读哪份补丁。
- `cordis.patch.yml`：用 `insert:` 把你的插件行插到树上（这里引用了 05 的 `dsh-plugin-first`）。

## 怎么「用」这个 bundle

两种方式：

**方式一（最省事，验证用）**：直接把补丁文件当作 `--patch` 传给 dsh：

```sh
cd ../deepseek-harness
pnpm dsh --profile headless --patch "$(pwd)/11-dsh-bundle-package/cordis.patch.yml" "<任务>"
```

**方式二（真正安装为 profile）**：把本包作为依赖装进 dsh 的 profile
（`$DSH_HOME/profiles/<name>` 里 `dsh.profile.bundles` 列出它），之后
`pnpm dsh --profile dsh-bundle-demo ...`。这正是 `dsh-web-app` / `dsh-headless`
作为模板 profile 的工作方式。

> 把 `cordis.patch.yml` 里的 `name: 'dsh-plugin-first'` 换成你 link 后的真实包名。

## 与官方 base bundle 的对照

打开 `packages/bundle/base/package.json` 与 `packages/bundle/base/cordis.patch.yml`
——你会发现结构完全一致，只是 base 的 `insert:` 列了几十个核心行（llm、tools、
session、sandbox、approval……）。你写的 bundle，只是在这棵树上「再加几片叶子」。
