import { useEffect } from "react";
import { CONTACT } from "../data/portfolioData";

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-dialog resume-modal-dialog">
        <div className="resume-modal-header">
          <div>
            <span className="resume-modal-eyebrow">PDF DOSSIER &bull; 2026</span>
            <h3 id="resume-modal-title">Sriparna Dutta &mdash; Resume</h3>
          </div>
          <div className="resume-modal-actions">
            <a
              href={CONTACT.resumePdf}
              download="Sriparna_Dutta_Resume.pdf"
              className="btn btn-primary"
            >
              Download PDF
            </a>
            <a
              href={CONTACT.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              Open Tab &nearr;
            </a>
            <button
              type="button"
              className="modal-close resume-modal-close"
              aria-label="Close resume preview"
              onClick={onClose}
            >
              &times;
            </button>
          </div>
        </div>
        <div className="resume-modal-frame-wrap">
          <iframe
            src={CONTACT.resumePdf}
            title="Sriparna Dutta Resume PDF Preview"
            className="resume-modal-iframe"
          />
        </div>
      </div>
    </div>
  );
}
