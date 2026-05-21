import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { IOptions, RecursivePartial } from "@tsparticles/engine";
import { useEffect, useMemo, useState } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

let engineReady: Promise<void> | null = null;

function ensureEngine() {
  if (!engineReady) {
    engineReady = initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    });
  }
  return engineReady;
}

export function ParticleField({ liteMode = false }: { liteMode?: boolean }) {
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reduced) return;
    let cancelled = false;
    ensureEngine().then(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [reduced]);

  const options = useMemo<RecursivePartial<IOptions>>(
    () => ({
      fullScreen: false,
      background: { color: { value: "transparent" } },
      fpsLimit: liteMode ? 40 : 60,
      particles: {
        number: {
          value: liteMode ? 36 : 90,
          density: { enable: true, area: liteMode ? 1200 : 900 },
        },
        color: { value: ["#00FFB2", "#7B5EA7", "#FF2D78"] },
        shape: { type: "circle" },
        opacity: { value: { min: 0.12, max: liteMode ? 0.3 : 0.55 } },
        size: { value: { min: 1, max: liteMode ? 2 : 2.5 } },
        links: {
          enable: !liteMode,
          distance: 120,
          color: "#00FFB2",
          opacity: 0.2,
          width: 0.6,
        },
        move: {
          enable: true,
          speed: liteMode ? 0.35 : 0.55,
          direction: "none",
          random: true,
          straight: false,
          outModes: { default: "bounce" },
        },
      },
      interactivity: {
        events: {
          onHover: { enable: !liteMode, mode: "grab" },
        },
        modes: {
          grab: { distance: 140, links: { opacity: 0.35 } },
        },
      },
      detectRetina: !liteMode,
    }),
    [liteMode],
  );

  if (reduced || !ready) return null;

  return (
    <Particles
      id="matrix-net"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-80"
      options={options}
    />
  );
}
