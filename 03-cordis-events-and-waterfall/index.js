// 本文件对应「阶梯 03：事件与 waterfall 拦截点」。
// 运行：npm install && npm start
//
// Cordis 的事件分多种派发模式（DispatchMode）：emit / parallel / serial /
// bail / waterfall。其中 waterfall（组合式瀑布）是 dsh 绝大多数「扩展点」
// 的实现机制，因此这里重点讲它。

import { Context } from 'cordis'

const root = new Context()

// ─────────────────────────────────────────────────────────────
// 1) emit / on：通知型事件，fire-and-forget，不关心返回值。
//    对应 dsh 里的 `session/event`、各类「已发生」事实的广播。
// ─────────────────────────────────────────────────────────────
root.on('log', (msg) => {
  console.log('[log]', msg)
})
root.emit('log', 'hello from emit')

// ─────────────────────────────────────────────────────────────
// 2) waterfall：既是「委托链」，也是「拦截点」。
//    监听器签名统一为 (...args, next)：
//      - 调用 next() 表示「委托给下游」（或最终的内层回调）；
//      - 不调用 next() 而直接 return，等于「短路 / 拦截」。
//    这与 dsh 的 agent/pre-step、tools/*、llm/stream 等扩展点同构：
//    想放行就 next()，想拒绝/改写就直接 return。
// ─────────────────────────────────────────────────────────────
root.on('ask', (question, next) => {
  console.log('[listener 1] 收到问题：', question)
  return next() // 委托给下游（或最终 inner）
})

root.on('ask', (question, next) => {
  if (question === 'blocked') {
    console.log('[listener 2] 直接拦截，不再向下委托')
    return '被拦截' // 短路：不调用 next
  }
  return next()
})

// 运行 waterfall：最后一个参数是「内层回调」（基准实现），
// 所有监听器都放行时才轮到它；只要有一处短路，就返回短路值。
const answerA = root.waterfall('ask', '正常问题', () => '默认回答')
console.log('结果 A =', answerA)

const answerB = root.waterfall('ask', 'blocked', () => '默认回答')
console.log('结果 B =', answerB)

console.log('done')
