import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import gsap from "gsap";
import "./header.css";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes, FaGithub, FaLinkedinIn } from "react-icons/fa";
import AHMark from "./AHMark";
import { useTheme } from "../../hooks/useTheme";
import { useSmoothScroller } from "../../contexts/ScrollContext";
import { handleAnchorClick } from "../../utils/scrollToTarget";

const LINKS = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#project" },
  { name: "Contact", href: "#contact" },
];

const GITHUB = "https://github.com/Ahmedhany23";
const LINKEDIN = "https://www.linkedin.com/in/ahmed-hany-eldesouky/";

function createCubicBezier(x1, y1, x2, y2) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;

  const sampleX = (t) => ((ax * t + bx) * t + cx) * t;
  const sampleY = (t) => ((ay * t + by) * t + cy) * t;
  const sampleDX = (t) => (3 * ax * t + 2 * bx) * t + cx;

  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i++) {
      const err = sampleX(t) - x;
      if (Math.abs(err) < 1e-6) break;
      const dx = sampleDX(t);
      if (Math.abs(dx) < 1e-6) break;
      t -= err / dx;
    }
    if (t < 0 || t > 1 || Number.isNaN(t)) {
      let lo = 0;
      let hi = 1;
      t = x;
      for (let i = 0; i < 12; i++) {
        const cur = sampleX(t);
        if (Math.abs(cur - x) < 1e-6) break;
        if (x > cur) lo = t;
        else hi = t;
        t = (lo + hi) * 0.5;
      }
    }
    return sampleY(t);
  };
}

const INDICATOR_EASE = createCubicBezier(0.22, 1, 0.36, 1);

