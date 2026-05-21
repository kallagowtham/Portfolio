import { motion } from "framer-motion";
import { useCallback, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Cursor } from "./components/Cursor";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { Preloader } from "./components/Preloader";
import { About } from "./components/sections/About";
import { Contact } from "./components/sections/Contact";
import { Experience } from "./components/sections/Experience";
import { Hero } from "./components/sections/Hero";
import { Projects } from "./components/sections/Projects";
import { Skills } from "./components/sections/Skills";
import { CursorProvider } from "./context/CursorContext";
import { portfolioData } from "./data/portfolio.config";
import { useLenis } from "./hooks/useLenis";
import { usePerformanceTier } from "./hooks/usePerformanceTier";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";

function HomePage({ introReady, liteMode }: { introReady: boolean; liteMode: boolean }) {
  return (
    <>
      <Navbar visible={introReady} />
      <main id="top">
        <Hero introReady={introReady} liteMode={liteMode} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  const reduced = usePrefersReducedMotion();
  const tier = usePerformanceTier();
  const liteMode = tier === "low";
  const [preloaderDone, setPreloaderDone] = useState(false);
  const welcomeName = portfolioData.personal.name.split(" ").slice(-1)[0] ?? "Gowtham";

  const onPreloaderDone = useCallback(() => setPreloaderDone(true), []);
  useLenis(preloaderDone && !reduced && !liteMode);

  return (
    <BrowserRouter>
      <CursorProvider>
        <div className={`min-h-screen bg-[var(--bg-primary)] ${liteMode ? "" : "scanlines"}`}>
          {!preloaderDone && <Preloader welcomeName={welcomeName} onDone={onPreloaderDone} liteMode={liteMode} />}
          <Cursor liteMode={liteMode} />
          <motion.div initial={false} animate={{ opacity: preloaderDone ? 1 : 0, filter: preloaderDone ? "blur(0px)" : "blur(6px)" }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
            <Routes>
              <Route path="*" element={<HomePage introReady={preloaderDone} liteMode={liteMode} />} />
            </Routes>
          </motion.div>
        </div>
      </CursorProvider>
    </BrowserRouter>
  );
}
