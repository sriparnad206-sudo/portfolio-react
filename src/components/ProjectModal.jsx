import { useEffect } from "react";

export default function ProjectModal({
  project,
  currentIndex,
  totalCount,
  onPrev,
  onNext,
  onClose,
}) {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev?.();
      if (e.key === "ArrowRight") onNext?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      id="project-modal"
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-dialog">
        <button
          type="button"
          className="modal-close"
          aria-label="Close preview"
          onClick={onClose}
        >
          &times;
        </button>
        <div className="modal-media">
          {project.video ? (
            <video
              key={project.video}
              src={project.video}
              aria-label={project.alt}
              controls
              autoPlay
              loop
              playsInline
            />
          ) : (
            <img src={project.image} alt={project.alt} />
          )}
        </div>
        <div className="modal-content">
          <div className="modal-topbar">
            <span className="modal-counter">
              {String(currentIndex + 1).padStart(2, "0")} /{" "}
              {String(totalCount).padStart(2, "0")}
            </span>
            <div className="modal-nav-group">
              <button
                type="button"
                className="modal-nav-btn"
                onClick={onPrev}
                aria-label="Previous project"
                title="Previous (Left Arrow)"
              >
                &larr; Prev
              </button>
              <button
                type="button"
                className="modal-nav-btn"
                onClick={onNext}
                aria-label="Next project"
                title="Next (Right Arrow)"
              >
                Next &rarr;
              </button>
            </div>
          </div>

          <div className="project-meta">
            {project.badges.map((badge) => (
              <span className="badge" key={badge}>
                {badge}
              </span>
            ))}
          </div>
          <h3 id="modal-title">{project.title}</h3>
          <p>{project.description}</p>
          <div className="modal-specs">
            <div>
              <strong>Role</strong>
              <span>{project.role}</span>
            </div>
            <div>
              <strong>Tools &amp; Stack</strong>
              <span>{project.tools}</span>
            </div>
          </div>
          <div className="modal-actions">
            <a
              href={project.linkHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              {project.linkText}
            </a>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
