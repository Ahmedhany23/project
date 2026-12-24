import { useState, useEffect, useRef } from "react";
import "./main.css";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaDesktop,
  FaTabletAlt,
  FaMobileAlt,
  FaTimes,
  FaExternalLinkAlt,
  FaGithub,
} from "react-icons/fa";
import { useSmoothScroller } from "../../contexts/ScrollContext";

const CARD_DESCRIPTION_MAX_LENGTH = 118;
const cardDescriptionOverrides = {
  "Amira Shaltout":
    "A full migration from React to Next.js, rebuilt as a dynamic CMS-driven learning platform with Blue Book exams.",
  "Sami Mellah":
    "A Next.js education platform with exam workflows, custom video tracking, and flexible payment flows.",
  Excluvio:
    "An e-commerce platform with Next.js 15, persistent cart, NextAuth.js, Stripe, and Cypress end-to-end testing.",
  "Drag & Drop":
    "A full-stack project management app with draggable task lists, custom Express JWT auth, and email OTP recovery.",
  Moviepick:
    "A movie discovery app that helps users explore films through search, filtering, and live data.",
  Rebelrover:
    "A responsive landing page with bold motion, clean structure, and polished Tailwind implementation.",
  Jobstack:
    "A job platform UI with responsive layouts, animated transitions, and clear browsing flows.",
  Vivadecor:
    "A responsive interior design showcase built with clean HTML, CSS, and vanilla JavaScript.",
};

