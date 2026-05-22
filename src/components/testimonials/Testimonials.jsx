import "./testimonials.css";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const testimonialsData = [
  {
    name: "Skola Platform",
    role: "LMS - Enterprise Client via Natlix",
    content:
      "Ahmed built our LMS with real care. the system feels stable scalable and easy to grow."
  },
  {
    name: "Dr. Ahmed Marzouk",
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
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTestimonial = testimonialsData[activeIndex];

  const handlePrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? testimonialsData.length - 1 : current - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((current) =>
      current === testimonialsData.length - 1 ? 0 : current + 1
    );
  };

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="testimonials-header">
        <span className="section-label">-- TESTIMONIALS</span>
        <h2 className="section-title">What Clients Say</h2>
      </div>

      <div className="testimonials-slider">
        <div className="testimonials-controls">
          <button
            type="button"
            className="testimonial-nav"
            onClick={handlePrevious}
            aria-label="Previous testimonial"
          >
            <span className="testimonial-nav-icon" aria-hidden="true">
              &#8592;
            </span>
          </button>
          <button
            type="button"
            className="testimonial-nav"
            onClick={handleNext}
            aria-label="Next testimonial"
          >
            <span className="testimonial-nav-icon" aria-hidden="true">
              &#8594;
            </span>
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTestimonial.name}
            className="testimonial-card"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div className="quote-icon">"</div>
            <p className="testimonial-content">{activeTestimonial.content}</p>
            <div className="testimonial-footer">
              <div className="testimonial-info">
                <h4 className="testimonial-name">{activeTestimonial.name}</h4>
                <span className="testimonial-role">{activeTestimonial.role}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="testimonial-dots" aria-label="Testimonial navigation">
          {testimonialsData.map((item, index) => (
            <button
              key={item.name}
              type="button"
              className={`testimonial-dot ${
                index === activeIndex ? "is-active" : ""
              }`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
