import { useRef } from "react";
import { ACHIEVEMENTS, CONTACT, EDUCATION } from "../data/portfolioData";
import {
  getMagneticHandlers,
  getTiltHandlers,
  useReveal,
} from "../hooks/usePortfolioEffects";

export default function Resume({ reducedMotion }) {
  const bannerRef = useRef(null);
  const eduRef = useRef(null);
  const achRef = useRef(null);

  const bannerVisible = useReveal(bannerRef);
  const eduVisible = useReveal(eduRef);
  const achVisible = useReveal(achRef);

  const magnetic = getMagneticHandlers(reducedMotion);
  const tilt = getTiltHandlers(reducedMotion);

  return (
    <section id="resume" className="section">
      <div className="container">
        <div
          ref={bannerRef}
          className={`resume-banner reveal ${bannerVisible ? "is-visible" : ""}`}
          data-reveal="up"
        >
          <div className="resume-info">
            <p className="section-label">04 &mdash; Resume</p>
            <h2>
              Download or view my{" "}
              <span className="serif-italic">full resume</span>
            </h2>
            <p>
              Access my complete resume covering my BCA coursework at Brainware
              University, academic record, graphic design &amp; frontend skills,
              and web projects.
            </p>
            <p className="resume-meta">
              Format: PDF &amp; Original Resume Image &bull; Updated 2026
            </p>
          </div>
          <div className="resume-action">
            <a
              href={CONTACT.resumePdf}
              download="Sriparna_Dutta_Resume.pdf"
              className="btn btn-primary btn-large"
              {...magnetic}
            >
              Download Resume (PDF)
            </a>
            <a
              href={CONTACT.resumeOriginal}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              {...magnetic}
            >
              View Original Resume
            </a>
          </div>
        </div>

        <div className="resume-details-grid">
          <div
            ref={eduRef}
            className={`resume-detail-card reveal stagger-1 ${eduVisible ? "is-visible" : ""}`}
            data-reveal="left"
            {...tilt}
          >
            <h3>Education</h3>
            <ul className="resume-list">
              {EDUCATION.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  {item.detail}
                </li>
              ))}
            </ul>
          </div>

          <div
            ref={achRef}
            className={`resume-detail-card reveal stagger-2 ${achVisible ? "is-visible" : ""}`}
            data-reveal="right"
            {...tilt}
          >
            <h3>Achievements &amp; Activities</h3>
            <ul className="resume-list">
              {ACHIEVEMENTS.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  {item.detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
