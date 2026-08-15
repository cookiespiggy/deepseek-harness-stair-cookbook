// 阶梯 09：实现一个自定义 LLM 适配器（provider）。
//
// dsh 的「模型能力」是一个 seam：Service Definition（ctx.llm）+ Provider
// （具体适配器）+ Consumer（模型工具）。换一个 provider，整个产品的模型
// 行为就变了——这就是 seam 的价值。
//
// 写一个 provider = 继承 LlmAdapter，实现唯一必选方法 stream()，然后用
// ctx.llm.registerAdapter(['你的route'], adapter) 注册。之后在 cordis.yml
// 里把某个 agent 的 provider 指向你的 route 即可。

import { Context } from '@deepseek-ai/cordis'
import { LlmAdapter } from '@deepseek-ai/dsh-llm'

// 这里用 any 让模板能直接看懂；真实代码应从 @deepseek-ai/dsh-llm 引入
// GenerateOptions 与 StreamChunk 类型，保证 chunk 形状与协议一致。
type AnyOptions = any
type AnyChunk = any

// 一个最小的适配器：把模型请求「接管」下来，返回一个写死的流式回答。
// 真实场景里你会用 fetch 调你自己的推理服务，再把响应翻译成 StreamChunk。
class EchoAdapter extends LlmAdapter {
  // 可选：声明 provider 的展示信息，id 必须等于 route 名。
  providerInfo(provider: string) {
    return { id: provider, name: 'my-echo-adapter' }
  }

  // 唯一必须实现的方法：返回异步可迭代的 chunk 流。
  // 重要：错误不要抛异常，而是以 finish { kind: 'error' } 终态 chunk 收尾。
  async *stream(_options: AnyOptions): AsyncIterable<AnyChunk> {
    const text = '（回显）这是来自自定义 EchoAdapter 的回答。'
    yield { type: 'block-start', block: { type: 'text' } }
    yield { type: 'text-delta', text }
    yield { type: 'block-end' }
    yield { type: 'finish', kind: 'stop' }
  }
}

export function customLlmAdapter(ctx: Context) {
  // 把适配器挂到 ctx.llm，route 名为 'my-echo'。
  // 返回的 handle 带 disposer 与原子 replace()，可用于热替换同一 route。
  ctx.llm.registerAdapter(['my-echo'], new EchoAdapter())
}
