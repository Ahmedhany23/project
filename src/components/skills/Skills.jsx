import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./skills.css";

gsap.registerPlugin(ScrollTrigger);

const skillsData = [
  {
    category: "Frontend Core",
    skills: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "SCSS", "Tailwind CSS"],
  },
  {
    category: "Frameworks & Libraries",
    skills: [
      "React",
      "Next.js (App Router)",
      "Redux",
      "Zustand",
      "TanStack Query",
      "React Hook Form",
      "Zod",
      "Three.js",
      "React Three Fiber",
      "Ant Design",
    ],
  },
  { category: "Testing", skills: ["Jest", "React Testing Library"] },
  { category: "Tools & Backend", skills: ["Git", "GitHub", "REST APIs"] },
  {
    category: "Soft Skills",
    skills: ["Problem-Solving", "Team Collaboration", "Communication", "Continuous Learning"],
  },
];

// Big name rows. Hover fills a row with the gradient. On scroll each
// row's title slides sideways (x), alternating left and right.
const Skills = () => {
  const root = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray(".skillrow").forEach((row, i) => {
        gsap.from(row, {
          y: 60,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: row, start: "top 92%", once: true },
        });
        if (window.matchMedia("(min-width: 900px)").matches) gsap.fromTo(
          row.querySelector(".skillrow__name"),
          { x: i % 2 ? 30 : -30 },
          {
            x: i % 2 ? -30 : 30,
            ease: "none",
            scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    }, root);
    return () => mm.revert();
  }, []);

  return (
    <section id="skills" className="skills-section" ref={root}>
      <div className="skills-header">
        <span className="section-label">(02) EXPERTISE</span>
        <h2 className="section-title">Tools I work with</h2>
      </div>

      <ul className="skillrows">
        {skillsData.map((item, i) => (
          <li className="skillrow" key={item.category} tabIndex={0}>
            <span className="skillrow__idx">0{i + 1}</span>
            <h3 className="skillrow__name">{item.category}</h3>
            <p className="skillrow__list">{item.skills.join("  /  ")}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Skills;
