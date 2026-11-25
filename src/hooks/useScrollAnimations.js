import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Phone browsers resize the page when the address bar hides. Do not
// recalculate every trigger for that (it makes scrolling jump).
ScrollTrigger.config({ ignoreMobileResize: true });

// GSAP scroll animations for the whole page.
// Sections are lazy loaded, so a MutationObserver picks up new elements
// when they appear. Each element is animated once (data-gsap marker).
export function useScrollAnimations() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return undefined;

    const ctx = gsap.context(() => {
      // Thin progress line at the top of the page
      const bar = document.querySelector(".scroll-progress");
      if (bar) {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.25,
            },
          },
        );
      }

      const setup = () => {
        // 1) Section labels and titles slide up
        gsap.utils
          .toArray(".section-label:not(.hero__badge), .section-title")
          .filter((el) => !el.dataset.gsap)
          .forEach((el) => {
            el.dataset.gsap = "1";
            gsap.from(el, {
              y: 36,
              opacity: 0,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            });
          });

        // 2) Anything marked data-reveal fades up (use data-reveal="left"
        //    or "right" for a sideways slide)
        gsap.utils
          .toArray("[data-reveal]")
          .filter((el) => !el.dataset.gsap)
          .forEach((el) => {
            el.dataset.gsap = "1";
            const dir = el.dataset.reveal;
            gsap.from(el, {
              y: dir === "left" || dir === "right" ? 0 : 40,
              x: dir === "left" ? -40 : dir === "right" ? 40 : 0,
              opacity: 0,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            });
          });

        // 3) Project screenshots: slow zoom-out + drift while scrolling
        const heavyOk = window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
        gsap.utils
          .toArray(heavyOk ? ".card > img" : [])
          .filter((el) => !el.dataset.gsap)
          .forEach((img) => {
            img.dataset.gsap = "1";
            gsap.fromTo(
              img,
              { scale: 1.12, yPercent: -4 },
              {
                scale: 1,
                yPercent: 4,
                ease: "none",
                scrollTrigger: {
                  trigger: img.parentElement,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });
      };

      setup();

      // Lazy sections load after the first paint and change the page height.
      // Watch the height (not every DOM change) and refresh once, debounced.
      let timer;
      let lastH = 0;
      const page = document.querySelector(".page-content") || document.body;
      const ro = new ResizeObserver(() => {
        const h = page.offsetHeight;
        if (Math.abs(h - lastH) < 2) return;
        lastH = h;
        clearTimeout(timer);
        timer = setTimeout(() => {
          setup();
          ScrollTrigger.refresh();
        }, 250);
      });
      ro.observe(page);

      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", onLoad);

      return () => {
        clearTimeout(timer);
        ro.disconnect();
        window.removeEventListener("load", onLoad);
      };
    });

    return () => ctx.revert();
  }, []);
}
