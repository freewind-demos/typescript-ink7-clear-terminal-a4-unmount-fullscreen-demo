#!/usr/bin/env node
import { Box, Static, Text, render, useApp, useInput, useStdout } from "ink";
import { type FC, useMemo } from "react";

// Ink 路径 A4：shouldClearOnUnmount — unmount 时上一帧曾 fullscreen → clearTerminal
const STATIC_MARKER = "▓▓▓ STATIC ▓▓▓ 满屏时按 q 退出若闪 = clearTerminal(A4 unmount fullscreen)";

const App: FC = () => {
  const { exit } = useApp();
  const { stdout } = useStdout();
  const rows = stdout?.rows ?? 24;

  // 始终 rows 行 dynamic，保持 wasFullscreen
  const dynamicLines = useMemo(() => {
    return Array.from({ length: rows }, (_, index) => {
      return `dynamic ${String(index + 1).padStart(3, "0")} / ${rows} | rows=${rows} | 按 q 退出触发 A4`;
    });
  }, [rows]);

  useInput((input) => {
    if (input === "q") {
      process.stderr.write(`[A4] unmount while fullscreen: lastOutputHeight>=${rows}\n`);
      exit();
    }
  });

  return (
    <Box flexDirection="column">
      <Static items={[STATIC_MARKER]}>
        {(item) => (
          <Text bold color="green">
            {item}
          </Text>
        )}
      </Static>

      <Box flexDirection="column" marginTop={1}>
        <Text bold>Ink A4 · shouldClearOnUnmount</Text>
        <Text dimColor>dynamic = rows 行满屏 | 按 q 退出（unmount final frame clearTerminal）</Text>
        {dynamicLines.map((line) => (
          <Text key={line}>{line}</Text>
        ))}
      </Box>
    </Box>
  );
};

render(<App />);