const myProjects = [
  // ── Priority 1: Hardest to build — best for interviews ──
  {
    ProjectName: "Skola",
    natlix: true,

    category: ["next", "react"],
    imgPath: "/skola.webp",
    images: ["/skola.webp"],
    WURL: "https://skolaeg.com/",
    text: "A full LMS with four user roles, Zoom tracking, secure auth, and fast handling for large student datasets.",
    stack: ["Next.js", "React Query", "Redux Toolkit", "Zoom Web SDK", "React"],
    details: [
      "Engineered an advanced, multi-role LMS infrastructure supporting four distinct account types (Admin, Teacher, Student, and Assistant).",
      "Built custom client-side streaming telemetry on top of Zoom Web SDK to track hardware states (Mic/Video toggles) in real-time without backend webhooks.",
      "Leveraged Server-Side Fetching (Next.js) to pre-render dynamic dashboards, optimizing critical metrics for large student bodies.",
      "Integrated Redux Toolkit for secure role-based authorization, JWT decoding, and granular permission management across 4 account tiers.",
      "Enforced linear Blue Book progression logic to dynamically lock/unlock platform resources based on exact quiz, assignment, and video completion.",
      "Optimized rendering of heavy tabular student datasets of 3,000+ items using client-side virtualization and pagination.",
      "Designed WCAG-compliant accessible interfaces with dynamic Dark Mode and real-time primary brand color overrides.",
    ],
  },
  // ── Priority 2: Advanced 3D + animation engineering ──
  {
    ProjectName: "Ahmed Marzouk",
    natlix: true,

    category: ["next", "react"],
    imgPath: "/ahmed-marzouk.webp",
    images: ["/ahmed-marzouk.webp"],
    WURL: "https://drahmedmarzouk.com/",
    text: "A biology eLearning platform for teacher Ahmed Marzouk, with interactive 3D models, smooth motion, and online exams.",
    stack: [
      "Next.js 15",
      "React Three Fiber",
      "Three.js",
      "GSAP",
      "Lenis",
      "Tailwind CSS",
    ],
    details: [
      "Integrated Three.js and React Three Fiber (R3F) to render high-performance, interactive 3D biology and science models directly in the browser.",
      "Orchestrated complex scroll-triggered animations using GSAP ScrollTrigger, syncing user viewport progress with physics-based visual feedback.",
      "Implemented Lenis Smooth Scroll to achieve standardized, fluid scrolling physics across all device types.",
      "Engineered an interactive online exam and assessment system for secondary school students.",
      "Developed modular and fully reusable UI primitives using CVA (Class Variance Authority) and Tailwind Merge.",
    ],
  },
  // ── Priority 3: Framework migration + CMS-driven architecture ──
  {
    ProjectName: "Amira Shaltout",
    natlix: true,
    category: ["next", "react"],
    imgPath: "/amira-shaltout.webp",
    images: ["/amira-shaltout.webp"],
    WURL: "https://amirashaltout.com/",
    text: "A full architectural overhaul — migrating a legacy React 18 app to Next.js 16, rebuilding it as a dynamic CMS-driven platform with the Blue Book exam system.",
    stack: [
      "Next.js 16",
      "React 18",
      "CVA",
      "Tailwind CSS",
      "API Integrations",
    ],
    details: [
      "Executed a complete framework migration from legacy React 18 to Next.js 16, dramatically improving page load speeds and SEO metrics.",
      "Engineered a fully dynamic, CMS-driven UI allowing courses, playlists, and resources to update live based on backend payloads.",
      "Designed and implemented immersive viewport-driven animations across all landing and dashboard views.",
      "Rebuilt the student Blue Book Exam system to optimize state transitions and ensure smooth client-side quiz execution.",
      "Architected centralized shared primitives using CVA (Class Variance Authority) and Tailwind Merge.",
      "Redesigned the entire UI to create a modern, premium learning ecosystem for secondary school students.",
    ],
  },
  // ── Priority 4: Video tracking + payment flows + exam system ──
  {
    ProjectName: "Sami Mellah",
    natlix: true,
    category: ["next", "react"],
    imgPath: "/sami-mellah.webp",
    images: ["/sami-mellah.webp"],
    WURL: "https://samielmallah.com/",
    text: "A specialized educational platform frontend built with Next.js featuring a comprehensive exam system, custom video-tracking logic, and multi-method payment flows.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "State Management",
      "API Integrations",
    ],
    details: [
      "Engineered a comprehensive online exam system supporting MCQ and Essay question types with real-time state handling.",
      "Developed a lecture delivery interface with custom video-tracking logic to monitor student progress and completion rates.",
      "Architected a centralized shared component library using strict TypeScript interfaces and advanced composition patterns.",
      "Implemented seamless purchase flows for lectures with support for multiple payment and access methods.",
      "Built interactive assessment workflows including quizzes, homework, and training exercises for continuous evaluation.",
    ],
  },
  {
    ProjectName: "Excluvio",
    category: ["next", "react"],
    imgPath: "/Landing4.webp",
    images: ["/Landing4.webp"],
    WURL: "https://excluvio.vercel.app/",
    GURL: "https://github.com/Ahmedhany23/excluvio",
    text: "An E-Commerce Platform built with Next.js 15, React, TanStack Query, NextAuth.js, Zustand, Prisma, and Stripe.",
    stack: [
      "Next.js 15",
      "React",
      "TanStack Query",
      "NextAuth.js",
      "Zustand",
      "Prisma",
      "Stripe",
      "Jest",
      "Cypress",
    ],
    details: [
      "Built a product catalog and shopping cart that lets users browse, filter, and make purchases.",
      "Persisted cart contents across page refreshes using Zustand and backend sync.",
      "Wrote Cypress end-to-end tests for product filtering, search, and checkout, including the guest redirect to login and the sign-in to payment flow.",
      "Fixed layout bugs uncovered by the tests, including an unusable price filter and an obscured Clear button.",
    ],
  },
  {
    ProjectName: "Drag & Drop",
    category: ["ts", "node"],
    imgPath: "/drag-drop.svg",
    images: ["/drag-drop.svg"],
    GURL: "https://github.com/Ahmedhany23/drag-drop",
    text: "A full-stack project management app where signed-in users create lists and projects, edit and delete tasks, and drag projects between lists.",
    stack: [
      "Vanilla TypeScript",
      "Node.js",
      "Express.js",
      "Supabase",
      "JWT",
      "Jest",
    ],
    details: [
      "Built a full-stack workspace where signed-in users create lists and projects, edit and delete tasks, and drag projects between lists.",
      "Implemented JWT authentication in a custom Express API: credentials are verified by the backend and never stored in the frontend, with session confirmation via a /me endpoint.",
      "Added password recovery with email OTP verification.",
    ],
  },
  {
    ProjectName: "Moviepick",
    category: ["next", "react"],
    imgPath: "/Landing9.webp",
    imgSrcSet: "/Landing9-480.webp 480w, /Landing9.webp 900w",
    images: ["/Landing9.webp"],
    WURL: "https://moviepick-black.vercel.app/",
    GURL: "https://github.com/Ahmedhany23/movies",
    text: "Moviepick is a web application focused on movies, designed to help users discover and explore films.",
    stack: ["Next.js", "React", "Tailwind CSS", "REST API"],
    details: [
      "Integrated a movies REST API to fetch and display live data including ratings, descriptions, and trailers.",
      "Implemented search and filtering to help users discover films by genre, rating, and release year.",
      "Built with Next.js App Router for optimized SSR and fast page loads.",
    ],
  },
  {
    ProjectName: "Rebelrover",
    category: "react",
    imgPath: "/Landing6.webp",
    imgSrcSet: "/Landing6-480.webp 480w, /Landing6.webp 900w",
    images: ["/Landing6.webp"],
    WURL: "https://rebelrover.vercel.app/",
    GURL: "https://github.com/Ahmedhany23/rebel",
    text: "Responsive Design with Tailwind CSS and Framer Motion animations.",
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    details: [
      "Designed and built a fully responsive UI using Tailwind CSS utility classes.",
      "Added smooth page transitions and scroll-triggered animations using Framer Motion.",
      "Ensured cross-browser compatibility and consistent layout across all screen sizes.",
    ],
  },
  {
    ProjectName: "Jobstack",
    category: "react",
    imgPath: "/Landing8.webp",
    images: ["/Landing8.webp"],
    WURL: "https://jobstack-delta.vercel.app/",
    GURL: "https://github.com/Ahmedhany23/jobstack",
    text: "Responsive Design with Tailwind CSS and Framer Motion animations.",
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    details: [
      "Built a job listing interface with filtering and search functionality.",
      "Implemented animated card transitions and layout shifts using Framer Motion.",
      "Optimized for mobile-first responsive design across all breakpoints.",
    ],
  },
  {
    ProjectName: "Vivadecor",
    category: ["css", "js"],
    imgPath: "/Landing2.webp",
    images: ["/Landing2.webp"],
    WURL: "https://vivadecor-three.vercel.app/",
    GURL: "https://github.com/Ahmedhany23/WebmasterTask2/tree/main/task1",
    text: "Responsive Design with Tailwind CSS and vanilla JavaScript.",
    stack: ["HTML", "CSS", "JavaScript"],
    details: [
      "Built a fully responsive decorating showcase website using vanilla HTML, CSS, and JavaScript.",
      "Implemented interactive UI elements and smooth transitions without any frameworks.",
      "Ensured pixel-perfect layout consistency across desktop, tablet, and mobile devices.",
    ],
  },
];

