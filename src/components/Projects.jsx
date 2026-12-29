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
    id: "motion",
    label: `Motion Graphics (${PROJECTS.filter((p) => p.category === "motion").length})`,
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

function ProjectCard({
  project,
  index,
  layoutVariant,
  onPreview,
  reducedMotion,
}) {
  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const visible = useReveal(cardRef);
  const tilt = getTiltHandlers(
    reducedMotion,
    layoutVariant === "spotlight" ? -4 : -6
  );

  const thumbClasses = [
    "project-thumb",
    project.isPoster ? "project-thumb--poster" : "",
    project.isLogo ? "project-thumb--logo" : "",
    project.isContain ? "project-thumb--contain" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const cardClasses = [
    "project-card",
    layoutVariant === "spotlight" ? "project-card--spotlight" : "",
    layoutVariant === "wide" ? "project-card--wide" : "",
    `reveal stagger-${(index % 4) + 1}`,
    visible ? "is-visible" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const togglePlay = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <article
      ref={cardRef}
      className={cardClasses}
      style={{ "--card-i": index }}
      data-reveal="zoom"
      {...tilt}
    >
      <div
        className={thumbClasses}
        onClick={() => onPreview(project)}
        role="button"
        tabIndex={0}
        aria-label={`Preview ${project.title}`}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onPreview(project);
          }
        }}
      >
        {project.video ? (
          <video
            ref={videoRef}
            src={project.video}
            aria-label={project.alt}
            autoPlay
            loop
            muted={isMuted}
            playsInline
          />
        ) : (
          <img src={project.image} alt={project.alt} />
        )}
        <span className="project-index-chip" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        {index === 0 && (
          <span className="project-featured-chip" aria-hidden="true">
            Featured
          </span>
        )}
        {project.video && (
          <div className="video-controls-bar">
            <button
              type="button"
              className="video-ctrl-btn"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause reel" : "Play reel"}
            >
              {isPlaying ? "Pause" : "Play"}
            </button>
            <button
              type="button"
              className="video-ctrl-btn"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute reel" : "Mute reel"}
            >
              {isMuted ? "Sound Off" : "Sound On"}
            </button>
          </div>
        )}
        <span className="project-hover-pill" aria-hidden="true">
          Inspect Work &nearr;
        </span>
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
        {(layoutVariant === "spotlight" || layoutVariant === "wide") && (
          <div className="project-inline-specs">
            <div>
              <span>Role</span>
              <strong>{project.role}</strong>
            </div>
            <div>
              <span>Tools</span>
              <strong>{project.tools}</strong>
            </div>
          </div>
        )}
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

  const getLayoutVariant = (idx) => {
    if (activeFilter !== "all") return "standard";
    if (idx === 0) return "spotlight";
    return "standard";
  };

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

        <div className="projects-grid" key={activeFilter}>
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              layoutVariant={getLayoutVariant(idx)}
              onPreview={onSelectProject}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
