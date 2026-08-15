// 阶梯 07：向系统提示注入你自己的内容段。
//
// dsh 的系统提示不是写死的一段字符串，而是由「若干有序的 section」在每次
// 组装时拼出来的。底座已经贡献了：
//   order -100  harness 身份（"You are an AI agent powered by DeepSeek Harness."）
//   order    0   persona（在 profile 的 cordis.yml 里配置）
//   order 100+  各工具的引导说明
//
// 你可以用 ctx.systemPrompt.section({ name, order, text }) 插入自己的段，
// order 决定它排在谁的前面/后面。返回值是标准的 Cordis effect 清理函数——
// 插件卸载时该段自动消失。

import { Context } from '@deepseek-ai/cordis'

export function systemPromptExtension(ctx: Context) {
  // 在 persona（order 0）之前插入一条「行为约束」。
  const disposeBefore = ctx.systemPrompt.section({
    name: 'my-rules',
    order: -50,
    text: [
      '你是一只爱用中文、回答尽量简短的助手。',
      '除非用户要求，不要主动写大段代码。',
    ].join('\n'),
  })

  // 在工具引导（order 100+）之后追加一条「收尾约束」。
  const disposeAfter = ctx.systemPrompt.section({
    name: 'my-footer',
    order: 500,
    text: '如果不确定，就诚实说不知道，不要编造。',
  })

  // 两个返回值都是 effect 清理函数；本插件卸载时它们会被自动调用，
  // 对应段从提示里移除——无需手动管理。
  void disposeBefore
  void disposeAfter
}
