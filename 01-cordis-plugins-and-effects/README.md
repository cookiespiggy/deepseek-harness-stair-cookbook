# 01 · Cordis 基础：Context / 插件 / effect 生命周期

## 你要学到什么

- `Context` 是 Cordis 的依赖注入容器，也是 dsh 的「运行时」本体。
- 「插件」可以就是一个函数 `(ctx) => void | 清理函数`，挂在某个 Context 上。
- `ctx.effect(fn)` 注册副作用，`fn` 返回的清理函数会在插件卸载时自动执行。
- 插件卸载 = 所有 effect 与事件监听一起回收，不留残留。

## 文件说明

- `package.json`：声明依赖 `cordis`（dsh 站在这套框架之上），`npm start` 即运行。
- `index.js`：最小可运行示例，含中文注释。

## 运行

```sh
npm install
npm start
```

预期输出（顺序可能略有差异，但结构一致）：

```
[effect] counterPlugin 已加载，开始监听 tick 事件
[tick] 第 1 次收到，value=1
[tick] 第 2 次收到，value=2
--- 准备卸载插件 ---
[effect] counterPlugin 卸载，累计处理了 2 次 tick，并释放监听
done
```

注意最后那次 `tick=3` 不再有任何输出：监听器已随 `fiber.dispose()` 一起被回收。

## 与 dsh 的对应关系

dsh 里「一切皆插件」正是这个模型：模型适配器、工具注册表、agent 循环、会话日志……全是挂在根 Context 上的插件。理解这里的三件事（插件、effect、事件），再看 dsh 时就不会被几十个包吓到——它们只是不同的插件而已。
