import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import { useCursorTarget } from "../../context/CursorContext";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

const RADIUS = 80;
const STRENGTH = 0.4;

type Props = {
  children: React.ReactNode;
  variant: "primary" | "outline";
  href?: string;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

export function MagneticButton({
  children,
  variant,
  href,
  className = "",
  type = "button",
  disabled,
  onClick,
}: Props) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  const reduced = usePrefersReducedMotion();
  const { cursorHandlers } = useCursorTarget();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 280, damping: 22, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 280, damping: 22, mass: 0.4 });

  const handleMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist < RADIUS && dist > 0) {
      const f = ((RADIUS - dist) / RADIUS) * STRENGTH;
      x.set(dx * f);
      y.set(dy * f);
    } else {
      x.set(0);
      y.set(0);
    }
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    variant === "primary"
      ? "bg-[var(--neon-green)] text-[var(--bg-primary)] shadow-glow-green hover:brightness-110"
      : "border border-[var(--neon-pink)] text-[var(--neon-pink)] bg-transparent hover:bg-[rgba(255,45,120,0.08)]";

  const cls = `inline-flex items-center justify-center rounded-full px-8 py-3 font-mono text-sm font-semibold uppercase tracking-widest transition-colors will-change-transform ${base} ${className}`;

  const motionProps = reduced
    ? {}
    : {
        style: { x: sx, y: sy },
        onMouseMove: handleMove,
        onMouseLeave: reset,
      };

  if (href) {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={cls}
        {...cursorHandlers}
        {...motionProps}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cls}
      {...cursorHandlers}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}
