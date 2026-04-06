"use client";
import { useEffect } from "react";
import MatrixRain from "@/components/MatrixRain";
import TypeWriter from "@/components/TypeWriter";
import Terminal from "@/components/Terminal";
import { useTerminalStore } from "@/store/terminalStore";

const WELCOME_LINES = [
  " ██████╗ ██████╗  █████╗ ████████╗██╗  ██╗ █████╗ ███╗   ███╗",
  " ██╔══██╗██╔══██╗██╔══██╗╚══██╔══╝██║  ██║██╔══██╗████╗ ████║",
  " ██████╔╝██████╔╝███████║   ██║   ███████║███████║██╔████╔██║",
  " ██╔═══╝ ██╔══██╗██╔══██║   ██║   ██╔══██║██╔══██║██║╚██╔╝██║",
  " ██║     ██║  ██║██║  ██║   ██║   ██║  ██║██║  ██║██║ ╚═╝ ██║",
  " ╚═╝     ╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝",
  "",
  "              R  G O W D A",
  "",
  "  Welcome to my interactive portfolio terminal.",
  "  Developer · Builder · Problem Solver",
  "",
  "  ──────────────────────────────────────────────────────────",
];

export default function Home() {
  const { welcomed, setWelcomed } = useTerminalStore();

  useEffect(() => {
    // If already welcomed, mark immediately so terminal shows instantly
  }, []);

  return (
    <main className="content min-h-screen flex flex-col items-center justify-center p-6 gap-8">
      <MatrixRain />

      <div className="w-full max-w-3xl">
        {welcomed ? (
          <div className="glow leading-tight font-mono overflow-x-auto" style={{ fontSize: "clamp(7px, 1.1vw, 13px)", whiteSpace: "pre" }}>
            {WELCOME_LINES.map((line, i) => (
              <div key={i}>{line || "\u00A0"}</div>
            ))}
          </div>
        ) : (
          <TypeWriter
            lines={WELCOME_LINES}
            speed={12}
            onDone={setWelcomed}
            className="glow leading-tight font-mono overflow-x-auto"
            style={{ fontSize: "clamp(7px, 1.1vw, 13px)", whiteSpace: "pre" }}
          />
        )}
      </div>

      {welcomed && (
        <div className="w-full max-w-3xl slide-in">
          <Terminal />
        </div>
      )}

      {welcomed && (
        <p className="text-xs opacity-30 glow-soft slide-in">
          Use keyboard ↑↓ to navigate command history
        </p>
      )}
    </main>
  );
}
