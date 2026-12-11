import { useRef, useState } from "react";
import { CONTACT } from "../data/portfolioData";
import {
  getMagneticHandlers,
  getTiltHandlers,
  useReveal,
} from "../hooks/usePortfolioEffects";

export default function Contact({ onToast, reducedMotion }) {
  const [copiedKey, setCopiedKey] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [inquiryType, setInquiryType] = useState("Internship / Junior Role");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const headingRef = useRef(null);
  const c1Ref = useRef(null);
  const c2Ref = useRef(null);
  const c3Ref = useRef(null);
  const formRef = useRef(null);

  const headingVisible = useReveal(headingRef);
  const c1Visible = useReveal(c1Ref);
  const c2Visible = useReveal(c2Ref);
  const c3Visible = useReveal(c3Ref);
  const formVisible = useReveal(formRef);

  const tilt = getTiltHandlers(reducedMotion);
  const magnetic = getMagneticHandlers(reducedMotion);

  const handleCopy = async (key, value) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const temp = document.createElement("textarea");
        temp.value = value;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      setCopiedKey(key);
      onToast(`Copied: ${value}`);
      setTimeout(() => setCopiedKey(""), 1600);
    } catch {
      onToast(`Please copy manually: ${value}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedCompany = company.trim();
    const trimmedMsg = message.trim();

    const subject = encodeURIComponent(
      `[${inquiryType}] Inquiry from ${trimmedName}${trimmedCompany ? ` (${trimmedCompany})` : ""}`
    );
    const body = encodeURIComponent(
      `Hi Sriparna,\n\nName: ${trimmedName}\nCompany: ${trimmedCompany || "N/A"}\nInquiry Type: ${inquiryType}\n\n${trimmedMsg}\n`
    );

    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setStatus("Opening your email app with pre-filled inquiry...");
    onToast("Email inquiry prepared!");
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div
          ref={headingRef}
          className={`section-heading reveal ${headingVisible ? "is-visible" : ""}`}
          data-reveal="up"
        >
          <p className="section-label">05 &mdash; Get in Touch</p>
          <h2>
            Let&apos;s <span className="serif-italic">collaborate</span>
          </h2>
        </div>

        <div className="contact-grid">
          <div
            ref={c1Ref}
            className={`contact-card reveal stagger-1 ${c1Visible ? "is-visible" : ""}`}
            data-reveal="up"
            {...tilt}
          >
            <h3>Email Address</h3>
            <p>For internships, graphic design, or frontend project inquiries.</p>
            <div className="contact-copy-row">
              <a href={`mailto:${CONTACT.email}`} className="contact-value">
                {CONTACT.email}
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy("email", CONTACT.email)}
              >
                {copiedKey === "email" ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

          <div
            ref={c2Ref}
            className={`contact-card reveal stagger-2 ${c2Visible ? "is-visible" : ""}`}
            data-reveal="up"
            {...tilt}
          >
            <h3>Phone Number</h3>
            <p>Reach out directly by phone or message.</p>
            <div className="contact-copy-row">
              <a href={CONTACT.phoneHref} className="contact-value">
                {CONTACT.phoneDisplay}
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy("phone", CONTACT.phoneDisplay)}
              >
                {copiedKey === "phone" ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

          <div
            ref={c3Ref}
            className={`contact-card reveal stagger-3 ${c3Visible ? "is-visible" : ""}`}
            data-reveal="up"
            {...tilt}
          >
            <h3>Location &amp; Profiles</h3>
            <p>{CONTACT.location}</p>
            <div className="social-links">
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <span aria-hidden="true">&middot;</span>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <form
          ref={formRef}
          className={`inquiry-card reveal ${formVisible ? "is-visible" : ""}`}
          data-reveal="up"
          onSubmit={handleSubmit}
        >
          <div className="inquiry-header">
            <h3>Send a Quick Recruiter / Project Inquiry</h3>
            <p>
              Fill out your details below to open a pre-formatted email directly
              to Sriparna.
            </p>
          </div>

          <div className="inquiry-grid">
            <label className="field">
              <span>Your Name</span>
              <input
                type="text"
                required
                placeholder="e.g. Hiring Manager / Recruiter"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label className="field">
              <span>Company / Organization</span>
              <input
                type="text"
                placeholder="e.g. Studio or Tech Company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </label>
            <label className="field">
              <span>Inquiry Type</span>
              <select
                value={inquiryType}
                onChange={(e) => setInquiryType(e.target.value)}
              >
                <option value="Internship / Junior Role">
                  Internship / Junior Role
                </option>
                <option value="Graphic Design (Logo / Poster / Thumbnail)">
                  Graphic Design (Logo / Poster / Thumbnail)
                </option>
                <option value="Frontend Development (HTML / CSS / React)">
                  Frontend Development (HTML / CSS / React)
                </option>
                <option value="Other Collaboration">Other Collaboration</option>
              </select>
            </label>
            <label className="field field--full">
              <span>Message</span>
              <textarea
                rows={3}
                required
                placeholder="Share role details, timeline, or project brief..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </label>
          </div>

          <div className="inquiry-footer">
            <button type="submit" className="btn btn-primary" {...magnetic}>
              Send Inquiry via Email &rarr;
            </button>
            <span className="inquiry-status" role="status" aria-live="polite">
              {status}
            </span>
          </div>
        </form>
      </div>
    </section>
  );
}
