import { layoutWithLines, prepareWithSegments } from "@chenglou/pretext";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const ASCII_TOP = "╔══════════════════════════════════════╗";
const ASCII_BOT = "╚══════════════════════════════════════╝";

type Props = { welcomeName: string; onDone: () => void; liteMode?: boolean };

function useTypedLines(lines: string[], speed = 20) {
  const [idx, setIdx] = useState(0);
  const [char, setChar] = useState(0);

  useEffect(() => {
    if (!lines[idx]) return;
    const line = lines[idx];
    let t: number;
    if (char < line.length) {
      t = window.setTimeout(() => setChar((c) => c + 1), speed);
    } else if (idx + 1 < lines.length) {
      t = window.setTimeout(() => {
        setIdx((i) => i + 1);
        setChar(0);
      }, 180);
    }
    return () => clearTimeout(t);
  }, [idx, char, lines, speed]);

  return lines.map((l, i) => (i < idx ? l : i === idx ? l.slice(0, char) : ""));
}

export function Preloader({ welcomeName, onDone, liteMode = false }: Props) {
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const finishedRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  const raw = useMemo(
    () => ["INITIALIZING SYSTEM...", "LOADING PORTFOLIO...", `WELCOME, ${welcomeName.toUpperCase()}`],
    [welcomeName],
  );

  const prepared = useMemo(() => raw.map((line) => prepareWithSegments(line, '600 14px "Share Tech Mono"')), [raw]);
  const typed = useTypedLines(raw, liteMode ? 14 : 20);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onDoneRef.current();
  }, []);

  useGSAP(() => {
    const t = window.setTimeout(() => {
      gsap.to(curtainRef.current, {
        clipPath: "inset(100% 0% 0% 0%)",
        duration: reduced ? 0.45 : 0.85,
        ease: "power3.inOut",
        onComplete: finish,
      });
    }, reduced ? 700 : 2500);
    return () => clearTimeout(t);
  }, { scope: rootRef, dependencies: [reduced, finish] });

  return (
    <div ref={rootRef} className="fixed inset-0 z-[11000] flex items-center justify-center bg-[var(--bg-primary)]" aria-busy="true" aria-label="Loading">
      <div ref={curtainRef} className="absolute inset-0 flex flex-col items-center justify-center bg-[var(--bg-primary)]" style={{ clipPath: "inset(0% 0% 0% 0%)" }}>
        <pre className="mb-6 font-mono text-[10px] text-[var(--neon-green)]/80 sm:text-xs">{ASCII_TOP}</pre>
        <div className="max-w-[min(90vw,520px)] space-y-3 px-4 text-center font-mono text-sm text-[var(--neon-green)] sm:text-base">
          {typed.map((line, i) => {
            const maxWidth = Math.max(220, Math.min(520, Math.floor(window.innerWidth * 0.84)));
            const wrapped = layoutWithLines(prepared[i], maxWidth, 22).lines;
            return (
              <p key={i} className={i === 1 ? "text-[var(--neon-pink)]" : i === 2 ? "text-[var(--text-primary)]" : ""}>
                {(wrapped.length ? wrapped : [{ text: line }]).map((w, wi) => (
                  <span key={wi} className="block">{w.text}</span>
                ))}
              </p>
            );
          })}
        </div>
        <pre className="mt-6 font-mono text-[10px] text-[var(--neon-green)]/80 sm:text-xs">{ASCII_BOT}</pre>
      </div>
    </div>
  );
}
