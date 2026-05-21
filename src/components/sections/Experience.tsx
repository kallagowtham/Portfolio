import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpen, Code2, Trophy } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import { portfolioData, type ExperienceType } from "../../data/portfolio.config";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { ScrollReveal } from "../ui/ScrollReveal";

gsap.registerPlugin(ScrollTrigger);

function Icon({ type }: { type: ExperienceType }) {
  const common = { size: 22, className: "text-[var(--bg-primary)]" };
  if (type === "education") return <BookOpen {...common} />;
  if (type === "achievement") return <Trophy {...common} />;
  return <Code2 {...common} />;
}

export function Experience() {
  const reduced = usePrefersReducedMotion();
  const root = useRef<HTMLElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (reduced || !line.current || !root.current) return;
    gsap.fromTo(
      line.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        transformOrigin: "top center",
        scrollTrigger: {
          trigger: root.current,
          start: "top 75%",
          end: "bottom 35%",
          scrub: true,
        },
      },
    );
  }, [reduced]);

  return (
    <section
      ref={root}
      id="experience"
      className="relative scroll-mt-24 border-t border-[var(--border)] py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <h2 className="font-display text-4xl font-extrabold text-gradient sm:text-5xl">
            Experience
          </h2>
          <p className="mt-3 max-w-xl font-mono text-sm text-[var(--text-muted)]">
            Learning path, milestones, and formal education — synced to the
            timeline.
          </p>
        </ScrollReveal>

        <div className="relative mt-16 md:mt-20">
          <div
            className="absolute bottom-0 left-[1.15rem] top-0 w-px md:left-1/2 md:-translate-x-1/2"
            aria-hidden
          >
            <div
              ref={line}
              className="h-full w-full origin-top bg-[var(--neon-green)] shadow-[0_0_12px_rgba(0,255,178,0.6)]"
              style={{ transform: "scaleY(0)" }}
            />
          </div>

          <div className="space-y-14 md:space-y-20">
            {portfolioData.experience.map((ex, i) => {
              const onLeft = i % 2 === 0;
              return (
                <div
                  key={`${ex.year}-${ex.title}`}
                  className="relative grid grid-cols-1 items-center md:grid-cols-2 md:gap-10"
                >
                  <div
                    className={`pl-10 md:pl-0 ${
                      onLeft
                        ? "md:col-start-1 md:justify-self-end md:pr-10 md:text-right"
                        : "md:col-start-2 md:justify-self-start md:pl-10 md:text-left"
                    }`}
                  >
                    <ScrollReveal
                      className={
                        onLeft ? "md:[&>*]:origin-right" : "md:[&>*]:origin-left"
                      }
                    >
                      <div
                        className={`flex items-center gap-3 ${
                          onLeft ? "md:flex-row-reverse" : ""
                        }`}
                      >
                        <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--neon-green)]">
                          {ex.year}
                        </span>
                        <span className="hidden h-3 w-3 shrink-0 rounded-full border-2 border-[var(--neon-green)] bg-[var(--bg-primary)] shadow-[0_0_16px_rgba(0,255,178,0.9)] md:inline-block" />
                      </div>
                      <div className="mt-4 max-w-lg rounded-2xl border border-[var(--border)] bg-[rgba(13,17,23,0.72)] p-6 backdrop-blur-xl glow-border">
                        <div
                          className={`flex items-start gap-3 ${
                            onLeft ? "md:flex-row-reverse md:text-right" : ""
                          }`}
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--neon-green)] shadow-glow-green">
                            <Icon type={ex.type} />
                          </div>
                          <div>
                            <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                              {ex.title}
                            </h3>
                            <p className="mt-1 font-mono text-xs uppercase tracking-widest text-[var(--neon-pink)]">
                              {ex.org}
                            </p>
                            <p className="mt-3 font-body text-sm leading-relaxed text-[var(--text-muted)]">
                              {ex.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </ScrollReveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
