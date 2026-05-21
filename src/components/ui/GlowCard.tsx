import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  glow?: "green" | "pink" | "purple";
};

const glowMap = {
  green: "hover:shadow-[0_0_40px_rgba(0,255,178,0.2)]",
  pink: "hover:shadow-[0_0_40px_rgba(255,45,120,0.22)]",
  purple: "hover:shadow-[0_0_40px_rgba(123,94,167,0.22)]",
};

export function GlowCard({
  children,
  className = "",
  glow = "green",
}: Props) {
  return (
    <motion.div
      className={`glass-panel glow-border rounded-2xl p-6 transition-shadow duration-300 ${glowMap[glow]} ${className}`}
      style={{ willChange: "transform" }}
    >
      {children}
    </motion.div>
  );
}
