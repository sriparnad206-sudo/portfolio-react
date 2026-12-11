import { PROFILE } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <strong>{PROFILE.fullName}</strong>
          <p>
            &copy; 2026 {PROFILE.fullName}. All rights reserved. Built with
            React &amp; CSS.
          </p>
        </div>
        <nav className="footer-links" aria-label="Footer Navigation">
          <a href="#about">About</a>
          <a href="#skills">Capabilities</a>
          <a href="#projects">Selected Work</a>
          <a href="#resume">Resume</a>
          <a href="#contact">Contact</a>
          <a href="#top">Back to Top &uarr;</a>
        </nav>
      </div>
    </footer>
  );
}
