import { useEffect, useRef } from "react";
import "./About.css";

export default function About() {
  const section = useRef(null);
  const illustration = useRef(null);

  useEffect(() => {
    const element = section.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (motion.matches || !window.IntersectionObserver) {
      element.dataset.reveal = "static";
      return;
    }

    let active = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        observer.disconnect();
        illustration.current.decode().then(
          () => {
            if (active)
              element.dataset.reveal = motion.matches ? "static" : "playing";
          },
          () => {
            if (active) element.dataset.reveal = "static";
          },
        );
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(element);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, []);

  return (
    <section
      id="about"
      className="shell chapter origin-story"
      aria-labelledby="origin-story-title"
      ref={section}
      data-reveal="pending"
    >
      <figure className="origin-figure">
        <img
          ref={illustration}
          src="/illustrations/about.png"
          alt="Naruto sits beneath a hanging lantern, looking out over the village and Hokage monument at sunset."
          width="1024"
          height="1536"
          loading="lazy"
          decoding="async"
        />
        <figcaption>— THE JOURNEY CONTINUES</figcaption>
      </figure>

      <div className="origin-content">
        <div className="origin-heading">
          <p className="eyebrow">02 / The origin story</p>
          <h2 id="origin-story-title">
            Trust the <em>process.</em>
          </h2>
        </div>

        <div className="origin-biography">
          <p>
            I'm Mohan, a <span className="keyword-highlight">Computer Engineering</span> graduate from Pune, driven by
            curiosity and a desire to build meaningful things. My journey in{" "}
            <span className="keyword-highlight">software development</span> is about exploring new ideas, embracing
            challenges, and learning through experience.
          </p>
          <p>
            From my <span className="keyword-highlight">internship</span> at
            TechLathe IT Solutions to being a <span className="keyword-highlight">Google Student Ambassador</span> and GDG
            On Campus member, every experience has shaped how I learn, build,
            and collaborate.
          </p>
          <p>
            I believe in staying curious, embracing setbacks,
            and trusting the process. There's always something new to learn and
            a better version of myself to work towards.
          </p>
        </div>

        <p className="origin-closing">My journey is far from finished.</p>
      </div>

      <div
        className="stats origin-stats"
        aria-label="Achievements"
        role="group"
      >
        <div>
          <strong>500+</strong>DSA problems solved
        </div>
        <div>
          <strong>2026</strong>Engineering graduate
        </div>
        <div>
          <strong>’25</strong>Google Student Ambassador
        </div>
      </div>
    </section>
  );
}
