// 本文件对应「阶梯 02：Service 子类、provide/inject、声明合并」。
// 运行：npm install && npm start

import { Context, Service } from 'cordis'

// 定义一个「服务」（Service）。服务是 Cordis 里被其它插件共享的能力单元。
// 约定：继承 Service，并在构造函数里调用 super(ctx, '服务名')。
// 这一行会把自身注册到 ctx.<服务名>，其它插件即可通过 ctx.<服务名> 使用它。
class Greeter extends Service {
  constructor(ctx) {
    super(ctx, 'greeter')
    this.greeting = '你好'
  }

  greet(name) {
    return `${this.greeting}，${name}！`
  }
}

const root = new Context()

// 提供服务方：在一个插件里 new 出 Greeter(ctx)，即把 greeter 挂到根上下文。
// （dsh 里 model 适配器、fs、llm 等「能力」都是这样作为 Service 提供的。）
root.plugin((ctx) => {
  // 实例化即 provide；插件卸载时，Cordis 会自动把该服务从 ctx 上摘掉。
  new Greeter(ctx)
  console.log('[provider] Greeter 服务已提供')
})

// 消费服务方：通过 inject 声明依赖。Cordis 会等 greeter 被提供后再执行 apply，
// 因此这里能安全地使用 ctx.greeter，不会因为顺序问题拿到 undefined。
root.plugin({
  name: 'consumer',
  inject: ['greeter'],
  apply(ctx) {
    console.log('[consumer] 调用服务：', ctx.greeter.greet('世界'))
  },
})

console.log('done')
