import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import "./about.css";

gsap.registerPlugin(ScrollTrigger, SplitText);

const STATS = [
  { n: 2, suffix: "+", label: "years of experience" },
  { n: 2000, suffix: "+", label: "active users on platforms I worked on" },
  { n: 4, suffix: "", label: "live client websites" },
];

const About = () => {
  const root = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const split = SplitText.create(".about__lead", { type: "words" });
      gsap.fromTo(
        split.words,
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: { trigger: ".about__lead", start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );
      gsap.from(".about__col > *", {
        y: 50,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".about__cols", start: "top 85%", once: true },
      });
      // counters
      gsap.utils.toArray(".about__num").forEach((el) => {
        const end = Number(el.dataset.n);
        const o = { v: 0 };
        gsap.to(o, {
          v: end,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString("en-US")),
        });
      });
      // spinning badge + big word slides sideways
      gsap.to(".about__badge", {
        rotate: 360,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.fromTo(
        ".about__ghost",
        { xPercent: 10 },
        {
          xPercent: -30,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
      return () => split.revert();
    }, root);
    return () => mm.revert();
  }, []);

  return (
    <div id="about" className="about" ref={root}>
      <span className="about__ghost" aria-hidden="true">
        About / About / About
      </span>

      <span className="section-label">(01) ABOUT</span>

      <p className="about__lead">
        I am Ahmed Hany, a frontend developer from Giza, Egypt. I build
        scalable, fast and good-looking web apps with React, Next.js and
        TypeScript, for platforms used by thousands of people.
      </p>

      <div className="about__cols">
        <div className="about__col">
          <p>
            I graduated in <b>Management Information Systems</b> and work as a{" "}
            <b>Junior Frontend Developer</b> at Natlix. I care about{" "}
            <b>SEO</b>, <b>performance</b> and clean, intuitive design.
          </p>
          <p>
            I am <b>open</b> to new collaborations and roles where I can
            contribute, learn and grow. Some of my work is in the projects
            section.
          </p>
        </div>

        <ul className="about__col about__stats">
          {STATS.map((s) => (
            <li key={s.label}>
              <strong>
                <span className="about__num" data-n={s.n}>
                  {s.n.toLocaleString("en-US")}
                </span>
                {s.suffix}
              </strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>

        <div className="about__col about__badgewrap" aria-hidden="true">
          <svg className="about__badge" viewBox="0 0 200 200">
            <defs>
              <path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            </defs>
            <text>
              <textPath href="#circ">OPEN TO WORK / REACT / NEXT.JS / </textPath>
            </text>
          </svg>
          <i />
        </div>
      </div>
    </div>
  );
};

export default About;
