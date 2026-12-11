import { useEffect } from "react";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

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
          <img src={project.image} alt={project.alt} />
        </div>
        <div className="modal-content">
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
              <strong>Role:</strong> {project.role}
            </div>
            <div>
              <strong>Tools &amp; Stack:</strong> {project.tools}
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