const Main = () => {
  const lenis = useSmoothScroller();
  const [selectedProject, setSelectedProject] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [previewProject, setPreviewProject] = useState(null);
  const [resolution, setResolution] = useState("desktop");
  const [expandedCards, setExpandedCards] = useState({});
  const [isCompactPreview, setIsCompactPreview] = useState(false);
  // the 4 strongest projects first; the rest open with "Show more"
  const visibleProjects = myProjects.slice(4); // the first 4 are in the horizontal "Selected work" section




  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1024px)");

    const syncPreviewMode = (event) => {
      const shouldUseDesktopOnly = event.matches;
      setIsCompactPreview(shouldUseDesktopOnly);

      if (shouldUseDesktopOnly) {
        setResolution("desktop");
      }
    };

    syncPreviewMode(mediaQuery);
    mediaQuery.addEventListener("change", syncPreviewMode);

    return () => mediaQuery.removeEventListener("change", syncPreviewMode);
  }, []);

  const openModal = (project) => {
    setSelectedProject(project);
    setPreviewImage(project.imgPath);
    document.body.style.overflow = "hidden";
    if (lenis) {
      lenis.stop();
    }
  };

  const closeModal = () => {
    setSelectedProject(null);
    setPreviewImage(null);
    document.body.style.overflow = "auto";
    if (lenis) {
      lenis.start();
    }
  };

  const openPreview = (project) => {
    setPreviewProject(project);
    setResolution("desktop");
    document.body.style.overflow = "hidden";
    if (lenis) {
      lenis.stop();
    }
  };

  const closePreview = () => {
    setPreviewProject(null);
    document.body.style.overflow = "auto";
    if (lenis) {
      lenis.start();
    }
  };

  const getProjectCardText = (project) =>
    cardDescriptionOverrides[project.ProjectName] || project.text;

  const toggleCardDescription = (projectName) => {
    setExpandedCards((current) => ({
      ...current,
      [projectName]: !current[projectName],
    }));
  };

  const getCardDescription = (project) => {
    const cardText = getProjectCardText(project);
    const isExpanded = expandedCards[project.ProjectName];

    if (isExpanded || cardText.length <= CARD_DESCRIPTION_MAX_LENGTH) {
      return cardText;
    }

    return `${cardText.slice(0, CARD_DESCRIPTION_MAX_LENGTH).trim()}...`;
  };

  return (
    <main id="project" className="flex">
      <div className="projects-header">
        <span className="section-label">(03) MORE WORK</span>
        <h2 className="section-title">More projects</h2>
      </div>

      <section className="right-section flex">
        <AnimatePresence>
          {visibleProjects.map((project) => (
            <motion.article
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              key={project.ProjectName}
              className="card"
              onClick={() => openModal(project)}
            >
              <img
                src={project.imgPath}
                srcSet={project.imgSrcSet}
                sizes={
                  project.imgSrcSet
                    ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 676px"
                    : undefined
                }
                alt={project.ProjectName}
                width={676}
                height={324}
                loading="lazy"
                decoding="async"
                ref={(el) => {
                  if (el && el.complete && el.naturalWidth > 0) {
                    el.dataset.loaded = "1";
                    el.parentElement?.classList.add("is-loaded");
                  }
                }}
                onLoad={(e) => {
                  e.currentTarget.dataset.loaded = "1";
                  e.currentTarget.parentElement?.classList.add("is-loaded");
                }}
                onError={(e) => {
                  e.currentTarget.dataset.loaded = "1";
                  e.currentTarget.parentElement?.classList.add("is-loaded");
                }}
              />
              <span className="card__skeleton" aria-hidden="true" />
              <div className="box">
                {/* Natlix + Type Badges */}
                {(project.natlix || project.type) && (
                  <div className="card-badges">
                    {project.natlix && (
                      <span className="badge badge-natlix">@ Natlix</span>
                    )}
                    {project.type && (
                      <span className="badge badge-type">{project.type}</span>
                    )}
                  </div>
                )}
                <h1 className="title">{project.ProjectName}</h1>
                <div className="card-description">
                  <p className="sub-title">{getCardDescription(project)}</p>
                  {getProjectCardText(project).length >
                    CARD_DESCRIPTION_MAX_LENGTH && (
                    <button
                      type="button"
                      className="read-more-btn"
                      onClick={(event) => {
                        event.stopPropagation();
                        toggleCardDescription(project.ProjectName);
                      }}
                    >
                      {expandedCards[project.ProjectName]
                        ? "Show less"
                        : "Read more"}
                    </button>
                  )}
                </div>

                {project.stack && (
                  <div className="card-stack">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span key={tech} className="stack-tag">
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 3 && (
                      <span className="stack-tag">...</span>
                    )}
                  </div>
                )}

                <div className="flex icons">
                  <div
                    className="flex icon"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.WURL && (
                      <a
                        className="project-action-link"
                        href={project.WURL}
                        onClick={(e) => {
                          e.preventDefault();
                          openPreview(project);
                        }}
                        aria-label={`Preview ${project.ProjectName}`}
                      >
                        <FaExternalLinkAlt aria-hidden="true" />
                      </a>
                    )}
                    {project.GURL && (
                      <a
                        className="project-action-link"
                        href={project.GURL}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`GitHub repository for ${project.ProjectName}`}
                      >
                        <FaGithub aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </section>


  

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="modal-overlay" onWheel={(e) => e.stopPropagation()}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="project-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={closeModal}
                aria-label="Close project details"
              >
                <FaTimes aria-hidden="true" />
              </button>

              <div className="modal-content">
                <div className="modal-media">
                  <div className="image-preview">
                    <img
                      src={previewImage}
                      alt="Preview"
                      width={1024}
                      height={576}
                      decoding="async"
                    />
                  </div>
                  <div className="image-thumbnails scrollbar-hide">
                    {selectedProject.images?.map((img, i) => (
                      <img
                        key={i}
                        src={img}
                        alt={`Thumb ${i}`}
                        className={previewImage === img ? "active-thumb" : ""}
                        width={120}
                        height={68}
                        loading="lazy"
                        decoding="async"
                        onClick={() => setPreviewImage(img)}
                      />
                    ))}
                  </div>
                </div>

                <div className="modal-info">
                  <h2 className="modal-title">{selectedProject.ProjectName}</h2>
                  <p className="modal-desc">{selectedProject.text}</p>

                  {/* Tech Stack */}
                  {selectedProject.stack && (
                    <div className="modal-stack">
                      {selectedProject.stack.map((tech) => (
                        <span key={tech} className="stack-badge">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Key Features */}
                  {selectedProject.details && (
                    <div className="modal-details">
                      <h3 className="modal-details-heading">Key Features</h3>
                      <ul>
                        {selectedProject.details.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="modal-actions">
                    {selectedProject.GURL && (
                      <a
                        href={selectedProject.GURL}
                        target="_blank"
                        rel="noreferrer"
                        className="modal-btn secondary"
                      >
                        <FaGithub aria-hidden="true" /> GitHub
                      </a>
                    )}
                    {selectedProject.WURL && (
                      <button
                        onClick={() => {
                          closeModal();
                          openPreview(selectedProject);
                        }}
                        className="modal-btn primary"
                      >
                        <FaExternalLinkAlt aria-hidden="true" /> Live Demo
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
            <div className="modal-overlay" onClick={closeModal}></div>
          </div>
        )}
      </AnimatePresence>

      {/* Fullscreen Resolution Previewer Overlay */}
      <AnimatePresence>
        {previewProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="previewer-overlay"
          >
            {/* Top Navigation Bar */}
            <div className="previewer-topbar">
              <div className="topbar-left">
                <button className="topbar-btn back-btn" onClick={closePreview}>
                  <FaTimes /> <span>Close Preview</span>
                </button>
                <div className="divider-vr" />
                <span className="topbar-project-name">
                  {previewProject.ProjectName}
                </span>
              </div>

              {/* Resolution Toggles */}
              {!isCompactPreview && (
                <div className="topbar-center">
                  <button
                    className={`topbar-btn res-btn ${resolution === "desktop" ? "active" : ""}`}
                    onClick={() => setResolution("desktop")}
                  >
                    <FaDesktop /> <span>Desktop</span>
                  </button>
                  <button
                    className={`topbar-btn res-btn ${resolution === "tablet" ? "active" : ""}`}
                    onClick={() => setResolution("tablet")}
                  >
                    <FaTabletAlt /> <span>Tablet</span>
                  </button>
                  <button
                    className={`topbar-btn res-btn ${resolution === "mobile" ? "active" : ""}`}
                    onClick={() => setResolution("mobile")}
                  >
                    <FaMobileAlt /> <span>Mobile</span>
                  </button>
                </div>
              )}

              {/* External Link */}
              <div className="topbar-right">
                <a
                  href={previewProject.WURL}
                  target="_blank"
                  rel="noreferrer"
                  className="topbar-btn live-btn"
                >
                  Open Live <FaExternalLinkAlt />
                </a>
              </div>
            </div>

            {/* Viewport Frame */}
            <div className="previewer-viewport-container">
              <div className={`device-frame ${resolution}`}>
                {/* Physical Notch/Controls decoration */}
                {resolution === "mobile" && (
                  <div className="device-notch">
                    <div className="camera"></div>
                    <div className="speaker"></div>
                  </div>
                )}
                {resolution === "tablet" && (
                  <div className="device-camera-tablet"></div>
                )}

                <iframe
                  src={previewProject.WURL}
                  title={`${previewProject.ProjectName} Live Demo`}
                  className="previewer-iframe"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Main;
