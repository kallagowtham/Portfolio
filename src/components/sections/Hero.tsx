import { animated, to } from "@react-spring/web";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import SplitType from "split-type";
import { portfolioData } from "../../data/portfolio.config";
import { useAntigravity } from "../../hooks/useAntigravity";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { ParticleField } from "../ParticleField";
import { MagneticButton } from "../ui/MagneticButton";
import { TerminalText } from "../ui/TerminalText";

const HeroSceneCanvas = lazy(async () => {
  const m = await import("../HeroScene");
  return { default: m.HeroSceneCanvas };
});

type Props = { introReady: boolean; liteMode?: boolean };

function useTypewriter(words: readonly string[], reduced: boolean) {
  const [display, setDisplay] = useState("");
  useEffect(() => {
    if (reduced) {
      setDisplay(words[0] ?? "");
      return;
    }
    let cancelled = false;
    let wi = 0;
    let forward = true;
    let current = "";
    let tid: number;
    const wordAt = (i: number) => words[i % words.length] ?? "";
    const step = () => {
      if (cancelled) return;
      const w = wordAt(wi);
      if (forward) {
        if (current.length < w.length) {
          current = w.slice(0, current.length + 1);
          setDisplay(current);
          tid = window.setTimeout(step, 68);
        } else {
          tid = window.setTimeout(() => {
            forward = false;
            step();
          }, 1500);
        }
      } else if (current.length > 0) {
        current = w.slice(0, current.length - 1);
        setDisplay(current);
        tid = window.setTimeout(step, 36);
      } else {
        forward = true;
        wi += 1;
        tid = window.setTimeout(step, 220);
      }
    };
    step();
    return () => {
      cancelled = true;
      clearTimeout(tid);
    };
  }, [reduced, words]);
  return display;
}

function useCoarsePointer() {
  return typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
}

export function Hero({ introReady, liteMode = false }: Props) {
  const reduced = usePrefersReducedMotion();
  const coarse = useCoarsePointer();
  const parts = portfolioData.personal.name.split(" ");
  const firstName = parts[0] ?? "";
  const lastName = (parts.slice(1).join(" ") || parts[0]) ?? "";
  const typed = useTypewriter(portfolioData.heroRoles, reduced);

  const line1 = useRef<HTMLSpanElement>(null);
  const line2 = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!introReady || reduced) return;
    const splits: SplitType[] = [];
    [line1.current, line2.current].forEach((node, idx) => {
      if (!node?.textContent) return;
      const split = new SplitType(node, { types: "chars" });
      splits.push(split);
      if (!split.chars?.length) return;
      gsap.fromTo(
        split.chars,
        { y: -40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55 + idx * 0.05,
          stagger: 0.03,
          ease: "back.out(1.6)",
          delay: 0.15 + idx * 0.3,
        },
      );
    });
    return () => splits.forEach((s) => s.revert());
  }, [introReady, reduced, firstName, lastName]);

  const ag1 = useAntigravity(!coarse && !liteMode);
  const ag2 = useAntigravity(!coarse && !liteMode);
  const level = portfolioData.skills[0]?.level ?? 65;
  const ringStyle = useMemo(
    () => ({ background: `conic-gradient(#00FFB2 ${level * 3.6}deg, rgba(255,255,255,0.08) 0)` }),
    [level],
  );

  return (
    <section id="hero" className="relative flex min-h-[100svh] items-center overflow-hidden bg-dot-grid pt-24">
      <div className="pointer-events-none absolute inset-0 z-0 opacity-90">
        {!liteMode && (
          <Suspense fallback={null}>
            <HeroSceneCanvas liteMode={liteMode} />
          </Suspense>
        )}
        <ParticleField liteMode={liteMode} />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-primary)]/20 via-transparent to-[var(--bg-primary)]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 pb-24 sm:px-6 lg:grid-cols-12">
        <motion.div className="lg:col-span-7" initial={false} animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.35em] text-[var(--neon-green)] sm:text-sm">[ {portfolioData.personal.role.toUpperCase()} ]</p>
          <h1 className="font-display text-[clamp(2.75rem,10vw,6rem)] font-extrabold leading-[0.95]">
            <span ref={line1} className="block text-[var(--text-primary)] will-change-transform">{firstName.toUpperCase()}</span>
            <span ref={line2} className="text-gradient block will-change-transform">{lastName.toUpperCase()}</span>
          </h1>
          <p className="mt-6 font-mono text-sm text-[var(--text-muted)] sm:text-base"><span className="mr-2 text-[var(--neon-purple)]">&gt;</span><span className="text-[var(--neon-green)]">{typed}</span><span className="ml-1 inline-block h-4 w-0.5 animate-pulse bg-[var(--neon-green)] align-middle" /></p>
          <div className="mt-8 max-w-xl"><TerminalText lines={[...portfolioData.terminalLines]} /></div>
          <div className="mt-8 flex flex-wrap gap-4">
            <MagneticButton variant="primary" href="#projects">View My Work</MagneticButton>
            <MagneticButton variant="outline" href={portfolioData.personal.cvUrl}>Download CV</MagneticButton>
          </div>
        </motion.div>

        {!coarse && !liteMode && (
          <div className="pointer-events-none relative hidden h-[420px] lg:col-span-5 lg:block">
            <animated.div ref={ag1.ref} style={{ transform: to([ag1.tx, ag1.ty], (x, y) => `translate3d(${x}px, ${y}px, 0)`) }} className="absolute right-4 top-10">
              <div className="w-56 animate-float-y rounded-2xl border border-[var(--border)] bg-[rgba(13,17,23,0.75)] p-4 font-mono text-xs uppercase tracking-widest text-[var(--neon-green)] shadow-glow-green backdrop-blur-xl">● Available for Work</div>
            </animated.div>
            <animated.div ref={ag2.ref} style={{ transform: to([ag2.tx, ag2.ty], (x, y) => `translate3d(${x}px, ${y}px, 0)`) }} className="absolute bottom-16 right-24">
              <div className="w-48 animate-float-y-slow rounded-2xl border border-[var(--border)] bg-[rgba(13,17,23,0.75)] p-5 backdrop-blur-xl [animation-delay:0.6s]">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">Skill pulse</p>
                <div className="mx-auto mt-4 h-24 w-24 rounded-full p-1" style={ringStyle}><div className="flex h-full w-full items-center justify-center rounded-full bg-[var(--bg-surface)] font-display text-xl font-bold text-[var(--text-primary)]">{level}%</div></div>
              </div>
            </animated.div>
          </div>
        )}
      </div>

      <motion.button type="button" className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 text-[var(--neon-green)]" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }} onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })} aria-label="Scroll to about">
        <ChevronDown size={28} />
      </motion.button>
    </section>
  );
}
