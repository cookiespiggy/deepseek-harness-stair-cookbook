# 12 · agent 自我修改（Cordis 工具集）

## 你要学到什么

- dsh 最「科幻」的能力：**模型可以检视并改写自己正在运行的插件树**。
- 这套工具由 `@deepseek-ai/dsh-tool-cordis` 提供，五个模型工具：
  - `cordis_inspect` —— 只读报告：当前进程的服务、所有插件 fiber、已注册工具、动态包、API/事件契约。
  - `cordis_define` —— 记录一个动态包（先语法校验 host 半 + browser 半），不运行。
  - `cordis_run` —— 在 vm 沙箱里求值 host 半，并把 browser 半广播到所有打开的页面。
  - `cordis_stop` —— 释放 host 半、撤回 browser 半；定义保留，可再次运行。
  - `cordis_undefine` —— 停止并遗忘定义。
- 它依赖 `@deepseek-ai/dsh-cordis-host-runner`（提供 `ctx.dynamic`、vm 沙箱与广播）；
  **只挂工具、不挂 runner，工具不会激活**——这就是为什么 `cordis.yml` 挂了两行。

## 文件说明

- `cordis.yml`：挂载 runner + 工具集两行。

## 运行（需先构建 dsh，且需要 API Key）

```sh
cd ../deepseek-harness
pnpm dsh --profile headless --patch "$(pwd)/12-dsh-self-modification/cordis.yml" \
  "用 cordis_inspect 看看当前有哪些服务，然后用 cordis_define 定义一个打印 hello 的动态插件并 cordis_run 它。"
```

也可以直接跑官方演示（不进模型，直接演示机制）：

```sh
pnpm run demo:cordis
```

## 信任立场（务必读）

官方原话：*"Treat this toolset like bash access."* —— vm 沙箱只隔离 globals，**不是安全边界**；
动态包只活在 DSH 进程内存里，跨后续 turn 存活、可能影响同进程其它 session，但
`cordis_stop`/`cordis_undefine`、工具集卸载或 DSH 重启后消失；它**不写任何 Plugin 文件、
不装包、不改 cordis.yml 或个人/项目配置、不持久化**。想长期保留一个实验，应让 agent 走
正规开发流程实现普通插件。

## 收尾

走到这里，你已经从 Cordis 的三个基础概念（01–03），走到了 dsh 的插件/工具/提示/模型
适配器/文件系统/bundle/自修改（04–12）。再往下就是阅读 `docs/architecture.md` 与
`packages/README.md`，在真实的几十个包里做你的二次开发了。
