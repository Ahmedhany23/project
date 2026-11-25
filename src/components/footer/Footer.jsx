import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSmoothScroller } from "../../contexts/ScrollContext";
import "./footer.css";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const root = useRef(null);
  const scroller = useSmoothScroller();

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ".footer__name",
        { yPercent: 40, opacity: 0.4 },
        {
          yPercent: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true },
        },
      );
    }, root);
    return () => mm.revert();
  }, []);

  const toTop = () => {
    if (scroller && scroller.scrollTo) scroller.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer ref={root}>
      <div className="footer__top">
        <p>
          Copyright &copy; {new Date().getFullYear()} Ahmed Hany. All rights reserved.
        </p>
        <ul>
          <li>
            <a href="https://github.com/Ahmedhany23" target="_blank" rel="noopener noreferrer">GitHub</a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/ahmed-hany-a79740216/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </li>
          <li>
            <button type="button" onClick={toTop}>Back to top &uarr;</button>
          </li>
        </ul>
      </div>
      <div className="footer__name" aria-hidden="true">AHMED HANY</div>
    </footer>
  );
};

export default Footer;
