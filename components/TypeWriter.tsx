"use client";
import { useEffect, useState } from "react";

interface Props {
  lines: string[];
  speed?: number;
  onDone?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

export default function TypeWriter({ lines, speed = 40, onDone, className, style }: Props) {
  const [displayed, setDisplayed] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (currentLine >= lines.length) {
      setDone(true);
      onDone?.();
      return;
    }

    if (currentChar < lines[currentLine].length) {
      const t = setTimeout(() => {
        setDisplayed((prev) => {
          const updated = [...prev];
          updated[currentLine] = (updated[currentLine] || "") + lines[currentLine][currentChar];
          return updated;
        });
        setCurrentChar((c) => c + 1);
      }, speed);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setCurrentLine((l) => l + 1);
        setCurrentChar(0);
      }, speed * 3);
      return () => clearTimeout(t);
    }
  }, [currentLine, currentChar, lines, speed, onDone]);

  return (
    <div className={className} style={style}>
      {displayed.map((line, i) => (
        <div key={i} className="slide-in" style={{ animationDelay: `${i * 0.05}s` }}>
          {line || "\u00A0"}
        </div>
      ))}
      {!done && <span className="cursor" />}
    </div>
  );
}
