// 本文件对应「阶梯 01：Context / 插件 / effect 生命周期」。
// 运行：npm install && npm start

import { Context } from 'cordis'

// 根上下文（Context）。在 dsh 里，整棵插件树都挂在这样一个根 Context 上。
const root = new Context()

// 记录插件被挂载时所处的「作用域上下文」，供下方演示事件作用域。
let pluginCtx

// 一个最简单的「插件」：在 Cordis 中，函数本身就当插件用，
// 它的第一个参数 ctx 是当前插件被挂载时所处的上下文作用域。
function counterPlugin(ctx) {
  pluginCtx = ctx
  let count = 0

  // ctx.effect() 注册一个副作用（例如打开资源、订阅、起定时器）。
  // 插件卸载时，effect 的「清理函数」会按注册顺序反向自动执行 —— 这就是
  // dsh「插件卸载即完全还原」的底层机制。
  ctx.effect(() => {
    console.log('[effect] counterPlugin 已加载，开始监听 tick 事件')
    // 返回的清理函数在插件卸载时执行：可做汇总日志、释放资源等收尾工作。
    return () => {
      console.log(`[effect] counterPlugin 卸载，累计处理了 ${count} 次 tick，并释放监听`)
    }
  })

  // 注册一个自定义事件监听器（emit/on 是 fire-and-forget，不返回值）。
  ctx.on('tick', (value) => {
    count += 1
    console.log(`[tick] 第 ${count} 次收到，value=${value}`)
  })

  // 注：插件函数也可以直接 `return () => {...}` 作为该插件的清理函数；
  // 这里统一用 ctx.effect 表达，更直观，且卸载顺序确定。
}

// 注意：Cordis 挂载插件是「异步」的（内部 await 一个微任务后才执行 apply），
// 因此演示包在 async 函数里，并用 fiber.await() 等插件真正就绪。
const run = async () => {
  // 把插件挂到根上下文。Cordis 会异步执行插件函数，
  // 返回值是该插件的 Fiber 句柄，可用于后续卸载。
  const fiber = root.plugin(counterPlugin)
  await fiber.await()

  // 触发事件。监听器已在上面的插件里注册到 pluginCtx 上，因此能收到。
  // （Cordis 事件沿「子 -> 父」向上冒泡；在子上下文上 emit，子上下文的监听才会收到。）
  pluginCtx.emit('tick', 1)
  pluginCtx.emit('tick', 2)

  console.log('--- 准备卸载插件 ---')
  // 卸载插件：fiber.dispose() 会执行 effect 清理，并摘掉该插件注册的所有事件监听。
  fiber.dispose()
  await fiber.await()

  // 卸载后再 emit，已无人接收（监听器已随插件一起回收）。
  pluginCtx.emit('tick', 3)

  console.log('done')
}

run()
