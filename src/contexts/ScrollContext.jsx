/* eslint-disable react/prop-types, react-refresh/only-export-components */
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
      if (window.innerWidth >= 1024 && getDeviceTier() !== "low" && !reduced.matches) startLenis();
      else stopLenis();
    };

    sync();
    reduced.addEventListener("change", sync);
    window.addEventListener("resize", sync);
    document.addEventListener("perf:downgrade", sync);

    return () => {
      reduced.removeEventListener("change", sync);
      window.removeEventListener("resize", sync);
      document.removeEventListener("perf:downgrade", sync);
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
