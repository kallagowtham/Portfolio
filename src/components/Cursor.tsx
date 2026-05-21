import { useCursorUi } from "../context/CursorContext";
import { useMagneticCursor } from "../hooks/useMagneticCursor";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { useEffect, useRef } from "react";

const RING_SIZE = 32;
const RING_HOVER = 60;

function useCoarsePointer(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(pointer: coarse)").matches;
}

export function Cursor({ liteMode = false }: { liteMode?: boolean }) {
  const coarse = useCoarsePointer();
  const reduced = usePrefersReducedMotion();
  const { hover, clicking } = useCursorUi();
  const innerRef = useRef<HTMLDivElement>(null);
  const outerWrapRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  const disabled = coarse || reduced || liteMode;

  useMagneticCursor(!disabled, innerRef, outerWrapRef);

  useEffect(() => {
    document.body.style.cursor = disabled ? "" : "none";
    return () => {
      document.body.style.cursor = "";
    };
  }, [disabled]);

  useEffect(() => {
    if (disabled) return;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!ring || !label) return;
    const border = hover ? "var(--neon-pink)" : "var(--neon-green)";
    const size = hover ? RING_HOVER : RING_SIZE;
    ring.style.width = `${size}px`;
    ring.style.height = `${size}px`;
    ring.style.borderColor = border;
    ring.style.boxShadow = hover ? "0 0 28px rgba(255, 45, 120, 0.45)" : "0 0 22px rgba(0, 255, 178, 0.35)";
    ring.style.transform = `scale(${clicking ? 0.88 : 1})`;
    label.style.opacity = hover ? "1" : "0";
  }, [hover, clicking, disabled]);

  if (disabled) return null;

  return (
    <>
      <div ref={outerWrapRef} className="pointer-events-none fixed left-0 top-0 z-[10000] will-change-transform" style={{ transform: "translate3d(-9999px,-9999px,0)" }}>
        <div ref={ringRef} className="relative flex items-center justify-center rounded-full border transition-[width,height,border-color] duration-200 ease-out will-change-transform" style={{ width: RING_SIZE, height: RING_SIZE, borderWidth: 1, borderStyle: "solid", borderColor: "var(--neon-green)", boxShadow: "0 0 22px rgba(0, 255, 178, 0.35)" }}>
          <span ref={labelRef} className="font-mono text-[9px] font-bold uppercase tracking-widest text-[var(--neon-pink)] opacity-0 transition-opacity duration-200">CLICK</span>
        </div>
      </div>
      <div ref={innerRef} className="pointer-events-none fixed left-0 top-0 z-[10001] h-[6px] w-[6px] rounded-full bg-[var(--neon-green)] shadow-[0_0_12px_rgba(0,255,178,0.9)] will-change-transform" style={{ transform: "translate3d(-9999px,-9999px,0) translate(-50%, -50%)" }} aria-hidden />
    </>
  );
}
