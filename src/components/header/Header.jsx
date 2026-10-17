import { useState } from "react";
import "./header.css";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
  const [model, setModel] = useState(false);

  return (
    <header className="flex">
      <a href="#">
        <h3 className="logo">Ahmed.dev</h3>
      </a>

      <button
        className="model flex"
        onClick={() => {
          setModel(true);
        }}
        aria-label="Open menu"
      >
        <FaBars aria-hidden="true" />
      </button>

      <ul className="menu">
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="#skills">Skills</a>
        </li>
        <li>
          <a href="#experience">Experience</a>
        </li>
        <li>
          <a href="#testimonials">Testimonials</a>
        </li>
        <li>
          <a href="#project">Projects</a>
        </li>
{/*         <li>
          <a href="#plan">Plan</a>
        </li> */}
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>

      <AnimatePresence>
        {model && (
          <div className="menu-overlay" onClick={() => setModel(false)}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="menu-backdrop"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="menu-drawer"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="drawer-header">
                <a href="#">
                  <span className="logo">Ahmed.dev</span>
                </a>

                <button
                  className="menu_close"
                  onClick={() => setModel(false)}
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
                    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
                  },
                  closed: {
                    transition: { staggerChildren: 0.05, staggerDirection: -1 },
                  },
                }}
              >
                {[
                  { name: "About", href: "#about" },
                  { name: "Skills", href: "#skills" },
                  { name: "Experience", href: "#experience" },
                 /*  { name: "Plan", href: "#plan" }, */
                  { name: "Testimonials", href: "#testimonials" },
                  { name: "Projects", href: "#project" },
                  { name: "Contact", href: "#contact" },
                ].map((link) => (
                  <motion.li
                    key={link.name}
                    variants={{
                      open: { opacity: 1, x: 0 },
                      closed: { opacity: 0, x: 20 },
                    }}
                  >
                    <a href={link.href} onClick={() => setModel(false)}>
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;