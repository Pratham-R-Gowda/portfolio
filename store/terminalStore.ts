import { create } from "zustand";

export interface HistoryEntry {
  type: "input" | "output" | "error";
  text: string;
}

interface TerminalStore {
  history: HistoryEntry[];
  cmdHistory: string[];
  welcomed: boolean;
  setWelcomed: () => void;
  addHistory: (entries: HistoryEntry[]) => void;
  clearHistory: () => void;
  addCmd: (cmd: string) => void;
}

export const useTerminalStore = create<TerminalStore>((set) => ({
  history: [{ type: "output", text: 'Type "help" to see available commands.' }],
  cmdHistory: [],
  welcomed: false,
  setWelcomed: () => set({ welcomed: true }),
  addHistory: (entries) =>
    set((s) => ({ history: [...s.history, ...entries] })),
  clearHistory: () =>
    set({ history: [] }),
  addCmd: (cmd) =>
    set((s) => ({ cmdHistory: [cmd, ...s.cmdHistory] })),
}));
