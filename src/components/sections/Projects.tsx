import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { useMemo, useState } from "react";
import {
  portfolioData,
  type ProjectStatus,
} from "../../data/portfolio.config";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { useScrambleTitle } from "../../hooks/useScrambleTitle";
import { useCursorTarget } from "../../context/CursorContext";
import { ScrollReveal } from "../ui/ScrollReveal";

const FILTERS: { id: "all" | ProjectStatus; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "completed", label: "COMPLETED" },
  { id: "ongoing", label: "ONGOING" },
];

export function Projects() {
  const reduced = usePrefersReducedMotion();
  const titleRef = useScrambleTitle("[ PROJECTS ]", reduced);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const { cursorHandlers } = useCursorTarget();

  const list = useMemo(() => {
    if (filter === "all") return [...portfolioData.projects];
    return portfolioData.projects.filter((p) => p.status === filter);
  }, [filter]);

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-[var(--border)] bg-dot-grid py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <h2
            ref={titleRef}
            className="font-display text-4xl font-extrabold text-[var(--text-primary)] sm:text-5xl"
          />
        </ScrollReveal>

        <LayoutGroup>
          <div className="mt-10 flex flex-wrap gap-3">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`relative rounded-full px-5 py-2 font-mono text-xs uppercase tracking-[0.25em] transition-colors ${
                  filter === f.id
                    ? "text-[var(--bg-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
                {...cursorHandlers}
              >
                {filter === f.id && (
                  <motion.span
                    layoutId="project-tab"
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--neon-green)] shadow-glow-green"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {f.label}
              </button>
            ))}
          </div>
        </LayoutGroup>

        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.article
                key={p.id}
                layout
                initial={reduced ? false : { opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.45, delay: reduced ? 0 : 0.04 * i }}
                whileHover={
                  reduced
                    ? undefined
                    : { y: -8, transition: { duration: 0.25 } }
                }
                className={`group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[rgba(13,17,23,0.72)] p-6 shadow-none backdrop-blur-xl transition-shadow duration-300 hover:shadow-[0_0_48px_rgba(0,255,178,0.12)] ${
                  p.featured ? "md:col-span-2 md:flex md:gap-10" : ""
                }`}
                style={{ willChange: "transform" }}
              >
                <div
                  className="absolute left-0 top-0 h-full w-0.5 bg-gradient-to-b from-[var(--neon-green)] via-[var(--neon-pink)] to-[var(--neon-purple)]"
                  aria-hidden
                />
                <div className={p.featured ? "md:flex-1" : ""}>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-[rgba(0,255,178,0.08)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--neon-green)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-[var(--text-primary)] transition-transform duration-300 group-hover:translate-x-1">
                    {p.title}
                  </h3>
                  <p className="mt-3 font-body text-[var(--text-muted)] transition-transform duration-300 group-hover:translate-x-0.5">
                    {p.description}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    {p.github ? (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 font-mono text-xs text-[var(--neon-green)] hover:underline"
                        {...cursorHandlers}
                      >
                        <Github size={16} /> GitHub
                      </a>
                    ) : null}
                    {p.live ? (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 font-mono text-xs text-[var(--neon-pink)] hover:underline"
                        {...cursorHandlers}
                      >
                        <ExternalLink size={16} /> Live
                      </a>
                    ) : null}
                    <span
                      className={`ml-auto rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest ${
                        p.status === "completed"
                          ? "bg-[rgba(0,255,178,0.12)] text-[var(--neon-green)]"
                          : "bg-[rgba(255,45,120,0.12)] text-[var(--neon-pink)]"
                      }`}
                    >
                      {p.status}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
