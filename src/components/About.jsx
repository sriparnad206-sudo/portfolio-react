import { useRef } from "react";
import { PROFILE, VALUE_PILLARS } from "../data/portfolioData";
import { useReveal } from "../hooks/usePortfolioEffects";

export default function About() {
  const headingRef = useRef(null);
  const frameRef = useRef(null);
  const contentRef = useRef(null);
  const stripRef = useRef(null);

  const headingVisible = useReveal(headingRef);
  const frameVisible = useReveal(frameRef);
  const contentVisible = useReveal(contentRef);
  const stripVisible = useReveal(stripRef);

  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div
          ref={headingRef}
          className={`section-heading reveal ${headingVisible ? "is-visible" : ""}`}
          data-reveal="up"
        >
          <p className="section-label">01 &mdash; About Me</p>
          <h2>
            Where <span className="serif-italic">graphic design</span> meets
            frontend development
          </h2>
        </div>

        <div className="about-grid">
          <div
            ref={frameRef}
            className={`about-image-frame reveal ${frameVisible ? "is-visible" : ""}`}
            data-reveal="left"
          >
            <div className="about-halo" aria-hidden="true" />
            <div className="about-image-wrap">
              <img
                src={PROFILE.portrait}
                alt={`Portrait of ${PROFILE.fullName}`}
                className="about-image"
                width="480"
                height="600"
              />
            </div>
            <div className="about-badge">Graphic Design &amp; Frontend Dev</div>
          </div>

          <div
            ref={contentRef}
            className={`about-content reveal ${contentVisible ? "is-visible" : ""}`}
            data-reveal="right"
          >
            <p className="about-lead">{PROFILE.aboutLead}</p>
            {PROFILE.aboutBio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}

            <ul className="about-details">
              {PROFILE.aboutDetails.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}:</strong> {item.value}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          ref={stripRef}
          className={`value-strip reveal ${stripVisible ? "is-visible" : ""}`}
          data-reveal="up"
          aria-label="Recruiter highlights"
        >
          {VALUE_PILLARS.map((item) => (
            <div className="value-item" key={item.title}>
              <span className="value-tag">{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
