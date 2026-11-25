import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./marquee.css";

gsap.registerPlugin(ScrollTrigger);

const WORDS = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "GSAP",
  "Framer Motion",
  "Three.js",
  "REST APIs",
];

// Endless band. It speeds up while you scroll and flips direction when you
// scroll back up. With reduced motion it stays still.
const Marquee = () => {
  const track = useRef(null);

  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return undefined;

    const ctx = gsap.context(() => {
      const tween = gsap.to(track.current, {
        xPercent: -50,
        duration: 38,
        ease: "none",
        repeat: -1,
      });

      // One ticker callback eases the speed toward the scroll velocity.
      // (No new tweens are created while scrolling.)
      let dir = 1;
      let target = 1;
      let current = 1;
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          dir = self.direction;
          target = dir * (1 + Math.min(Math.abs(self.getVelocity()) / 300, 4));
        },
      });
      const tick = () => {
        target += (dir - target) * 0.04;
        current += (target - current) * 0.1;
        tween.timeScale(current);
      };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    });

    return () => ctx.revert();
  }, []);

  // Two identical halves so the loop is seamless (xPercent -50)
  const half = [...WORDS, ...WORDS];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track" ref={track}>
        {[0, 1].map((n) => (
          <ul className="marquee__half" key={n}>
            {half.map((word, i) => (
              <li key={`${n}-${i}`}>
                <span>{word}</span>
                <i />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
