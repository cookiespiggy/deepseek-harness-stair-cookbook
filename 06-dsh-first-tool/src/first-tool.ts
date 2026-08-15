// 阶梯 06：注册你的第一个「模型工具」。
//
// dsh 里模型能调用的每个工具，都是一个注册在 ctx.tools 上的 ToolDefinition。
// 一个 ToolDefinition 至少要声明四件事：
//   - name       工具名（模型按这个名字调用）
//   - description 给模型的说明（直接决定模型会不会用、怎么用）
//   - parameters  入参的 JSON Schema（模型填的参数会被校验）
//   - output      出参声明（schema + 如何投影成模型可见内容）
//   - execute     真正执行：拿到已校验、冻结的参数，返回规范值
//
// 这里我们做一个最简单的工具：返回当前时间。模型可以靠它获取「实时时间」，
// 而不必在训练知识里猜。

import { Context } from '@deepseek-ai/cordis'

export function firstTool(ctx: Context) {
  ctx.tools.register({
    name: 'current_time',
    description: '返回当前 UTC 时间，格式为 ISO 8601 字符串。模型可调用它获取实时时间。',
    // 入参 JSON Schema：这里不需要任何参数。
    parameters: {
      type: 'object',
      properties: {},
      required: [],
      additionalProperties: false,
    },
    // 出参声明：返回一个字符串。
    output: {
      schema: { type: 'string' },
    },
    // 执行：参数已被校验并冻结，返回值必须是 output.schema 声明的规范值。
    // exec 带取消信号 exec.signal，耗时操作应转发它以便协作取消。
    async execute(_args: unknown, _exec: { signal: AbortSignal }) {
      return new Date().toISOString()
    },
  })

  // 提示：真实工具通常会用 isConcurrencySafe / presentCall / presentResult
  // 等可选字段做并发与 UI 呈现。完整契约见 packages/core/tools/src/index.ts
  // 里的 ToolDefinition 接口与 packages/README.md 的 tools 条目。
}
