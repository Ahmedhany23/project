import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { featuredProjects } from "../../data/featuredProjects";
import "./creative.css";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Horizontal scroll: the section pins to the screen and you scroll
// sideways through the projects. On phones and with reduced motion it
// is a normal vertical list (pure CSS, see creative.css).
const Work = () => {
  const root = useRef(null);
  const pin = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const splits = [];
      const getDistance = () => track.current.scrollWidth - window.innerWidth;

      const tween = gsap.to(track.current, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin.current,
          pin: true,
          scrub: true,
          start: "top top",
          end: () => "+=" + getDistance(),
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });

      // Each panel: layered depth parallax across media frame, index number,
      // and details while keeping the contained screenshot crisp and uncropped.
      gsap.utils.toArray(".work__item").forEach((panel) => {
        const media = panel.querySelector(".work__media");
        const num = panel.querySelector(".work__num");
        const meta = panel.querySelector(".work__meta");
        const title = panel.querySelector(".work__name");
        gsap.fromTo(
          media,
          { y: 28 },
          {
            y: -28,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        );
        gsap.fromTo(
          num,
          { x: -45, y: -18 },
          {
            x: 45,
            y: 18,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        );
        gsap.fromTo(
          meta,
          { x: 24 },
          {
            x: -24,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        );
        const split = SplitText.create(title, { type: "chars", mask: "chars" });
        splits.push(split);
        gsap.from(split.chars, {
          yPercent: 110,
          rotate: 6,
          stagger: 0.025,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: panel,
            containerAnimation: tween,
            start: "left 75%",
            toggleActions: "play none none reverse",
          },
        });
        gsap.from(meta, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: panel,
            containerAnimation: tween,
            start: "left 65%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // Giant intro word slides the other way
      gsap.to(".work__intro h2", {
        x: 160,
        ease: "none",
        scrollTrigger: {
          trigger: pin.current,
          start: "top top",
          end: () => "+=" + getDistance() * 0.5,
          scrub: true,
        },
      });

      return () => splits.forEach((s) => s.revert());
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="work" id="work" ref={root}>
      <div className="work__pin" ref={pin}>
        <div className="work__bar" aria-hidden="true">
          <i ref={bar} />
        </div>
        <div className="work__track" ref={track}>
          <div className="work__panel work__intro">
            <span className="section-label">-- SELECTED WORK</span>
            <h2>
              Things I
              <br />
              <em>built</em> lately
            </h2>
            <p className="work__hint">
              Scroll <span aria-hidden="true">&rarr;</span>
            </p>
          </div>

          {featuredProjects.map((p, i) => (
            <a
              className="work__panel work__item"
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${p.name}, open live site`}
            >
              <span className="work__num" aria-hidden="true">
                0{i + 1}
              </span>
              <div className="work__media">
                <img
                  src={p.img}
                  alt={`${p.name} website`}
                  width={p.width}
                  height={p.height}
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
              </div>
              <div className="work__meta">
                <h3 className="work__name">{p.name}</h3>
                <p className="work__type">
                  {p.type}{p.year ? ` / ${p.year}` : ""}
                </p>
                <p className="work__text">{p.text}</p>
                <ul className="work__stack">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <span className="work__visit">Visit site &#8599;</span>
              </div>
            </a>
          ))}

          <div className="work__panel work__end">
            <h3>
              More <em>below</em>
            </h3>
            <p>Smaller projects and experiments, just keep scrolling.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
