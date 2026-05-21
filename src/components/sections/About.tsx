import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { portfolioData } from "../../data/portfolio.config";
import { useWordScrubReveal } from "../../hooks/useSplitTextReveal";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { MagneticButton } from "../ui/MagneticButton";
import { ScrollReveal } from "../ui/ScrollReveal";

function useCountUp(
  target: number,
  active: boolean,
  reduced: boolean,
): number {
  const [v, setV] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setV(target);
      return;
    }
    let start: number | null = null;
    const dur = 1400;
    const tick = (t: number) => {
      if (start === null) start = t;
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - (1 - p) ** 3;
      setV(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    const id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [active, reduced, target]);

  return v;
}

export function About() {
  const reduced = usePrefersReducedMotion();
  const bioRef = useWordScrubReveal(reduced);
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsActive, setStatsActive] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) setStatsActive(true);
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const s0 = useCountUp(portfolioData.stats[0]?.value ?? 0, statsActive, reduced);
  const s1 = useCountUp(portfolioData.stats[1]?.value ?? 0, statsActive, reduced);
  const s2 = useCountUp(portfolioData.stats[2]?.value ?? 0, statsActive, reduced);
  const counts = [s0, s1, s2];

  return (
    <section
      id="about"
      className="relative scroll-mt-24 border-t border-[var(--border)] bg-hex bg-dot-grid py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <ScrollReveal>
          <motion.div
            className="group relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-2xl border border-[var(--border)] bg-gradient-to-br from-[var(--neon-green)]/25 via-[var(--bg-surface)] to-[var(--neon-pink)]/20 shadow-glow-green lg:mx-0"
            whileHover={reduced ? undefined : { scale: 1.01 }}
          >
            <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.15)_3px)] opacity-60" />
            <div
              className="pointer-events-none absolute inset-0 opacity-0 mix-blend-screen transition-opacity duration-200 group-hover:opacity-100"
              style={{
                background:
                  "linear-gradient(90deg, transparent 40%, rgba(0,255,178,0.25) 50%, transparent 60%)",
                animation: reduced ? undefined : "glitch-shift 0.45s steps(2) infinite",
              }}
            />
            <div className="relative flex h-full flex-col items-center justify-center p-8 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--neon-green)]">
                [ PROFILE_IMAGE ]
              </p>
              <p className="mt-4 font-display text-3xl font-extrabold text-[var(--text-primary)]">
                {portfolioData.personal.name}
              </p>
            </div>
          </motion.div>
        </ScrollReveal>

        <div>
          <ScrollReveal>
            <h2 className="font-mono text-sm uppercase tracking-[0.25em] text-[var(--neon-purple)]">
              &lt; ABOUT_ME /&gt;
            </h2>
            <p
              ref={bioRef}
              className="mt-6 font-body text-lg leading-relaxed text-[var(--text-primary)]"
            >
              {portfolioData.personal.bio}
            </p>
          </ScrollReveal>

          <div ref={statsRef} className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {portfolioData.stats.map((s, i) => (
              <ScrollReveal key={s.label} delay={0.08 * i}>
                <div className="glass-panel rounded-xl p-4 text-center glow-border">
                  <p className="font-display text-3xl font-extrabold text-[var(--neon-green)]">
                    {counts[i]}
                    {s.suffix}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                    {s.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="mt-10">
            <MagneticButton variant="outline" href={portfolioData.personal.cvUrl}>
              Download CV
            </MagneticButton>
          </ScrollReveal>
        </div>
      </div>

      <style>{`
        @keyframes glitch-shift {
          0% { transform: translate(0,0); }
          25% { transform: translate(-3px, 2px); }
          50% { transform: translate(3px, -2px); }
          75% { transform: translate(-2px, -1px); }
          100% { transform: translate(0,0); }
        }
      `}</style>
    </section>
  );
}
