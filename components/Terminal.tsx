"use client";
import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { useTerminalStore, HistoryEntry } from "@/store/terminalStore";

const COMMANDS: Record<string, string> = {
  about: "/about",
  projects: "/projects",
  certificates: "/certificates",
  contact: "/contact",
  help: "",
  clear: "",
};

const HELP_TEXT = [
  "Available commands:",
  "  about          → Learn about me",
  "  projects       → View my projects",
  "  certificates   → View my certificates",
  "  contact        → Get in touch",
  "  clear          → Clear terminal",
  "  help           → Show this help",
];

export default function Terminal() {
  const [input, setInput] = useState("");
  const [cmdIndex, setCmdIndex] = useState(-1);

  const { history, cmdHistory, addHistory, clearHistory, addCmd } = useTerminalStore();

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const focusInput = () => inputRef.current?.focus();

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newEntries: HistoryEntry[] = [{ type: "input", text: `> ${cmd}` }];

    if (!trimmed) {
      addHistory(newEntries);
      return;
    }

    if (trimmed === "clear") {
      clearHistory();
      return;
    }

    if (trimmed === "help") {
      addHistory([
        ...newEntries,
        ...HELP_TEXT.map((t) => ({ type: "output" as const, text: t })),
      ]);
      return;
    }

    if (COMMANDS[trimmed]) {
      addHistory([
        ...newEntries,
        { type: "output", text: `Navigating to ${trimmed}...` },
      ]);
      setTimeout(() => router.push(COMMANDS[trimmed]), 300);
      return;
    }

    addHistory([
      ...newEntries,
      {
        type: "error",
        text: `Command not found: "${trimmed}". Type "help" for available commands.`,
      },
    ]);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      addCmd(input);
      setCmdIndex(-1);
      handleCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(cmdIndex + 1, cmdHistory.length - 1);
      setCmdIndex(next);
      setInput(cmdHistory[next] || "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(cmdIndex - 1, -1);
      setCmdIndex(next);
      setInput(next === -1 ? "" : cmdHistory[next]);
    }
  };

  return (
    <div className="terminal-window w-full max-w-3xl mx-auto" onClick={focusInput}>
      <div className="terminal-bar">
        <span className="terminal-dot" style={{ background: "#ff5f57" }} />
        <span className="terminal-dot" style={{ background: "#febc2e" }} />
        <span className="terminal-dot" style={{ background: "#28c840" }} />
        <span className="ml-4 text-xs glow-soft opacity-70">pratham@portfolio:~$</span>
      </div>

      <div className="p-4 min-h-[200px] max-h-[400px] overflow-y-auto text-sm leading-relaxed">
        {history.map((entry, i) => (
          <div
            key={i}
            style={{
              color:
                entry.type === "input"
                  ? "#00ff41"
                  : entry.type === "error"
                  ? "#ff4444"
                  : "#a0a0a0",
              fontWeight: entry.type === "input" ? "bold" : "normal",
              marginBottom: "2px",
            }}
          >
            {entry.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="flex items-center px-4 pb-4 gap-2">
        <span className="glow-soft text-sm whitespace-nowrap">pratham@portfolio:~$</span>
        <input
          ref={inputRef}
          className="terminal-input text-sm"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          autoFocus
          spellCheck={false}
          autoComplete="off"
        />
        <span className="cursor" />
      </div>
    </div>
  );
}
