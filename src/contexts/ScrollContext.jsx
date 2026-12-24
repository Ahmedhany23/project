import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useEffect, useRef, useState } from "react";
import { getDeviceTier } from "../perf/deviceProfile";

gsap.registerPlugin(ScrollTrigger);

const SmoothScrollerContext = React.createContext(null);

export const useSmoothScroller = () => React.useContext(SmoothScrollerContext);

// Lenis (smooth scroll) is driven by the GSAP ticker, so GSAP ScrollTrigger
// and Lenis always agree on the scroll position.
const ScrollProvider = ({ children }) => {
  const lenisRef = useRef(null);
  const tickerRef = useRef(null);
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const startLenis = () => {
      if (lenisRef.current) return;

      const instance = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
        autoResize: true,
      });
      lenisRef.current = instance;

      instance.on("scroll", ScrollTrigger.update);
      tickerRef.current = (time) => instance.raf(time * 1000);
      gsap.ticker.add(tickerRef.current);

      forceUpdate((v) => v + 1);
    };

    const stopLenis = () => {
      if (!lenisRef.current) return;
      gsap.ticker.remove(tickerRef.current);
      tickerRef.current = null;
      lenisRef.current.destroy();
      lenisRef.current = null;
      forceUpdate((v) => v + 1);
    };

    const sync = () => {
      if (desktop.matches && !reduced.matches && getDeviceTier() !== "low") {
        startLenis();
      } else {
        stopLenis();
      }
    };

    sync();
    desktop.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    document.addEventListener("perf:downgrade", stopLenis);

    return () => {
      desktop.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("perf:downgrade", stopLenis);
      stopLenis();
    };
  }, []);

  return (
    <SmoothScrollerContext.Provider value={lenisRef.current}>
      {children}
    </SmoothScrollerContext.Provider>
  );
};

export default ScrollProvider;
