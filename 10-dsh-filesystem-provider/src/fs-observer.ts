// 阶梯 10：理解并扩展 dsh 的文件系统 seam。
//
// dsh 的「文件能力」是教科书级的 seam：
//   Service Definition  —— ctx.fs（路径规范、有界文本 IO、原子变更）
//   Provider            —— dsh-fs-local / dsh-fs-sandbox / dsh-fs-e2b
//   Consumer            —— 模型工具 tool-fs / tool-fs-search
//
// 关键洞察：**消费方只依赖 Service Definition，不依赖具体 provider**。
// 所以把一个 provider 从「本地」换成「远程沙箱」，tool-fs 完全不用改。
//
// 这一份插件演示两种「扩展 fs 行为」的方式：
//   (A) 观察式：监听 fs/* 事件（如同 dsh-fs-observation-policy 的先读后写守卫），
//        最安全，不碰底层实现；
//   (B) 替换式：实现 fs Service Definition，注册为新的 provider（见下方注释与
//        文件末尾的指引，完整契约在 packages/fs/fs-local/src）。

import { Context } from '@deepseek-ai/cordis'

export function fsObserver(ctx: Context) {
  // (A) 观察式扩展：在每次「写」发生前/后拿到事件，做审计或策略。
  //     具体事件名以 packages/fs 的 SessionEventMap 为准；这里用 fs/write 示意。
  ctx.on('fs/write', (payload: unknown) => {
    console.log('[fs-observer] 即将写入文件:', JSON.stringify(payload))
  })

  // (B) 替换式扩展的「占位说明」（不要直接运行这部分）：
  //
  //   你要实现 fs 的 Service Definition（提供 ctx.fs），常见做法是继承
  //   packages/fs 暴露的基类，并实现其全部方法（read / write / edit /
  //   list / search 等），然后用类似下面的方式把它作为 provider 提供出来：
  //
  //     class MyFsProvider extends FsService {
  //       // 实现读取、写入、原子变更、有界文本 IO 等方法
  //     }
  //     // 在一个插件里：new MyFsProvider(ctx)   // 即把 ctx.fs 指向你的实现
  //
  //   之后在 cordis.yml 里把 fs-local 那一行换成你的 provider 包名即可，
  //   tool-fs 等消费方无需任何改动。完整契约见 packages/fs/README.md 与
  //   packages/fs/fs-local/src。
}
