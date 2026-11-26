import { useEffect, useState } from "react";
import "./header.css";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes, FaGithub, FaLinkedinIn } from "react-icons/fa";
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
const LINKEDIN = "https://www.linkedin.com/in/ahmed-hany23/";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [theme, toggleTheme] = useTheme();
  const scroller = useSmoothScroller();

  // Highlight the link of the section that is on screen
  useEffect(() => {
    const ids = [...LINKS.map((l) => l.href.slice(1)), "testimonials"];
    const seen = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
        const current = ids.find((id) => seen.get(id));
        setActive(current || "");
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );

    const attach = () =>
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && !seen.has(id)) {
          seen.set(id, false);
          observer.observe(el);
        }
      });
    attach();
    // sections are lazy loaded: look again for a few seconds
    const timer = setInterval(attach, 800);
    const stop = setTimeout(() => clearInterval(timer), 8000);
    return () => {
      observer.disconnect();
      clearInterval(timer);
      clearTimeout(stop);
    };
  }, []);

  const themeButton = (
    <button
      type="button"
      className="pill__icon"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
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
            <span>AH</span>
            <b>Ahmed.dev</b>
          </a>

          <ul className="pill__links">
            {LINKS.map((l) => (
              <li key={l.name}>
                <a
                  href={l.href}
                  className={active === l.href.slice(1) ? "is-active" : ""}
                  onClick={(e) => handleAnchorClick(e, l.href, scroller)}
                >
                  {l.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="pill__tools">
            <a className="pill__icon pill__social" href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub aria-hidden="true" />
            </a>
            <a className="pill__icon pill__social" href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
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
                <span className="pill__logo"><span>AH</span><b>Ahmed.dev</b></span>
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
                  open: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
                  closed: {},
                }}
              >
                {[...LINKS.slice(0, 4), { name: "Testimonials", href: "#testimonials" }, LINKS[4]].map((l) => (
                  <motion.li
                    key={l.name}
                    variants={{ open: { opacity: 1, x: 0 }, closed: { opacity: 0, x: 24 } }}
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
