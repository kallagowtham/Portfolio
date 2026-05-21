import { useEffect, useState } from "react";

export type PerformanceTier = "high" | "low";

function detectTier(): PerformanceTier {
  if (typeof window === "undefined") return "high";
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    hardwareConcurrency?: number;
    connection?: { saveData?: boolean };
  };
  const lowMemory = (nav.deviceMemory ?? 8) <= 4;
  const lowCpu = (nav.hardwareConcurrency ?? 8) <= 4;
  const saveData = Boolean(nav.connection?.saveData);
  const coarse = window.matchMedia?.("(pointer: coarse)")?.matches ?? false;
  return lowMemory || lowCpu || saveData || coarse ? "low" : "high";
}

export function usePerformanceTier(): PerformanceTier {
  const [tier, setTier] = useState<PerformanceTier>(detectTier());

  useEffect(() => {
    const onResize = () => setTier(detectTier());
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return tier;
}
