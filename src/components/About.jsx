import { useEffect, useRef, useState } from "react";
import "./About.css";

const statsDuration = 1800;
const reducedMotion = "(prefers-reduced-motion: reduce)";
const achievements = [
  { start: 0, end: 500, suffix: "+", label: "DSA problems solved" },
  { start: 2000, end: 2026, label: "Engineering graduate" },
  { start: 0, end: 25, prefix: "’", digits: 2, label: "Google Student Ambassador" },
];

function formatAchievement(value, { prefix = "", suffix = "", digits = 1 }) {
  return `${prefix}${String(value).padStart(digits, "0")}${suffix}`;
}

function AboutStats() {
  const row = useRef(null);
  const [progress, setProgress] = useState(() =>
    window.IntersectionObserver && !window.matchMedia(reducedMotion).matches ? 0 : 1
  );

  useEffect(() => {
    const motion = window.matchMedia(reducedMotion);
    if (motion.matches || !window.IntersectionObserver) return;

    let frame;
    let startedAt;

    function tick(now) {
      startedAt ??= now;
      const elapsed = Math.min((now - startedAt) / statsDuration, 1);
      setProgress(1 - (1 - elapsed) ** 3);
      if (elapsed < 1) frame = window.requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      frame = window.requestAnimationFrame(tick);
    });

    function finishForReducedMotion(event) {
      if (!event.matches) return;
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      setProgress(1);
    }

    observer.observe(row.current);
    motion.addEventListener("change", finishForReducedMotion);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      motion.removeEventListener("change", finishForReducedMotion);
    };
  }, []);

  return (
    <div className="stats origin-stats" aria-label="Achievements" role="group" ref={row}>
      {achievements.map((achievement) => {
        const { start, end, label } = achievement;
        const value = start + Math.floor((end - start) * progress);

        return (
          <div key={label}>
            <strong className="origin-stat-value">
              <span className="origin-stat-final">{formatAchievement(end, achievement)}</span>
              <span aria-hidden="true">{formatAchievement(value, achievement)}</span>
            </strong>
            {label}
          </div>
        );
      })}
    </div>
  );
}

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

      <AboutStats />
    </section>
  );
}
