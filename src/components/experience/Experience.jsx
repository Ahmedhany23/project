/* eslint-disable react-refresh/only-export-components */
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

import "./experience.css";
import SectionWrapper from "../../hoc/SectionWrapper";

gsap.registerPlugin(ScrollTrigger, SplitText);

const experiences = [
  {
    title: "Frontend Engineer",
    company_name: "Natlix",
    icon: "natlix.webp",
    date: "Oct 2024 - Jun 2026",
    points: [
      "Built and maintained React and Next.js features for a large eLearning platform, integrating them with backend REST APIs.",
      "Fixed a quiz page that froze with 200 questions using TanStack Virtual, and added pagination and virtualization to a 2,000+ record data table.",
      "Contributed to role-based access control and interfaces for Admin, Teacher, Assistant, and Student accounts alongside Redux-based auth state.",
      "Developed live video class monitoring (camera, microphone, and connection status), migrated legacy pages to Next.js, and optimized loads with lazy loading and code splitting.",
    ],
    tags: [
      "React",
      "Next.js",
      "TypeScript",
      "TanStack Virtual",
      "Redux",
      "REST APIs",
    ],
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

// Editorial timeline: a rail on the left fills with the accent color as you
// scroll, and each role opens with a rising company name, a drawing divider,
// staggered points and a giant ghost word drifting behind. All motion is
// scroll-driven transforms/opacity, desktop only; phones get a clean static
// layout (see experience.css).
const Experience = () => {
  const root = useRef(null);
  const railFill = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
      () => {
        const splits = [];

        // The rail fills while the roles scroll through the viewport.
        gsap.fromTo(
          railFill.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".experience__roles",
              start: "top 75%",
              end: "bottom 55%",
              scrub: true,
            },
          },
        );

        gsap.utils.toArray(".experience-role").forEach((role) => {
          const company = role.querySelector(".experience-role__company");
          const ghost = role.querySelector(".experience-role__ghost");
          const marker = role.querySelector(".experience-role__marker");
          const icon = role.querySelector(".experience-role__icon");
          const meta = role.querySelectorAll(
            ".experience-role__title, .experience-role__date",
          );
          const divider = role.querySelector(".experience-role__divider");
          const points = role.querySelectorAll(".experience-role__point");
          const tags = role.querySelectorAll(".experience-role__tag");

          // Giant outlined company word drifts behind the block.
          gsap.fromTo(
            ghost,
            { yPercent: 22 },
            {
              yPercent: -22,
              ease: "none",
              scrollTrigger: {
                trigger: role,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );

          gsap.from(marker, {
            scale: 0,
            duration: 0.5,
            ease: "back.out(2.5)",
            scrollTrigger: {
              trigger: role,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          });
          gsap.from(icon, {
            scale: 0.6,
            rotation: -8,
            opacity: 0,
            duration: 0.6,
            ease: "back.out(1.8)",
            scrollTrigger: {
              trigger: role,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          });

          const split = SplitText.create(company, {
            type: "chars",
            mask: "chars",
          });
          splits.push(split);
          gsap.from(split.chars, {
            yPercent: 115,
            rotate: 5,
            stagger: 0.03,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: role,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          });

          gsap.from(meta, {
            y: 24,
            opacity: 0,
            stagger: 0.08,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: role,
              start: "top 72%",
              toggleActions: "play none none reverse",
            },
          });
          gsap.fromTo(
            divider,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.9,
              ease: "power3.inOut",
              scrollTrigger: {
                trigger: role,
                start: "top 70%",
                toggleActions: "play none none reverse",
              },
            },
          );
          gsap.from(points, {
            y: 26,
            opacity: 0,
            stagger: 0.09,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: role,
              start: "top 62%",
              toggleActions: "play none none reverse",
            },
          });
          gsap.from(tags, {
            y: 16,
            opacity: 0,
            stagger: 0.05,
            duration: 0.5,
            ease: "power3.out",
            scrollTrigger: {
              trigger: role,
              start: "top 55%",
              toggleActions: "play none none reverse",
            },
          });
        });

        return () => splits.forEach((s) => s.revert());
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="experience-section">
      <div id="experience" className="experience__head">
        <span className="section-label">-- WHAT I HAVE DONE SO FAR</span>
        <h2 className="section-title">
          Work <em>Experience</em>
        </h2>
      </div>

      <div className="experience__roles">
        <span className="experience__rail" aria-hidden="true">
          <i ref={railFill} />
        </span>

        {experiences.map((experience, i) => (
          <article
            className="experience-role"
            key={`${experience.company_name}-${i}`}
          >
            <span className="experience-role__ghost" aria-hidden="true">
              {experience.company_name.split(" ")[0]}
            </span>
            <span className="experience-role__marker" aria-hidden="true" />
            <span className="experience-role__index" aria-hidden="true">
              0{i + 1}
            </span>

            <div className="experience-role__top">
              <span className="experience-role__icon">
                <img
                  src={experience.icon}
                  alt={experience.company_name}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <div className="experience-role__heading">
                <h3 className="experience-role__company">
                  {experience.company_name}
                </h3>
                <p className="experience-role__title">{experience.title}</p>
              </div>
              <span className="experience-role__date">{experience.date}</span>
            </div>

            <div className="experience-role__divider" />

            <ul className="experience-role__points">
              {experience.points.map((point, index) => (
                <li key={index} className="experience-role__point">
                  {point}
                </li>
              ))}
            </ul>

            {experience.tags && (
              <div className="experience-role__tags">
                {experience.tags.map((tag) => (
                  <span key={tag} className="experience-role__tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};

export default SectionWrapper(Experience, "work");
