import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef, type RefObject } from "react";

gsap.registerPlugin(ScrollTrigger);

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%&";

function scrambleTo(
  el: HTMLElement,
  final: string,
  duration: number,
  reduced: boolean,
): gsap.core.Tween | null {
  if (reduced) {
    el.textContent = final;
    return null;
  }
  const len = final.length;
  const state = { progress: 0 };
  return gsap.to(state, {
    progress: 1,
    duration,
    ease: "power2.out",
    onUpdate: () => {
      const p = state.progress;
      let out = "";
      for (let i = 0; i < len; i++) {
        const reveal = i / len;
        if (p > reveal + 0.2) out += final[i];
        else out += CHARS[Math.floor(Math.random() * CHARS.length)];
      }
      el.textContent = out;
    },
    onComplete: () => {
      el.textContent = final;
    },
  });
}

export function useScrambleTitle(
  finalText: string,
  reducedMotion: boolean,
): RefObject<HTMLHeadingElement> {
  const ref = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reducedMotion) {
      el.textContent = finalText;
      return;
    }

    el.textContent = finalText.replace(/./g, " ");

    let tween: gsap.core.Tween | null = null;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 80%",
      once: true,
      onEnter: () => {
        tween = scrambleTo(el, finalText, 1.1, false);
      },
    });

    return () => {
      st.kill();
      tween?.kill();
    };
  }, [finalText, reducedMotion]);

  return ref;
}
