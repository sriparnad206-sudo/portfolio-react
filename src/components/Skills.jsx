import { useRef } from "react";
import { SKILLS } from "../data/portfolioData";
import {
  getTiltHandlers,
  useCountUp,
  useReveal,
} from "../hooks/usePortfolioEffects";

function SkillCard({ skill, index, reducedMotion }) {
  const cardRef = useRef(null);
  const visible = useReveal(cardRef);
  const count = useCountUp(skill.level, 0, visible, reducedMotion);
  const tilt = getTiltHandlers(reducedMotion);

  return (
    <article
      ref={cardRef}
      className={`skill-card reveal stagger-${index + 1} ${visible ? "is-visible" : ""}`}
      data-reveal="up"
      {...tilt}
    >
      <div className="skill-card-head">
        <div className="skill-icon" aria-hidden="true">
          {skill.num}
        </div>
        <span className="skill-percent" aria-hidden="true">
          {count}%
        </span>
      </div>

      <h3>{skill.title}</h3>
      <p>{skill.description}</p>

      <div className="skill-meter" aria-hidden="true">
        <div className="skill-meter-label">
          <span>{skill.meterLabel}</span>
        </div>
        <div className="skill-meter-track">
          <span
            className="skill-meter-fill"
            style={{ "--level": `${skill.level}%` }}
          />
        </div>
      </div>

      <ul className="skill-tags">
        {skill.tags.map((tag, tagIdx) => (
          <li key={tag} style={{ "--tag-i": tagIdx }}>
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Skills({ reducedMotion }) {
  const headingRef = useRef(null);
  const headingVisible = useReveal(headingRef);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div
          ref={headingRef}
          className={`section-heading section-heading--split reveal ${headingVisible ? "is-visible" : ""}`}
          data-reveal="up"
        >
          <div>
            <p className="section-label">02 &mdash; Capabilities</p>
            <h2>
              Design disciplines &amp;{" "}
              <span className="serif-italic">technical craft</span>
            </h2>
          </div>
          <p className="section-aside">
            A balanced creative-engineering workflow bridging visual storytelling
            and responsive frontend code.
          </p>
        </div>

        <div className="skills-grid">
          {SKILLS.map((skill, idx) => (
            <SkillCard
              key={skill.num}
              skill={skill}
              index={idx}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
