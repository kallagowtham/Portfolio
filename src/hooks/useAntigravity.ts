import { useSpring } from "@react-spring/web";
import { useCallback, useEffect, useRef } from "react";

const MAX_PUSH = 36;

/** Push floating elements away from cursor (inverse gravity) */
export function useAntigravity(enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [{ tx, ty }, api] = useSpring(() => ({
    tx: 0,
    ty: 0,
    config: { mass: 0.8, tension: 220, friction: 26 },
  }));

  const onMove = useCallback(
    (e: MouseEvent) => {
      if (!enabled || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const strength = Math.max(0, 1 - dist / 220);
      const push = (MAX_PUSH * strength) / dist;
      api.start({ tx: -dx * push, ty: -dy * push });
    },
    [api, enabled],
  );

  useEffect(() => {
    if (!enabled) return;
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled, onMove]);

  return { ref, tx, ty, api };
}
