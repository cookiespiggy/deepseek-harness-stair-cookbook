# 03 · Cordis 基础：事件与 waterfall 拦截点

## 你要学到什么

- 事件有多种派发模式：`emit`（通知）、`parallel`、`serial`、`bail`、`waterfall`（组合）。
- `emit/on` 是 fire-and-forget 的通知，对应 dsh 里「已发生的事情」。
- `waterfall` 既是**委托链**也是**拦截点**：监听器 `(...args, next)`，调用 `next()` 放行，直接 `return` 即短路。
- 这正是 dsh 的 `agent/pre-step`、`tools/execute`、`llm/stream` 等扩展点的底层机制。

## 文件说明

- `index.js`：先演示 `emit/on`，再演示 waterfall 的「放行」与「短路」两种行为。

## 运行

```sh
npm install
npm start
```

预期输出：

```
[log] hello from emit
[listener 1] 收到问题： 正常问题
结果 A = 默认回答
[listener 1] 收到问题： blocked
[listener 2] 直接拦截，不再向下委托
结果 B = 被拦截
done
```

## 与 dsh 的对应关系

dsh 把「模型请求之前、工具执行之前、流式输出之前」都做成 waterfall 扩展点：

- 想**放行**就 `next()`（如同本例的 `listener 1`）；
- 想**拒绝 / 改写**就直接 `return`（如同本例 `listener 2` 的拦截）。

所以「给 dsh 加一个新行为」常常就是：注册一个事件监听器，在恰当的扩展点 `next()` 或 `return`。三步走完基础，下面正式进入 dsh。

> 注：本例用的 Cordis 版本中，waterfall 通过「复用同一个参数数组」向下委托，
> 因此中间监听器更常见的职责是**观察 / 拦截 / 改写上下文**，而非「逐层变换同一个返回值」。
> dsh 的实战用法正是后者——它在扩展点里改写消息、拦截请求，而不是做值变换管道。
