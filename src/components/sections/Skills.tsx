import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { useLayoutEffect, useRef } from "react";
import { portfolioData, type SkillCategory } from "../../data/portfolio.config";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { useScrambleTitle } from "../../hooks/useScrambleTitle";
import { ScrollReveal } from "../ui/ScrollReveal";

gsap.registerPlugin(ScrollTrigger);

function barColor(cat: SkillCategory): string {
  switch (cat) {
    case "defense":
      return "var(--neon-green)";
    case "offense":
    case "web":
      return "var(--neon-pink)";
    default:
      return "var(--neon-purple)";
  }
}

export function Skills() {
  const reduced = usePrefersReducedMotion();
  const titleRef = useScrambleTitle("SKILLS & ARSENAL", reduced);
  const barsWrap = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!barsWrap.current) return;
    if (reduced) {
      barsWrap.current.querySelectorAll<HTMLElement>("[data-bar]").forEach((b) => {
        b.style.transform = "scaleX(1)";
      });
      barsWrap.current.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const t = Number(el.dataset.target ?? 0);
        el.textContent = `${t}%`;
      });
      return;
    }
    const bars = barsWrap.current.querySelectorAll<HTMLElement>("[data-bar]");
    const tweens: gsap.core.Tween[] = [];
    bars.forEach((bar) => {
      tweens.push(
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.1,
            ease: "power2.out",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: bar,
              start: "top 80%",
              once: true,
            },
          },
        ),
      );
    });
    const nums = barsWrap.current.querySelectorAll<HTMLElement>("[data-count]");
    const numTweens: gsap.core.Tween[] = [];
    nums.forEach((el) => {
      const end = Number(el.dataset.target ?? 0);
      const obj = { v: 0 };
      numTweens.push(
        gsap.to(obj, {
          v: end,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.v)}%`;
          },
        }),
      );
    });
    return () => {
      tweens.forEach((t) => t.scrollTrigger?.kill());
      numTweens.forEach((t) => t.scrollTrigger?.kill());
    };
  }, [reduced]);

  return (
    <section
      id="skills"
      className="relative scroll-mt-24 overflow-hidden border-t border-[var(--border)] py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 20% 30%, rgba(0,255,178,0.12), transparent 45%), radial-gradient(circle at 80% 60%, rgba(255,45,120,0.1), transparent 40%)",
          animation: reduced ? undefined : "spin-slow 48s linear infinite",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <h2
            ref={titleRef}
            className="font-display text-4xl font-extrabold text-[var(--text-primary)] sm:text-5xl"
          />
        </ScrollReveal>

        <div
          ref={barsWrap}
          className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          {portfolioData.skills.map((s, i) => (
            <ScrollReveal key={s.name} delay={0.04 * i}>
              <div className="rounded-xl border border-[var(--border)] bg-[rgba(13,17,23,0.55)] p-5 backdrop-blur-md">
                <div className="flex items-end justify-between gap-4">
                  <p className="font-mono text-sm text-[var(--text-primary)]">
                    {s.name}
                  </p>
                  <span
                    data-count
                    data-target={s.level}
                    className="font-mono text-xs text-[var(--neon-green)]"
                  >
                    0%
                  </span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[rgba(255,255,255,0.06)]">
                  <div
                    data-bar
                    data-width={`${s.level}%`}
                    className="h-full w-full origin-left will-change-transform"
                    style={{
                      transform: "scaleX(0)",
                      width: `${s.level}%`,
                      background: barColor(s.category),
                      boxShadow: `0 0 16px ${barColor(s.category)}`,
                    }}
                  />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {portfolioData.skills.map((s) => (
            <motion.span
              key={`pill-${s.name}`}
              layout
              whileHover={{ scale: 1.06, y: -2 }}
              className="rounded-full border border-[var(--border)] bg-[rgba(13,17,23,0.65)] px-4 py-2 font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] shadow-none transition-shadow duration-300 hover:border-[var(--neon-green)] hover:text-[var(--neon-green)] hover:shadow-glow-green"
            >
              {s.name}
            </motion.span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg) scale(1.1); }
          to { transform: rotate(360deg) scale(1.1); }
        }
      `}</style>
    </section>
  );
}
