import { useEffect, useState } from "react";

export type TerminalLine = {
  prompt: string;
  command: string;
  output: string;
};

type Props = {
  lines: TerminalLine[];
  typingSpeedMs?: number;
  className?: string;
};

export function TerminalText({
  lines,
  typingSpeedMs = 42,
  className = "",
}: Props) {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [showOutput, setShowOutput] = useState(false);

  const current = lines[lineIdx];

  useEffect(() => {
    if (!current) return;

    if (!showOutput) {
      if (charIdx < current.command.length) {
        const t = window.setTimeout(
          () => setCharIdx((c) => c + 1),
          typingSpeedMs,
        );
        return () => clearTimeout(t);
      }
      const t = window.setTimeout(() => setShowOutput(true), 320);
      return () => clearTimeout(t);
    }

    const t = window.setTimeout(() => {
      if (lineIdx + 1 < lines.length) {
        setLineIdx((i) => i + 1);
        setCharIdx(0);
        setShowOutput(false);
      }
    }, 520);
    return () => clearTimeout(t);
  }, [charIdx, current, lineIdx, lines.length, showOutput, typingSpeedMs]);

  return (
    <div
      className={`rounded-xl border border-[var(--border)] bg-[rgba(5,10,14,0.85)] p-5 font-mono text-sm shadow-inner ${className}`}
    >
      {lines.map((line, i) => {
        const past = i < lineIdx;
        const active = i === lineIdx;
        const cmdVisible = past
          ? line.command
          : active
            ? line.command.slice(0, charIdx)
            : "";

        return (
          <div key={`${line.prompt}-${i}`} className="mb-4 last:mb-0">
            <div className="flex flex-wrap items-baseline gap-x-1">
              <span className="text-[var(--neon-green)]">{line.prompt}</span>
              <span className="text-[var(--text-muted)]">$</span>
              <span className="text-[var(--text-primary)]">{cmdVisible}</span>
              {active && !showOutput && charIdx < line.command.length && (
                <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-[var(--neon-green)] align-middle" />
              )}
            </div>
            {(past || (active && showOutput)) && (
              <p className="mt-2 border-l-2 border-[var(--neon-purple)]/40 pl-3 text-[var(--text-muted)]">
                {line.output}
              </p>
            )}
          </div>
        );
      })}
      {lineIdx === lines.length - 1 && showOutput && (
        <span className="mt-1 inline-block h-4 w-2 animate-pulse bg-[var(--neon-green)]" />
      )}
    </div>
  );
}
