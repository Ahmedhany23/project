import { lazy, Suspense, useEffect, useRef, useState } from "react";
import "./App.css";
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import Hero from "./components/hero/Hero";
import { useVisitorNotification } from "./hooks/useVisitorNotification";

const About = lazy(() => import("./components/about/about"));
const Contact = lazy(() => import("./components/contact/Contact"));
const Experience = lazy(() => import("./components/experience/Experience"));
const Main = lazy(() => import("./components/main/Main"));
const Plan = lazy(() => import("./components/plan/Plan"));
const Skills = lazy(() => import("./components/skills/Skills"));
const Testimonials = lazy(() => import("./components/testimonials/Testimonials"));

const DeferredSection = ({ children, minHeight = 360 }) => {
  const sectionRef = useRef(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (shouldRender) return undefined;

    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) {
      setShouldRender(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: "700px 0px" },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, [shouldRender]);

  return (
    <div ref={sectionRef} style={!shouldRender ? { minHeight } : undefined}>
      {shouldRender && (
        <Suspense fallback={<div style={{ minHeight }} />}>
          {children}
        </Suspense>
      )}
    </div>
  );
};

function App() {
  useVisitorNotification();

  return (
    <div className="app overflow-x-clip">
      <Header />

      <main className="page-content ">
        <section className="section-full">
          <div className="container">
            <Hero />
          </div>
        </section>

        <div className="divider container" />

        <section className="section-full">
          <div className="container">
            <DeferredSection>
              <About />
            </DeferredSection>
          </div>
        </section>

        <div className="divider container" />

        <section className="section-full">
          <div className="container">
            <DeferredSection>
              <Skills />
            </DeferredSection>
          </div>
        </section>

        <div className="divider container" />

        <section className="section-full relative">
          <DeferredSection minHeight={760}>
            <Experience />
          </DeferredSection>
        </section>

        <div className="divider container" />

        <section className="section-full">
          <div className="container">
            <DeferredSection>
              <Testimonials />
            </DeferredSection>
          </div>
        </section>

        <div className="divider container" />

        <section className="section-full">
          <div className="container">
            <DeferredSection minHeight={760}>
              <Main />
            </DeferredSection>
          </div>
        </section>

        <div className="divider container" />

        <section className="section-full">
          <div className="container">
            <DeferredSection>
              <Plan />
            </DeferredSection>
          </div>
        </section>

        <div className="divider container" />

        <section className="section-full">
          <div className="container">
            <DeferredSection minHeight={520}>
              <Contact />
            </DeferredSection>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;