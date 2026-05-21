import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCursorTarget } from "../context/CursorContext";
import { useActiveSection, type SectionId } from "../hooks/useActiveSection";
import { scrollToSection } from "../hooks/useLenis";

const LINKS: { id: SectionId; label: string; hash: string }[] = [
  { id: "hero", label: "Home", hash: "#hero" },
  { id: "about", label: "About", hash: "#about" },
  { id: "skills", label: "Skills", hash: "#skills" },
  { id: "projects", label: "Projects", hash: "#projects" },
  { id: "experience", label: "Experience", hash: "#experience" },
  { id: "contact", label: "Contact", hash: "#contact" },
];

export function Navbar({ visible }: { visible: boolean }) {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const { cursorHandlers } = useCursorTarget();

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const p = max > 0 ? doc.scrollTop / max : 0;
      setProgress(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (hash: string) => {
    setOpen(false);
    scrollToSection(hash);
  };

  return (
    <>
      <motion.div
        className="fixed left-0 right-0 top-0 z-[9000] h-0.5 bg-[var(--bg-surface)]"
        aria-hidden
        initial={false}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.35 }}
      >
        <div
          className="h-full origin-left bg-[var(--neon-green)] shadow-[0_0_12px_rgba(0,255,178,0.6)] transition-[transform] duration-150 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </motion.div>

      <motion.header
        className={`fixed left-0 right-0 top-0.5 z-[8000] border-b border-[var(--border)] bg-[rgba(5,10,14,0.6)] backdrop-blur-[20px] ${visible ? "pointer-events-auto" : "pointer-events-none"}`}
        initial={false}
        animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -12 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <button
            type="button"
            onClick={() => go("#hero")}
            className="group flex items-center gap-2 font-display text-xl font-extrabold tracking-tight text-[var(--text-primary)]"
            {...cursorHandlers}
          >
            KG.
            <span className="inline-block h-2 w-2 rounded-full bg-[var(--neon-green)] shadow-[0_0_12px_rgba(0,255,178,0.8)]" />
          </button>

          <ul className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => (
              <li key={l.hash}>
                <button
                  type="button"
                  onClick={() => go(l.hash)}
                  className={`relative font-mono text-xs uppercase tracking-[0.2em] transition-colors ${
                    active === l.id
                      ? "text-[var(--neon-green)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                  {...cursorHandlers}
                >
                  {l.label}
                  {active === l.id && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-px bg-[var(--neon-green)] shadow-[0_0_8px_rgba(0,255,178,0.8)]"
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="rounded-lg border border-[var(--border)] p-2 text-[var(--neon-green)] md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[8500] flex flex-col items-center justify-center bg-[rgba(5,10,14,0.96)] backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <nav className="flex flex-col gap-6">
              {LINKS.map((l, i) => (
                <motion.button
                  key={l.hash}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ delay: 0.05 * i, duration: 0.35 }}
                  className="font-mono text-lg uppercase tracking-[0.35em] text-[var(--text-primary)]"
                  onClick={() => go(l.hash)}
                >
                  {l.label}
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
