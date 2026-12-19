import { lazy, Suspense, useEffect, useRef, useState } from "react";
import "./App.css";
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import Hero from "./components/hero/Hero";
import Marquee from "./components/marquee/Marquee";
import Statement from "./components/creative/Statement";
import Work from "./components/creative/Work";
import { useScrollAnimations } from "./hooks/useScrollAnimations";
import { useVisitorNotification } from "./hooks/useVisitorNotification";

const About = lazy(() => import("./components/about/about"));
const Contact = lazy(() => import("./components/contact/Contact"));
const Experience = lazy(() => import("./components/experience/Experience"));
const Main = lazy(() => import("./components/main/Main"));
/* const Plan = lazy(() => import("./components/plan/Plan")); */
const Skills = lazy(() => import("./components/skills/Skills"));
const Testimonials = lazy(
  () => import("./components/testimonials/Testimonials"),
);

function App() {
  useVisitorNotification();
  useScrollAnimations();

  return (
    <div className="app overflow-x-clip">
      <Header />

      <main className="page-content ">
        <section className="section-full">
          <Hero />
        </section>

        <Marquee />

        <Statement />

        <Work />

        <section className="section-full">
          <div className="container">
            <About />
          </div>
        </section>

        <div className="divider container" />

        <section className="section-full">
          <div className="container">
            <Skills />
          </div>
        </section>

        <div className="divider container" />

        <section className="section-full relative">
          <Experience />
        </section>

        <div className="divider container" hidden />

        <section className="section-full" hidden>
          <div className="container">
            <Testimonials />
          </div>
        </section>

        <div className="divider container" hidden />

        <section className="section-full">
          <div className="container">
            <Main />
          </div>
        </section>

      {/*   <div className="divider container" />

        <section className="section-full">
          <div className="container">
            <Plan />
          </div>
        </section>
 */}
        <div className="divider container" />

        <section className="section-full">
          <div className="container">
            <Contact />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
