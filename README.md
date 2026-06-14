# typescript-ink7-clear-terminal-a4-unmount-fullscreen-demo

## 简介

精准触发 Ink 7 **路径 A4**：`shouldClearOnUnmount` — `unmount` 过程中且上一帧 `lastOutputHeight >= stdout.rows` 时，最终帧 `clearTerminal`。

## 快速开始

```bash
pnpm install
pnpm start
```

dynamic 行数 **= rows**（满屏）。**按 `q` 退出**，观察退出瞬间绿色 STATIC 是否随整屏 clear 闪一下。stderr 打印 `[A4] unmount while fullscreen`。

## 如何判断 Static 是否被刷新

1. **Command A 全选**或鼠标拖选绿色 STATIC 行，保持选区
2. 按 `q` 退出
3. **选区消失** → Static 被重写（本 demo：unmount 最终帧 `clearTerminal`）
4. **选区保留** → Static 未重写

**本 demo 预期**：按 `q` 瞬间选区应消失（随后进程退出）。

## 教程

Ink `unmount()` 在 stdout 仍可写时会再跑一帧 `onRender()`，此时 `isUnmounting=true`。若之前满屏，走 A4 清屏，避免 scroll viewport 残留。

## 注意事项

- 非满屏时按 q 退出通常不走 A4
- 退出后终端可能空白一瞬，属预期
