// 阶梯 05：你的第一个 dsh 插件。
//
// 在 dsh 里，「插件」就是我们在 01 学过的 Cordis 插件：一个函数，接收 ctx，
// 通过 ctx.on / ctx.effect 注册行为，挂载即生效，卸载即回收。
//
// 这个示例插件做两件事：
//   1) 监听 `agent/pre-step`（waterfall 扩展点）：每次模型 step 开始前先打印一行；
//   2) 监听 `session/event`：把发生的会话事件也打印出来。
//
// 注意：本文件依赖 dsh 运行时提供的类型与事件词汇，需要按本步 README 的方式
// 把它放进一个可被 dsh 加载的包里再运行。

import { Context } from '@deepseek-ai/cordis'

// dsh 的插件约定：默认导出一个 apply 函数。上下文 ctx 上已经合并了几十个
// 能力（ctx.tools / ctx.llm / ctx.fs / ctx.agentLoop ...），具体可见
// packages/README.md 的「ctx 键」一列。
export function firstPlugin(ctx: Context) {
  // `agent/pre-step` 是 dsh 里最重要的扩展点之一：模型真正请求之前，
  // 所有监听器按顺序拿到「这一步要喂给模型的消息」，可以改写或拒绝。
  // 它是 waterfall：调用 next() 放行，直接 return 即拦截。
  ctx.on('agent/pre-step', (decision: unknown, next: (d?: unknown) => unknown) => {
    console.log('[first-plugin] 即将进入一次模型 step')
    // 这里只是观察，不改写，所以直接委托给下游。
    return next(decision)
  })

  // `session/event` 是「已发生事实」的广播（durable，会落日志）。
  // 可用于审计、遥测、或驱动你自己的 UI。
  ctx.on('session/event', (event: unknown) => {
    console.log('[first-plugin] session 事件:', JSON.stringify(event))
  })

  // 不需要显式返回清理函数：插件卸载时，上面两个监听器会随插件一起被回收。
}
