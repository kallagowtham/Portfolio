import { useEffect, useRef, type RefObject } from "react";

const LERP = 0.14;
const LAG_MS = 80;

/**
 * Smooth cursor follow: inner dot snaps to pointer; outer ring lerps (~80ms feel).
 * Applies transforms directly to the provided elements for fewer React re-renders.
 */
export function useMagneticCursor(
  enabled: boolean,
  innerDot: RefObject<HTMLDivElement | null>,
  outerRing: RefObject<HTMLDivElement | null>,
) {
  const outerPos = useRef({ x: 0, y: 0 });
  const outerTarget = useRef({ x: 0, y: 0 });
  const lastMove = useRef(0);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      lastMove.current = performance.now();
      outerTarget.current = { x: e.clientX, y: e.clientY };
      const inner = innerDot.current;
      if (inner) {
        inner.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    const tick = () => {
      const now = performance.now();
      const dt = Math.min(1, (now - lastMove.current) / LAG_MS);
      const o = outerPos.current;
      const t = outerTarget.current;
      o.x += (t.x - o.x) * (LERP + (1 - dt) * 0.05);
      o.y += (t.y - o.y) * (LERP + (1 - dt) * 0.05);
      const outer = outerRing.current;
      if (outer) {
        outer.style.transform = `translate3d(${o.x}px, ${o.y}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [enabled, innerDot, outerRing]);
}
