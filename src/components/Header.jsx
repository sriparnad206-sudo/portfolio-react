import { useState } from "react";
import { PROFILE, MARQUEE_ITEMS } from "../data/portfolioData";
import {
  getMagneticHandlers,
  getTiltHandlers,
  useCountUp,
  useTypewriter,
} from "../hooks/usePortfolioEffects";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Capabilities" },
  { id: "projects", label: "Selected Work" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact", isCta: true },
];

export default function Header({
  activeId,
  scrolled,
  reducedMotion,
  theme,
  onToggleTheme,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const typedRole = useTypewriter(PROFILE.roles, reducedMotion);
  const projectCount = useCountUp(4, 0, true, reducedMotion);
  const cgpaValue = useCountUp(7.9, 2, true, reducedMotion);
  const magnetic = getMagneticHandlers(reducedMotion);
  const frameTilt = getTiltHandlers(reducedMotion, -4);

  const marqueeDoubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <>
      <div className={`topbar-wrap ${scrolled ? "is-scrolled" : ""}`}>
        <nav className="navbar container" aria-label="Primary Navigation">
          <a href="#top" className="brand" aria-label="Sriparna Dutta Home">
            <span className="brand-mark" aria-hidden="true">
              {PROFILE.brandMark}
            </span>
            <span className="brand-name">
              {PROFILE.firstName}{" "}
              <span className="serif-italic">{PROFILE.lastName}</span>
            </span>
          </a>

          <ul className={`nav-links ${menuOpen ? "is-open" : ""}`}>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={[
                    item.isCta ? "nav-cta" : "",
                    activeId === item.id ? "active" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-utilities">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === "paper" ? "dark ink" : "light paper"} theme`}
              title={`Switch to ${theme === "paper" ? "Dark Ink" : "Light Paper"} theme`}
            >
              <span className="theme-dot" aria-hidden="true" />
              <span>{theme === "paper" ? "Ink" : "Paper"}</span>
            </button>

            <button
              type="button"
              className="nav-toggle-btn"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </nav>
      </div>

      <header className="site-header" id="top">
        <div className="hero container">
          <div className="hero-content">
            <p className="hero-eyebrow hero-animate delay-1">
              <span className="status-dot" aria-hidden="true" />
              <span>{typedRole}</span>
              <span className="typing-cursor" aria-hidden="true" />
            </p>

            <h1 className="hero-title hero-animate delay-2">
              Hi, I&apos;m {PROFILE.fullName} &mdash;{" "}
              <span className="serif-italic accent-italic">
                Designer &amp; Developer
              </span>
              .
            </h1>

            <p className="hero-tagline hero-animate delay-3">{PROFILE.tagline}</p>

            <div className="hero-actions hero-animate delay-4">
              <a href="#projects" className="btn btn-primary" {...magnetic}>
                <span>Explore Selected Work</span>
                <span className="btn-arrow" aria-hidden="true">
                  &rarr;
                </span>
              </a>
              <a href="#resume" className="btn btn-secondary" {...magnetic}>
                Download Resume
              </a>
            </div>

            <div
              className="hero-highlights hero-animate delay-4"
              aria-label="Quick profile highlights"
            >
              <div className="highlight-card">
                <span className="highlight-number">Design</span>
                <span className="highlight-label">
                  Logos, Posters &amp; Thumbnails in Canva
                </span>
              </div>
              <div className="highlight-card">
                <span className="highlight-number">{projectCount}+</span>
                <span className="highlight-label">
                  Frontend &amp; Full-Stack Web Projects
                </span>
              </div>
              <div className="highlight-card">
                <span className="highlight-number">{cgpaValue}</span>
                <span className="highlight-label">
                  BCA CGPA &bull; Brainware University
                </span>
              </div>
            </div>
          </div>

          <aside
            className="hero-visual-panel hero-animate delay-3"
            aria-label="Creative studio visual showcase"
          >
            <div className="studio-frame" {...frameTilt}>
              <div className="studio-frame-bar">
                <span className="studio-code">FOLIO / 2026</span>
                <span className="studio-pill">
                  <span className="studio-pill-dot" aria-hidden="true" />
                  DESIGN + CODE
                </span>
              </div>
              <div className="studio-media">
                <img
                  src={PROFILE.heroBg}
                  alt="Illustration of a creative designer working on a digital pen display"
                />
                <span className="studio-float-chip" aria-hidden="true">
                  Canva &bull; React &bull; Node.js
                </span>
              </div>
              <div className="studio-frame-footer">
                <div>
                  <span className="studio-meta-label">Base</span>
                  <strong>Kolkata, India</strong>
                </div>
                <div>
                  <span className="studio-meta-label">Focus</span>
                  <strong>Visuals &amp; React UI</strong>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </header>

      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-track">
          {marqueeDoubled.map((item, idx) => (
            <span className="marquee-item" key={`${item}-${idx}`}>
              <span>{item}</span>
              <span className="dot">&#10022;</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
