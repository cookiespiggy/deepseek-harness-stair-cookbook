# 02 · Cordis 基础：Service 子类、provide/inject、声明合并

## 你要学到什么

- 用 `class X extends Service { super(ctx, 'name') }` 定义一个可共享的「服务」。
- 实例化即「提供」（provide）：`new Greeter(ctx)` 让其它插件能用 `ctx.greeter`。
- 用插件对象的 `inject: ['greeter']` 声明依赖，Cordis 会等依赖就绪再执行 `apply`。
- TypeScript 里通过 `declare module` 把新服务「合并」进 `ctx` 的类型（见下方说明）。

## 文件说明

- `index.js`：定义 `Greeter` 服务，一个插件提供它，另一个插件消费它。
- `package.json`：依赖 `cordis`。

## 运行

```sh
npm install
npm start
```

预期输出：

```
[provider] Greeter 服务已提供
[consumer] 调用服务： 你好，世界！
done
```

## 类型声明合并（TypeScript 专属）

本例用纯 JS 运行，无需类型标注即可访问 `ctx.greeter`。在 dsh 的 TypeScript 源码里，
新增服务需要让 `ctx`「认识」它，靠的是声明合并：

```ts
declare module 'cordis' {
  interface Context {
    greeter: Greeter
  }
}
```

dsh 几乎所有 `ctx.*`（如 `ctx.tools`、`ctx.llm`、`ctx.fs`、`ctx.agentLoop`）都是这样
被合并进 `Context` 的。这就是为什么在编辑器里输入 `ctx.` 就能自动补全出几十个能力——
它们全来自各插件对 `Context` 接口的声明合并。
