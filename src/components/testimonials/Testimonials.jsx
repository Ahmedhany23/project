import "./testimonials.css";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

const testimonialsData = [
  {
    name: "Skola Platform",
    role: "LMS - Enterprise Client via Natlix",
    content:
      "Ahmed built our LMS with real care. the system feels stable scalable and easy to grow."
  },
  {
    name: "Ahmed Marzouk",
    role: "Biology Instructor & Platform Owner via Natlix",
    content:
      "Ahmed understood the vision fast and turned it into a modern platform students actually enjoy using."
  },
  {
    name: "Mrs. Amira Shaltout",
    role: "English Instructor & Platform Owner via Natlix",
    content:
      "Ahmed rebuilt my old website into something cleaner faster and much more professional for students and parents."
  },
  {
    name: "Sami Mellah",
    role: "Mathematics Instructor & Platform Owner via Natlix",
    content:
      "Ahmed delivered reliable exam and tracking features and made the whole process feel clear smooth and organized."
  }
];

const Testimonials = () => {
  const [displayedIndex, setDisplayedIndex] = useState(0);
  const [activeDotIndex, setActiveDotIndex] = useState(0);
  const isAnimatingRef = useRef(false);
  const quoteRef = useRef(null);
  const activeAnimRef = useRef(null);
  const aliveRef = useRef(true);

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
      activeAnimRef.current?.cancel();
      activeAnimRef.current = null;
      isAnimatingRef.current = false;
    };
  }, []);

  const transitionTo = (nextIndex) => {
    if (isAnimatingRef.current || nextIndex === displayedIndex) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const quoteEl = quoteRef.current;

    if (reduced || !quoteEl) {
      setDisplayedIndex(nextIndex);
      setActiveDotIndex(nextIndex);
      return;
    }

    isAnimatingRef.current = true;

    const outAnim = quoteEl.animate(
      [
        { opacity: 1, transform: "translateY(0px)" },
        { opacity: 0, transform: "translateY(-8px)" },
      ],
      { duration: 200, easing: "ease-out", fill: "forwards" },
    );
    activeAnimRef.current = outAnim;

    outAnim.finished
      .then(() => {
        if (!aliveRef.current) return null;

        // Swap the quote and update the active dot at the start of the in-animation
        flushSync(() => {
          setDisplayedIndex(nextIndex);
          setActiveDotIndex(nextIndex);
        });

        outAnim.cancel();
        const nextQuoteEl = quoteRef.current;
        const inAnim = nextQuoteEl.animate(
          [
            { opacity: 0, transform: "translateY(8px)" },
            { opacity: 1, transform: "translateY(0px)" },
          ],
          { duration: 260, easing: "ease-out", fill: "forwards" },
        );
        activeAnimRef.current = inAnim;
        return inAnim.finished;
      })
      .then((finished) => {
        if (!aliveRef.current || !finished) return;
        activeAnimRef.current?.cancel();
        activeAnimRef.current = null;
        quoteRef.current?.style.removeProperty("opacity");
        quoteRef.current?.style.removeProperty("transform");
        isAnimatingRef.current = false;
      })
      .catch(() => {
        if (aliveRef.current) {
          activeAnimRef.current = null;
          quoteEl.style.removeProperty("opacity");
          quoteEl.style.removeProperty("transform");
          quoteRef.current?.style.removeProperty("opacity");
          quoteRef.current?.style.removeProperty("transform");
          isAnimatingRef.current = false;
        }
      });
  };

  const handlePrevious = () => {
    const nextIndex =
      displayedIndex === 0 ? testimonialsData.length - 1 : displayedIndex - 1;
    transitionTo(nextIndex);
  };

  const handleNext = () => {
    const nextIndex =
      displayedIndex === testimonialsData.length - 1 ? 0 : displayedIndex + 1;
    transitionTo(nextIndex);
  };

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="testimonials-header">
        <span className="section-label">-- TESTIMONIALS</span>
        <h2 className="section-title">What Clients Say</h2>
      </div>

      <div className="testimonials-slider">
        <div className="testimonial-card">
          <div className="testimonial-quote-wrap">
            {testimonialsData.map((testimonial, index) => {
              const isActive = index === displayedIndex;
              return (
                <div
                  key={testimonial.name}
                  className={`testimonial-quote${isActive ? " is-active" : ""}`}
                  ref={isActive ? quoteRef : null}
                  aria-hidden={!isActive}
                >
                  <div className="quote-icon" aria-hidden="true">{'“'}</div>
                  <p className="testimonial-content">{testimonial.content}</p>
                  <div className="testimonial-footer">
                    <div className="testimonial-info">
                      <p className="testimonial-name">{testimonial.name}</p>
                      <span className="testimonial-role">{testimonial.role}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="testimonial-controls-row">
          <span className="testimonial-index" aria-live="polite">
            {String(displayedIndex + 1).padStart(2, "0")} / {String(testimonialsData.length).padStart(2, "0")}
          </span>
          <div className="testimonial-progress" aria-hidden="true">
            <span style={{ width: `${((displayedIndex + 1) / testimonialsData.length) * 100}%` }} />
          </div>
          <div className="testimonials-controls">
            <button type="button" className="testimonial-nav" onClick={handlePrevious} aria-label="Previous testimonial">
              <span className="testimonial-nav-icon" aria-hidden="true">&#8592;</span>
            </button>
            <button type="button" className="testimonial-nav" onClick={handleNext} aria-label="Next testimonial">
              <span className="testimonial-nav-icon" aria-hidden="true">&#8594;</span>
            </button>
          </div>
        </div>

        <div className="testimonial-dots" aria-label="Testimonial navigation">
          {testimonialsData.map((item, index) => (
            <button key={item.name} type="button" className={`testimonial-dot ${index === activeDotIndex ? "is-active" : ""}`} onClick={() => transitionTo(index)} aria-label={`Show testimonial ${index + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
