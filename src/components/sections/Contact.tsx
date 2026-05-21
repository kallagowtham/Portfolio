import { AnimatePresence, motion } from "framer-motion";
import { Check, Github, Linkedin, Send, Twitter } from "lucide-react";
import { useState } from "react";
import { portfolioData } from "../../data/portfolio.config";
import { useCursorTarget } from "../../context/CursorContext";
import { MagneticButton } from "../ui/MagneticButton";
import { ScrollReveal } from "../ui/ScrollReveal";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function validate(name: string, email: string, message: string): Errors {
  const e: Errors = {};
  if (!name.trim()) e.name = "Name required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Valid email required";
  if (message.trim().length < 8) e.message = "Message too short (8+ chars)";
  return e;
}

export function Contact() {
  const { cursorHandlers } = useCursorTarget();
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const name = String(fd.get("name") ?? "");
    const email = String(fd.get("email") ?? "");
    const message = String(fd.get("message") ?? "");
    const v = validate(name, email, message);
    setErrors(v);
    if (Object.keys(v).length) return;
    setSent(true);
    ev.currentTarget.reset();
    window.setTimeout(() => setSent(false), 4200);
  };

  const { personal } = portfolioData;

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-[var(--border)] py-24"
    >
      <div
        className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-[var(--neon-pink)]/20 blur-[100px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-[var(--neon-green)]/15 blur-[110px]"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-2">
        <ScrollReveal>
          <h2 className="font-display text-4xl font-extrabold text-gradient sm:text-5xl">
            LET&apos;S CONNECT
          </h2>
          <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[rgba(5,10,14,0.75)] p-6 font-mono text-sm backdrop-blur-xl">
            <p className="text-[var(--neon-green)]">
              &gt; Location:{" "}
              <span className="text-[var(--text-primary)]">
                {personal.location}
              </span>
            </p>
            <p className="mt-3 text-[var(--neon-green)]">
              &gt; Status:{" "}
              <span className="text-[var(--text-primary)]">
                {personal.availability ? "Available" : "Busy"}
              </span>
            </p>
            <p className="mt-3 text-[var(--neon-green)]">
              &gt; Email:{" "}
              <a
                className="text-[var(--neon-pink)] hover:underline"
                href={`mailto:${personal.email}`}
                {...cursorHandlers}
              >
                {personal.email}
              </a>
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            {personal.social.github ? (
              <MagneticButton variant="outline" href={personal.social.github}>
                <span className="inline-flex items-center gap-2">
                  <Github size={18} /> GitHub
                </span>
              </MagneticButton>
            ) : null}
            {personal.social.linkedin ? (
              <MagneticButton variant="outline" href={personal.social.linkedin}>
                <span className="inline-flex items-center gap-2">
                  <Linkedin size={18} /> LinkedIn
                </span>
              </MagneticButton>
            ) : null}
            {personal.social.twitter ? (
              <MagneticButton variant="outline" href={personal.social.twitter}>
                <span className="inline-flex items-center gap-2">
                  <Twitter size={18} /> Twitter
                </span>
              </MagneticButton>
            ) : null}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-[var(--border)] bg-[rgba(13,17,23,0.65)] p-6 backdrop-blur-xl glow-border"
            noValidate
          >
            <label className="block">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
                Name
              </span>
              <input
                name="name"
                className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[rgba(5,10,14,0.85)] px-4 py-3 font-mono text-sm text-[var(--text-primary)] outline-none transition-[box-shadow,border-color] focus:border-[var(--neon-green)] focus:shadow-[0_0_0_1px_rgba(0,255,178,0.35),0_0_24px_rgba(0,255,178,0.15)]"
                autoComplete="name"
              />
              <AnimatePresence>
                {errors.name ? (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="mt-1 font-mono text-xs text-[var(--neon-pink)]"
                  >
                    {errors.name}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </label>

            <label className="mt-5 block">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
                Email
              </span>
              <input
                name="email"
                type="email"
                className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[rgba(5,10,14,0.85)] px-4 py-3 font-mono text-sm text-[var(--text-primary)] outline-none transition-[box-shadow,border-color] focus:border-[var(--neon-green)] focus:shadow-[0_0_0_1px_rgba(0,255,178,0.35),0_0_24px_rgba(0,255,178,0.15)]"
                autoComplete="email"
              />
              <AnimatePresence>
                {errors.email ? (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="mt-1 font-mono text-xs text-[var(--neon-pink)]"
                  >
                    {errors.email}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </label>

            <label className="mt-5 block">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
                Message
              </span>
              <textarea
                name="message"
                rows={5}
                className="mt-2 w-full resize-y rounded-lg border border-[var(--border)] bg-[rgba(5,10,14,0.85)] px-4 py-3 font-mono text-sm text-[var(--text-primary)] outline-none transition-[box-shadow,border-color] focus:border-[var(--neon-green)] focus:shadow-[0_0_0_1px_rgba(0,255,178,0.35),0_0_24px_rgba(0,255,178,0.15)]"
              />
              <AnimatePresence>
                {errors.message ? (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="mt-1 font-mono text-xs text-[var(--neon-pink)]"
                  >
                    {errors.message}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </label>

            <div className="relative mt-8 h-12 overflow-hidden">
              <motion.button
                type="submit"
                disabled={sent}
                className="relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[var(--neon-green)] font-mono text-sm font-bold uppercase tracking-[0.2em] text-[var(--bg-primary)] shadow-glow-green disabled:opacity-80"
                {...cursorHandlers}
                animate={{ scale: sent ? 0.98 : 1 }}
              >
                <motion.span
                  className="inline-flex items-center gap-2"
                  animate={{ y: sent ? -40 : 0, opacity: sent ? 0 : 1 }}
                  transition={{ duration: 0.35 }}
                >
                  <Send size={18} /> Send Message
                </motion.span>
                <motion.span
                  className="pointer-events-none absolute inline-flex items-center gap-2"
                  initial={false}
                  animate={{ y: sent ? 0 : 40, opacity: sent ? 1 : 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <Check size={20} /> Sent
                </motion.span>
              </motion.button>
            </div>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
