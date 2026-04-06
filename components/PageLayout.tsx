"use client";
import { useRouter } from "next/navigation";
import MatrixRain from "./MatrixRain";

interface Props {
  title: string;
  prompt: string;
  children: React.ReactNode;
}

export default function PageLayout({ title, prompt, children }: Props) {
  const router = useRouter();

  return (
    <main className="content min-h-screen flex flex-col items-center justify-start p-6 pt-10 gap-6">
      <MatrixRain />

      <div className="terminal-window w-full max-w-4xl">
        {/* Title bar */}
        <div className="terminal-bar">
          <span className="terminal-dot" style={{ background: "#ff5f57" }} />
          <span className="terminal-dot" style={{ background: "#febc2e" }} />
          <span className="terminal-dot" style={{ background: "#28c840" }} />
          <span className="ml-4 text-xs glow-soft opacity-70">
            pratham@portfolio:~/{prompt}
          </span>
        </div>

        {/* Header */}
        <div className="px-6 pt-5 pb-2 border-b border-green-900">
          <div className="text-xs opacity-50 mb-1">pratham@portfolio:~$ cat {prompt}.txt</div>
          <h1 className="glow text-2xl font-bold tracking-widest uppercase">{title}</h1>
        </div>

        {/* Content */}
        <div className="p-6">{children}</div>

        {/* Back */}
        <div className="px-6 pb-5 border-t border-green-900 pt-4">
          <button
            onClick={() => router.push("/")}
            className="text-xs glow-soft hover:glow transition-all duration-200 cursor-pointer"
          >
            ← cd .. &nbsp;(back to home)
          </button>
        </div>
      </div>
    </main>
  );
}
