"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { LettersPullUp } from "../../animation/LettersPullUp";
import "./hero.css";

const Hero = () => {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    return localStorage.getItem("currentMode") || "light";
  });

  useEffect(() => {
    document.body.classList.toggle("light", theme === "light");
    document.body.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";

    localStorage.setItem("currentMode", nextTheme);
    setTheme(nextTheme);
  };

  return (
    <section className="hero">
      {/* Theme Toggle */}
      <button
        className="mode flex"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      >
        {theme === "light" ? (
          <span
            className="icon-sun"
            style={{ color: "orange" }}
            aria-hidden="true"
          >
            ☀
          </span>
        ) : (
          <span className="icon-moon" aria-hidden="true">
            ☾
          </span>
        )}
      </button>

      {/* Left Section */}
      <div className="first_section">
        <div className="section-label">-- AVAILABLE FOR WORK</div>

        {/* LCP: Render heading immediately */}
        <h1 className="section-title">
          <LettersPullUp text="Hi There, I'm Ahmed Hany" />

          <img
            src="/blob.webp"
            alt=""
            className="blob"
            width={40}
            height={40}
            decoding="async"
          />
        </h1>

        {/* LCP candidate: no animation delay */}
        <p className="subtitle">
          A passionate React Front-end Developer based in Egypt, Giza. 📍
        </p>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="icons"
        >
          {/* GitHub */}
          <div>
            <a
              href="https://github.com/Ahmedhany23"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5" />
              </svg>
            </a>
          </div>

          {/* LinkedIn */}
          <div>
            <a
              href="https://www.linkedin.com/in/ahmed-hany-a79740216/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" />
                <path d="M8 11l0 5" />
                <path d="M8 8l0 .01" />
                <path d="M12 16l0 -5" />
                <path d="M16 16v-3a2 2 0 0 0 -4 0" />
              </svg>
            </a>
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="tech flex"
        >
          <p className="tech-title">Tech Stack</p>

          <ul className="tech-skills flex">
            <motion.li whileHover={{ y: -8 }} transition={{ duration: 0.2 }}>
              <img
                src="https://skillicons.dev/icons?i=html,css"
                alt="HTML & CSS"
                width={80}
                height={40}
                loading="lazy"
                decoding="async"
              />
            </motion.li>

            <motion.li whileHover={{ y: -8 }} transition={{ duration: 0.2 }}>
              <img
                src="https://skillicons.dev/icons?i=js,ts"
                alt="JavaScript & TypeScript"
                width={80}
                height={40}
                loading="lazy"
                decoding="async"
              />
            </motion.li>

            <motion.li whileHover={{ y: -8 }} transition={{ duration: 0.2 }}>
              <img
                src="https://skillicons.dev/icons?i=react,next"
                alt="React & Next.js"
                width={80}
                height={40}
                loading="lazy"
                decoding="async"
              />
            </motion.li>

            <motion.li whileHover={{ y: -8 }} transition={{ duration: 0.2 }}>
              <img
                src="https://skillicons.dev/icons?i=tailwind,scss"
                alt="Tailwind CSS & SCSS"
                width={80}
                height={40}
                loading="lazy"
                decoding="async"
              />
            </motion.li>
          </ul>
        </motion.div>

        {/* CV */}
        <motion.a
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.15 }}
          className="cv-btn"
          href="/AhmedHanyCv.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          ↓ Download My CV
        </motion.a>
      </div>

      {/* Right Section */}
      <div className="second_section">
        {/* Don't animate the LCP image */}
        <img
          src="/5X5.webp"
          alt="Ahmed Hany"
          className="MyImage"
          width={500}
          height={500}
          sizes="(max-width: 860px) 200px, 26vw"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />
      </div>
    </section>
  );
};

export default Hero;
