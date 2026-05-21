import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

/** Word-by-word opacity scrub tied to scroll */
export function useWordScrubReveal(
  reducedMotion: boolean,
): React.RefObject<HTMLParagraphElement | null> {
  const ref = useRef<HTMLParagraphElement | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const split = new SplitType(el, { types: "words" });
    const words = split.words;
    if (!words?.length) {
      split.revert();
      return;
    }

    const tween = gsap.fromTo(
      words,
      { opacity: 0.12, y: 10, willChange: "transform, opacity" },
      {
        opacity: 1,
        y: 0,
        ease: "none",
        stagger: 0.06,
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          end: "top 40%",
          scrub: 1,
        },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      split.revert();
    };
  }, [reducedMotion]);

  return ref;
}
