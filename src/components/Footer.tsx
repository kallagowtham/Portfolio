import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { portfolioData } from "../data/portfolio.config";
import { useCursorTarget } from "../context/CursorContext";

export function Footer() {
  const [showTop, setShowTop] = useState(false);
  const { cursorHandlers } = useCursorTarget();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="relative border-t border-[var(--border)] bg-[var(--bg-surface)] py-10">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <p className="font-mono text-sm text-[var(--text-muted)]">
          Built with <span className="text-[var(--neon-pink)]">♥</span> by{" "}
          <span className="text-[var(--neon-green)]">
            {portfolioData.personal.name}
          </span>
        </p>
        <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
          © {new Date().getFullYear()} — All rights reserved.
        </p>
      </div>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 right-6 z-[7000] flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border)] bg-[rgba(13,17,23,0.9)] text-[var(--neon-green)] shadow-glow-green backdrop-blur-md"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
            aria-label="Back to top"
            {...cursorHandlers}
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
