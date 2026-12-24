import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { getDeviceTier } from "../../perf/deviceProfile";
import "./creative.css";

gsap.registerPlugin(ScrollTrigger, SplitText);

const TEXT =
  "I design and build fast, expressive websites for clients and teams. React and Next.js on the outside, careful engineering underneath.";

// Pinned section: the screen stops and each word lights up as you scroll.
// A ring turns and two big words slide sideways (x) at the same time.
const Statement = () => {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (getDeviceTier() === "low") return undefined;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const split = SplitText.create(".statement__text", { type: "words" });
      // Pin only on desktop. Pinning on phones fights the browser's address
      // bar and causes jumpy scrolling, so phones get a normal scrub instead.
      const pinIt = window.matchMedia("(min-width: 900px)").matches;

      const tl = gsap.timeline({
        scrollTrigger: pinIt
          ? {
              trigger: root.current,
              start: "top top",
              end: "+=130%",
              pin: true,
              scrub: true,
              anticipatePin: 1,
            }
          : {
              trigger: root.current,
              start: "top 70%",
              end: "bottom 55%",
              scrub: true,
            },
      });
      tl.fromTo(
        split.words,
        { yPercent: 40 },
        { yPercent: 0, stagger: 0.08, ease: "none" },
        0,
      )
        .to(".statement__ring", { rotate: 220, scale: 1.25, ease: "none" }, 0)
        .to(".statement__big--a", { xPercent: -22, ease: "none" }, 0)
        .to(".statement__big--b", { xPercent: 22, ease: "none" }, 0);

      return () => split.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="statement" ref={root}>
      <span className="statement__big statement__big--a" aria-hidden="true">
        Design / Code / Motion /
      </span>
      <span className="statement__ring" aria-hidden="true" />
      <p className="statement__text">{TEXT}</p>
      <span className="statement__big statement__big--b" aria-hidden="true">
        Motion / Code / Design /
      </span>
    </section>
  );
};

export default Statement;