const Header = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  const [theme, toggleTheme] = useTheme();
  const scroller = useSmoothScroller();
  const linksRef = useRef(null);
  const indicatorRef = useRef(null);
  const hasPlacedIndicatorRef = useRef(false);
  const targetRectRef = useRef({ x: null, width: null });
  const loggedInvisibleRef = useRef(false);

  const positionIndicator = useCallback((immediate = false) => {
    const listEl = linksRef.current;
    const indicatorEl = indicatorRef.current;
    if (!listEl || !indicatorEl) return;

    const activeLink = listEl.querySelector("a.is-active");
    if (!activeLink) {
      if (!hasPlacedIndicatorRef.current) {
        gsap.killTweensOf(indicatorEl);
        gsap.set(indicatorEl, { opacity: 0 });
        targetRectRef.current = { x: null, width: null };
      }
      return;
    }

    const containerRect = listEl.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    if (containerRect.width === 0 || linkRect.width === 0) {
      return;
    }

    const x = linkRect.left - containerRect.left;
    const width = linkRect.width;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (immediate || !hasPlacedIndicatorRef.current || reduced) {
      gsap.killTweensOf(indicatorEl);
      gsap.set(indicatorEl, { x, width, opacity: 1 });
      hasPlacedIndicatorRef.current = true;
      targetRectRef.current = { x, width };
    } else if (
      targetRectRef.current.x !== x ||
      targetRectRef.current.width !== width
    ) {
      targetRectRef.current = { x, width };
      gsap.to(indicatorEl, {
        x,
        width,
        opacity: 1,
        duration: 0.32,
        ease: INDICATOR_EASE,
        overwrite: "auto",
      });
    }

    const indicatorRect = indicatorEl.getBoundingClientRect();
    if (
      !loggedInvisibleRef.current &&
      (indicatorRect.width === 0 || indicatorRect.height === 0)
    ) {
      loggedInvisibleRef.current = true;
      console.warn("[pill__indicator] invisible after measure:", {
        containerRect,
        linkRect,
        indicatorRect,
      });
    }
  }, []);

  useLayoutEffect(() => {
    positionIndicator(true);
  }, [positionIndicator]);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    setActive(
      hash && LINKS.some((l) => l.href.slice(1) === hash)
        ? hash
        : LINKS[0].href.slice(1),
    );
  }, []);
  useEffect(() => {
    let alive = true;
    const onResize = () => positionIndicator(true);
    window.addEventListener("resize", onResize);

    const listEl = linksRef.current;
    const indicatorEl = indicatorRef.current;

    // Observe scroll-spy / click class attribute changes on the nav links
    const mo = listEl
      ? new MutationObserver(() => positionIndicator(false))
      : null;
    if (mo && listEl) {
      mo.observe(listEl, {
        subtree: true,
        attributes: true,
        attributeFilter: ["class"],
      });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (alive) positionIndicator(true);
      });
    }

    return () => {
      alive = false;
      window.removeEventListener("resize", onResize);
      mo?.disconnect();
      if (indicatorEl) gsap.killTweensOf(indicatorEl);
    };
  }, [positionIndicator]);

  // Highlight the link of the section that is on screen
  useEffect(() => {
    const ids = [...LINKS.map((l) => l.href.slice(1)), "testimonials"];
    const seen = new Map();
    const initialHash = window.location.hash.slice(1);
    let pendingHashScroll = ids.includes(initialHash) ? initialHash : "";
    let userScrolled = false;
    const markUserScrolled = () => {
      userScrolled = true;
      pendingHashScroll = "";
    };
    window.addEventListener("wheel", markUserScrolled, {
      passive: true,
      once: true,
    });
    window.addEventListener("touchstart", markUserScrolled, {
      passive: true,
      once: true,
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
        const current = ids.find((id) => seen.get(id));
        if (!current && pendingHashScroll && !userScrolled) {
          return;
        }
        setActive((prev) => current || (window.scrollY < 200 ? "" : prev));
        if (!current && !window.location.hash && window.scrollY < 200) {
          setActive((prev) => prev || LINKS[0].href.slice(1));
        }
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );

    const attach = () => {
      if (pendingHashScroll && !userScrolled) {
        const target = document.getElementById(pendingHashScroll);
        if (target) {
          const hashId = pendingHashScroll;
          pendingHashScroll = "";
          target.scrollIntoView({ behavior: "auto", block: "start" });
          setActive(hashId);
        }
      }
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && !seen.has(id)) {
          seen.set(id, false);
          observer.observe(el);
        }
      });
    };
    attach();
    // sections are lazy loaded: look again for a few seconds
    const timer = setInterval(attach, 200);
    const stop = setTimeout(() => clearInterval(timer), 8000);
    return () => {
      observer.disconnect();
      clearInterval(timer);
      clearTimeout(stop);
      window.removeEventListener("wheel", markUserScrolled);
      window.removeEventListener("touchstart", markUserScrolled);
    };
  }, []);

  const themeButton = (
    <button
      type="button"
      className="pill__icon"
      onClick={toggleTheme}
      aria-label={
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      }
    >
      {theme === "dark" ? "☀" : "☾"}
    </button>
  );

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />

      <header className="pill-wrap">
        <nav className="pill" aria-label="Main">
          <a
            href="#"
            className="pill__logo"
            aria-label="Back to top"
            onClick={(e) => handleAnchorClick(e, "#", scroller)}
          >
            <span className="pill__logo-mark">
              <AHMark />
            </span>
          </a>

          <ul className="pill__links" ref={linksRef}>
            <span
              className="pill__indicator"
              ref={indicatorRef}
              aria-hidden="true"
            />
            {LINKS.map((l) => (
              <li key={l.name}>
                <a
                  href={l.href}
                  className={active === l.href.slice(1) ? "is-active" : ""}
                  onClick={(e) => {
                    setActive(l.href.slice(1));
                    requestAnimationFrame(() => positionIndicator(false));
                    handleAnchorClick(e, l.href, scroller);
                  }}
                >
                  {l.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="pill__tools">
            <a
              className="pill__icon pill__social"
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub aria-hidden="true" />
            </a>
            <a
              className="pill__icon pill__social"
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn aria-hidden="true" />
            </a>
            {themeButton}
            <a
              className="pill__cta"
              href="/Ahmed_Hany_Eldesouky_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              CV
            </a>
            <button
              type="button"
              className="pill__icon pill__burger"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <FaBars aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <div className="drawer" onClick={() => setOpen(false)}>
            <motion.div
              className="drawer__backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              className="drawer__panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 220 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="drawer__top">
                <span className="pill__logo">
                  <span className="pill__logo-mark">
                    <AHMark />
                  </span>
                  <b>Ahmed.dev</b>
                </span>
                <button
                  type="button"
                  className="pill__icon"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <FaTimes aria-hidden="true" />
                </button>
              </div>

              <motion.ul
                initial="closed"
                animate="open"
                variants={{
                  open: {
                    transition: { staggerChildren: 0.07, delayChildren: 0.15 },
                  },
                  closed: {},
                }}
              >
                {[
                  ...LINKS.slice(0, 4),
                  { name: "Testimonials", href: "#testimonials" },
                  LINKS[4],
                ].map((l) => (
                  <motion.li
                    key={l.name}
                    variants={{
                      open: { opacity: 1, x: 0 },
                      closed: { opacity: 0, x: 24 },
                    }}
                  >
                    <a
                      href={l.href}
                      onClick={(e) => {
                        handleAnchorClick(e, l.href, scroller);
                        setOpen(false);
                      }}
                    >
                      {l.name}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>

              <a
                className="btn btn--primary drawer__cv"
                href="/Ahmed_Hany_Eldesouky_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download CV
              </a>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
