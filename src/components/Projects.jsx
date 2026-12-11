import { useRef, useState } from "react";
import { PROJECTS } from "../data/portfolioData";
import { getTiltHandlers, useReveal } from "../hooks/usePortfolioEffects";

const FILTERS = [
  { id: "all", label: `All Work (${PROJECTS.length})` },
  {
    id: "design",
    label: `Graphic Design (${PROJECTS.filter((p) => p.category === "design").length})`,
  },
  {
    id: "frontend",
    label: `Frontend & React (${PROJECTS.filter((p) => p.category === "frontend").length})`,
  },
  {
    id: "fullstack",
    label: `Full-Stack (${PROJECTS.filter((p) => p.category === "fullstack").length})`,
  },
];

function ProjectCard({ project, index, onPreview, reducedMotion }) {
  const cardRef = useRef(null);
  const visible = useReveal(cardRef);
  const tilt = getTiltHandlers(reducedMotion);

  return (
    <article
      ref={cardRef}
      className={`project-card reveal stagger-${(index % 4) + 1} ${visible ? "is-visible" : ""}`}
      data-reveal="zoom"
      {...tilt}
    >
      <div
        className={`project-thumb ${project.isPoster ? "project-thumb--poster" : ""} ${project.isContain ? "project-thumb--contain" : ""}`}
      >
        <img src={project.image} alt={project.alt} />
      </div>
      <div className="project-body">
        <div className="project-meta">
          {project.badges.map((badge) => (
            <span className="badge" key={badge}>
              {badge}
            </span>
          ))}
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-links">
          <a
            href={project.linkHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            {project.linkText}
          </a>
          <button
            type="button"
            className="preview-btn"
            onClick={() => onPreview(project)}
          >
            Quick Preview
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Projects({ onSelectProject, reducedMotion }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const headingRef = useRef(null);
  const headingVisible = useReveal(headingRef);

  const filtered =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <div
          ref={headingRef}
          className={`section-heading section-heading--split reveal ${headingVisible ? "is-visible" : ""}`}
          data-reveal="up"
        >
          <div>
            <p className="section-label">03 &mdash; Selected Work</p>
            <h2>
              Graphic design &amp;{" "}
              <span className="serif-italic">web showcase</span>
            </h2>
          </div>

          <div
            className="project-filters"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === f.id}
                className={`filter-btn ${activeFilter === f.id ? "is-active" : ""}`}
                onClick={() => setActiveFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onPreview={onSelectProject}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
