import { useLayoutEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./contact.css";
import done from "../../animation/done.json";
import { useForm, ValidationError } from "@formspree/react";
import { FaPaperPlane, FaWhatsapp } from "react-icons/fa";
import { useMagnetic } from "../../utils/useMagnetic";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

const MapPinIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const MailIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const PhoneIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </svg>
);

gsap.registerPlugin(ScrollTrigger, SplitText);

const Contact = () => {
  const [state, handleSubmit] = useForm("mzbnbzng");
  const root = useRef(null);
  const ctaRef = useRef(null);
  const ctaLabelRef = useRef(null);

  useMagnetic(ctaRef, ctaLabelRef, 8);

  const emailErrors = state.errors?.getFieldErrors?.("email") || [];
  const messageErrors = state.errors?.getFieldErrors?.("message") || [];
  const hasEmailError = emailErrors.length > 0;
  const hasMessageError = messageErrors.length > 0;

  const liveMessage = state.submitting
    ? "Sending message."
    : state.succeeded
      ? "Your message has been sent successfully."
      : state.errors
        ? "Please check the form fields for errors."
        : "";

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const split = SplitText.create(".talk__title", { type: "chars", mask: "chars" });
      gsap.from(split.chars, {
        yPercent: 110,
        rotate: 5,
        stagger: 0.03,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".talk__title", start: "top 85%", once: true },
      });
      gsap.from(".talk__cta", {
        scale: 0.4,
        opacity: 0,
        duration: 0.9,
        ease: "back.out(1.8)",
        scrollTrigger: { trigger: ".talk__title", start: "top 80%", once: true },
      });
      return () => split.revert();
    }, root);
    return () => mm.revert();
  }, []);

  return (
    <section id="contact" className="contact-us" ref={root}>
      <div className="talk">
        <span className="section-label">(04) CONTACT</span>
        <h2 className="talk__title">
          Let&apos;s talk<span className="talk__dot">.</span>
        </h2>
        <a
          ref={ctaRef}
          className="talk__cta"
          href="mailto:ahmedhany.22@hotmail.com"
          aria-label="Email Ahmed"
        >
          <span className="talk__cta-label" ref={ctaLabelRef}>
            <span>Say hello</span>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          </span>
        </a>
      </div>

      <div className="talk__grid">
      <div className="contact-left">
        <p className="sub-title">
          Have a project in mind or want to discuss the latest in tech? Feel
          free to reach out.
        </p>

        {/* Contact Info Details */}
        <div className="contact-details">
          <div className="detail-item">
            <span className="detail-icon">
              <MapPinIcon />
            </span>
            <span>Giza, Egypt (GMT+2, open to remote)</span>
          </div>
          <a href="mailto:ahmedhany.22@hotmail.com" className="detail-item">
            <span className="detail-icon">
              <MailIcon />
            </span>
            <span>ahmedhany.22@hotmail.com</span>
          </a>
          <div className="detail-item">
            <span className="detail-icon">
              <PhoneIcon />
            </span>
            <span>+20 120 546 5494</span>
          </div>
     
          <a
            href="https://wa.me/201205465494"
            target="_blank"
            rel="noreferrer"
            className="detail-item"
          >
            <span className="detail-icon">
              <FaWhatsapp />
            </span>
            <span>WhatsApp</span>
          </a>
        </div>

      </div>

        <form onSubmit={handleSubmit}>
          <div className="flex">
            <label htmlFor="email">Email Address: </label>
            <input
              required
              type="email"
              name="email"
              id="email"
              placeholder="hello@example.com"
              aria-invalid={hasEmailError}
              aria-describedby={hasEmailError ? "email-error" : undefined}
            />
            <ValidationError
              id="email-error"
              prefix="Email"
              field="email"
              errors={state.errors}
            />
          </div>
          <div className="flex" style={{ marginTop: "24px" }}>
            <label htmlFor="message">Your message: </label>
            <textarea
              required
              name="message"
              id="message"
              placeholder="Tell me about your project..."
              aria-invalid={hasMessageError}
              aria-describedby={hasMessageError ? "message-error" : undefined}
            ></textarea>
            <ValidationError
              id="message-error"
              prefix="Message"
              field="message"
              errors={state.errors}
            />
          </div>

          <button
            type="submit"
            disabled={state.submitting}
            className={`submit${state.submitting ? " is-submitting" : ""}${state.succeeded ? " is-succeeded" : ""}`}
            aria-label={
              state.submitting
                ? "Sending message"
                : state.succeeded
                  ? "Message sent"
                  : undefined
            }
          >
            <span className="submit-sweep" aria-hidden="true" />
            {state.succeeded ? (
              <svg
                className="submit-check"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            ) : (
              <span className="submit-label">
                Send Message
                <FaPaperPlane aria-hidden="true" className="submit-icon" />
              </span>
            )}
          </button>

          <span className="sr-only" aria-live="polite">
            {liveMessage}
          </span>

          {state.succeeded && (
            <p
              className="flex success"
              style={{ marginTop: "24px", fontSize: "16px" }}
            >
              <Lottie
                loop={false}
                style={{ height: 77 }}
                animationData={done}
              />
              Your message has been sent successfully ♥
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
