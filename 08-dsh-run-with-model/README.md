# 08 · 跑一个完整的 headless turn（需要 API Key）

## 你要学到什么

- 怎么真正让 dsh 跑起来：认领任务 → 进入 turn → 组装提示与工具 → 调模型 → 执行工具 → 收尾。
- 怎么用 `--profile` + `--patch` 把一个「任务」喂给 dsh。
- 这一步把前面 04–07 的「配置 + 插件」真正串成了一次可观测的运行。

## 文件说明

- `cordis.yml`：复用 headless profile 的 `agent-spine`，只把 persona 换成中文助手设定。

## 运行（需要 API Key）

```sh
export DEEPSEEK_API_KEY=sk-...        # 换成你的 Key
cd ../deepseek-harness
pnpm dsh --profile headless --patch "$(pwd)/08-dsh-run-with-model/cordis.yml" "用一句话介绍你自己"
```

## 预期

dsh 会打印一次完整的 agent 运行过程：模型思考、可能调用工具（如 `current_time`
如果你也把 06 的工具挂进来）、最后给出回答。这就是「一个 turn 从 01 的 inbox
认领到 07 的提示拼装」的真实落地。

## 串起来试试

把 06 的 `current_time` 工具和本步拼在一起：在 `--patch` 后面再叠加一个 patch
文件（或用一份 cordis.yml 同时挂载两个插件），让模型在回答时调用你的工具。
这正是 dsh 的玩法：**所有能力都是可拼装的插件**。

## 下一步

08 跑通后，09–12 进入「替换 dsh 自带能力」的二次开发：自定义模型适配器、
文件系统 provider、bundle 化、以及 agent 自我修改。
