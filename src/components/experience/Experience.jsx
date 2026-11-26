import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import { styles } from "../../styles";
import "./experience.css";
import SectionWrapper from "../../hoc/SectionWrapper";
import { textVariant } from "../../utils/motion";

const experiences = [
  {
    title: "Frontend Engineer",
    company_name: "Natlix",
    icon: "natlix.webp",
    date: "Oct 2024 - Jun 2026",
    points: [
      "Built and maintained React and Next.js features for an eLearning platform used by 2,000+ users, integrating them with backend REST APIs.",
      "Fixed a quiz page that froze with 200 questions using TanStack Virtual, and added pagination and virtualization to a 2,000+ record data table.",
      "Contributed to role-based access control and interfaces for Admin, Teacher, Assistant, and Student accounts alongside Redux-based auth state.",
      "Developed live video class monitoring (camera, microphone, and connection status), migrated legacy pages to Next.js, and optimized loads with lazy loading and code splitting.",
    ],
    tags: ["React", "Next.js", "TypeScript", "TanStack Virtual", "Redux", "REST APIs"],
  },
  {
    title: "React Frontend Web Developer",
    company_name: "Digital Egypt Pioneers Initiative (DEPI)",
    icon: "DEBI-en.webp",
    date: "Jul 2025 - Aug 2025",
    points: [
      "Completed the React Frontend Web Developer track (Aug 2025), building production-ready web applications with React and modern frontend tooling.",
      "Awarded Best Project in the React Frontend Track (Jul 2025).",
    ],
    tags: ["React", "Best Project Award", "Frontend Track"],
  },
];

const ExperienceCard = ({ experience, i, progress, range, targetScale }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(progress, range, [1, targetScale]);
  const cardY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const contentY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.1, 0.95]);
  const imageY = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  const rotate = useTransform(scrollYProgress, [0, 1], [2, -2]);
  const glowOpacity = useTransform(
    scrollYProgress,
    [0, 0.4, 1],
    [0.05, 0.15, 0.08],
  );

  const iconLabel = experience.company_name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const hasImageIcon =
    typeof experience.icon === "string" &&
    (experience.icon.startsWith("http") || experience.icon.includes("."));

  return (
    <div ref={container} className="experience-card-shell">
      <motion.article
        className="experience-card"
        style={{
          scale,
          y: cardY,
          top: `calc(10vh + ${i * 32}px)`,
        }}
      >
        <motion.div
          className="experience-card__glow"
          style={{ opacity: glowOpacity, background: "var(--accent)" }}
        />

        <motion.div className="experience-card__inner" style={{ y: contentY }}>
          <div className="experience-card__header">
            <motion.div className="experience-card__icon" style={{ rotate }}>
              {hasImageIcon ? (
                <motion.img
                  className="experience-card__icon-image"
                  src={experience.icon}
                  alt={experience.company_name}
                  style={{ scale: imageScale, y: imageY }}
                />
              ) : (
                <span className="experience-card__icon-fallback">
                  {iconLabel}
                </span>
              )}
            </motion.div>

            <div className="experience-card__title-block">
              <p className="experience-card__eyebrow">
                {experience.company_name}
              </p>
              <h3 className="experience-card__title">{experience.title}</h3>
              <p className="experience-card__date">{experience.date}</p>
            </div>
          </div>

          <div className="experience-card__divider" />

          <ul className="experience-card__points">
            {experience.points.map((point, index) => (
              <li key={index} className="experience-card__point">
                {point}
              </li>
            ))}
          </ul>

          {experience.tags && (
            <div className="experience-card__tags">
              {experience.tags.map((tag) => (
                <span key={tag} className="experience-card__tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </motion.div>
      </motion.article>
    </div>
  );
};

const Experience = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={container} className="experience-section">
      <motion.div id="experience" variants={textVariant()}>
        <span className="section-label">-- WHAT I HAVE DONE SO FAR</span>
        <h2 className="section-title">Work Experience</h2>
      </motion.div>

      <div className="experience-stack">
        {experiences.map((experience, i) => {
          const targetScale = 1 - (experiences.length - i) * 0.05;

          return (
            <ExperienceCard
              key={`${experience.company_name}-${i}`}
              i={i}
              experience={experience}
              progress={scrollYProgress}
              range={[i * 0.25, 1]}
              targetScale={targetScale}
            />
          );
        })}
      </div>
    </section>
  );
};

export default SectionWrapper(Experience, "work");
