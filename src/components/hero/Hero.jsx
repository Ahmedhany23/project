import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSmoothScroller } from "../../contexts/ScrollContext";
import { handleAnchorClick } from "../../utils/scrollToTarget";
import { useMagnetic } from "../../utils/useMagnetic";
import { getDeviceTier } from "../../perf/deviceProfile";
import "./hero.css";

gsap.registerPlugin(ScrollTrigger, SplitText);

const Hero = () => {
  const root = useRef(null);
  const titleRef = useRef(null);
  const photoRef = useRef(null);
  const primaryBtnRef = useRef(null);
  const primaryLabelRef = useRef(null);
  const ghostBtnRef = useRef(null);
  const ghostLabelRef = useRef(null);
  const introDoneRef = useRef(Promise.resolve());
  const scroller = useSmoothScroller();

  useMagnetic(primaryBtnRef, primaryLabelRef, 8);
  useMagnetic(ghostBtnRef, ghostLabelRef, 8);

  // Liquid shader title: loaded after the GSAP intro completes, one
  // requestAnimationFrame, and fonts ready, only when the device can handle it.
  // The normal <h1> text stays as the fallback.
  useEffect(() => {
    if (getDeviceTier() === "low") return undefined;
    let cleanup = () => {};
    let cancelled = false;
    let rafId = 0;
    (async () => {
      try {
        await introDoneRef.current;
        if (cancelled) return;
        await new Promise((resolve) => {
          rafId = requestAnimationFrame(resolve);
        });
        if (cancelled) return;
        if (document.fonts && document.fonts.ready) await document.fonts.ready;
        if (cancelled) return;
        const mod = await import("./liquidTitle.js");
        if (cancelled || !mod.canRunLiquid()) return;
        if (!titleRef.current) return;
        cleanup = mod.mountLiquidTitle(titleRef.current);
      } catch {
        /* keep the static title */
      }
    })();
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      cleanup();
    };
  }, []);

  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return undefined;

    let resolveIntro = () => {};
    introDoneRef.current = new Promise((resolve) => {
      resolveIntro = resolve;
    });

    const ctx = gsap.context(() => {
      const roleSplit = SplitText.create(".hero__role", { type: "lines", mask: "lines" });
      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: resolveIntro });
      // 1) photo wipes in (mask), 2) giant name rises out of its lines
      tl.from(".hero__photo", { clipPath: "inset(0 0 100% 0)", duration: 1.2, ease: "power4.inOut" })
        .from(".hero__photo img", { scale: 1.4, duration: 1.6, ease: "power3.out" }, 0)
        .from(".hero__badge", { y: 16, opacity: 0, duration: 0.6 }, 0.5)
        .from(".hero__line > span", { yPercent: 115, duration: 1.1, stagger: 0.14 }, 0.45)
        .from(roleSplit.lines, { yPercent: 110, duration: 0.8, stagger: 0.1 }, "-=0.5")
        .from(".hero__actions > *", { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, "-=0.6")
        .from(".hero__tag", { scale: 0.6, opacity: 0, duration: 0.6, ease: "back.out(2)" }, "-=0.5");

      // Scroll: the two name lines drift apart (x), photo moves up slower (y)
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      const lowTier = getDeviceTier() === "low";
      if (!lowTier && window.matchMedia("(min-width: 900px)").matches) {
        gsap.to(".hero__photo img", { yPercent: 10, ease: "none", scrollTrigger: st });
        gsap.to(".hero__copy", { y: -60, ease: "none", scrollTrigger: st });
      }

      // Toggle .is-off when hero leaves viewport so animations/will-change pause.
      let on = true;
      const io = new IntersectionObserver(([en]) => {
        on = en.isIntersecting;
        root.current?.classList.toggle("is-off", !en.isIntersecting);
      });
      io.observe(root.current);

      // Mouse: photo shifts a little and a soft light follows the pointer.
      // Everything uses transforms (GPU) and only runs while the hero is visible.
      const photo = photoRef.current;
      const fine = window.matchMedia("(pointer: fine)").matches;
      if (!lowTier && fine && photo) {
        const img = photo.querySelector("img");
        const light = photo.querySelector(".hero__light");
        const ix = gsap.quickTo(img, "x", { duration: 0.8, ease: "power3.out" });
        const iy = gsap.quickTo(img, "y", { duration: 0.8, ease: "power3.out" });
        const lx = gsap.quickTo(light, "x", { duration: 0.5, ease: "power3.out" });
        const ly = gsap.quickTo(light, "y", { duration: 0.5, ease: "power3.out" });
        const onMove = (e) => {
          if (!on) return;
          const r = photo.getBoundingClientRect();
          lx(e.clientX - r.left);
          ly(e.clientY - r.top);
          ix((e.clientX / window.innerWidth - 0.5) * -24);
          iy((e.clientY / window.innerHeight - 0.5) * -18);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => {
          io.disconnect();
          window.removeEventListener("pointermove", onMove);
        };
      }
      return () => io.disconnect();
    }, root);

    return () => {
      resolveIntro();
      ctx.revert();
    };
  }, []);

  return (
    <section className="hero" ref={root}>
      <span className="hero__orb" aria-hidden="true" />

      <div className="hero__photo" ref={photoRef}>
        <span className="hero__light" aria-hidden="true" />
        <picture>
          <source srcSet="/5X5-duotone.webp" type="image/webp" />
          <img
            src="/5X5-duotone.jpg"
            alt="Ahmed Hany"
            width="1024"
            height="1024"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>
      <span className="hero__vertical" aria-hidden="true">
        Portfolio 2026
      </span>
      <span className="hero__tag">
        <i aria-hidden="true" /> Available for work
      </span>

      <div className="hero__copy">
        <span className="hero__badge">
          <i aria-hidden="true" /> Frontend Engineer
        </span>

        <h1 className="hero__title" ref={titleRef}>
          <span className="hero__line">
            <span>AHMED</span>
          </span>
          <span className="hero__line">
            <span>HANY</span>
          </span>
        </h1>

        <div className="hero__row">
          <p className="hero__role">
            <em>Frontend Engineer</em> building React, Next.js, and TypeScript
            web apps. Based in Giza, Egypt.
          </p>
          <div className="hero__actions">
            <a
              ref={primaryBtnRef}
              className="btn btn--primary"
              href="#work"
              onClick={(e) => handleAnchorClick(e, "#work", scroller)}
            >
              <span className="btn__label" ref={primaryLabelRef}>
                View work
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </span>
            </a>
            <a
              ref={ghostBtnRef}
              className="btn btn--ghost"
              href="/Ahmed_Hany_Eldesouky_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="btn__label" ref={ghostLabelRef}>
                Download CV
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
