# 09 · 自定义 LLM 适配器（provider 二次开发）

## 你要学到什么

- dsh 的「模型能力」是一个 **seam**：`ctx.llm`（Service Definition）+ 适配器（Provider）+ 模型工具（Consumer）。
- 写一个 Provider = 继承 `LlmAdapter`，实现 `stream()`，再用 `ctx.llm.registerAdapter(['route'], adapter)` 注册。
- 换 provider 即换「整个产品的模型行为」：把 agent 的 `provider` 指向你的 route 即可，无需改任何循环代码。

## 文件说明

- `src/custom-llm-adapter.ts`：`EchoAdapter extends LlmAdapter`，实现 `stream()` 返回写死的 StreamChunk 流；`customLlmAdapter(ctx)` 把它注册到 `ctx.llm`。
- `package.json` / `cordis.yml`：可加载的包 + 挂载配置；`cordis.yml` 第二行把 `main` agent 的 `provider` 改成 `my-echo`。

## 运行（需先构建 dsh，并 link 本包，见 05 的「运行」）

```sh
cd ../deepseek-harness
pnpm dsh --profile headless --patch "$(pwd)/09-dsh-custom-llm-adapter/cordis.yml" "你好"
```

把 `cordis.yml` 里的 `name` 改成你 link 后的真实包名。

## 预期

因为 `main` agent 的 provider 指向 `my-echo`，模型请求走你的 `EchoAdapter`，
输出会是 `（回显）这是来自自定义 EchoAdapter 的回答。`——连接真实 Key 都不需要
（本适配器不调任何远程服务）。这正好验证了「换 provider 即换模型行为」。

## 进阶

- 真实适配器会用 fetch 调你的推理服务，并把 SSE / 响应翻译为 dsh 的
  `block-start / text-delta / block-end / finish` 协议；错误用 `finish { kind:'error' }`
  终态收尾，**绝不跨 stream 抛异常**（见 `packages/llm/llm/src/index.ts` 的 `LlmAdapter`）。
- 想同时支持多模型/多路由？`registerAdapter(providers: string[], adapter)` 的
  第一个参数是路由数组，一个适配器可声明多个 route。
- `llm-retry` 监听 `agent/request-error` 做恢复，而不是包装 `stream`——这是 dsh 的
  刻意设计，没有「持久重试边界」。
