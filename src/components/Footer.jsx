import { CONTACT, PROFILE } from "../data/portfolioData";
import {
  GitHubIcon,
  LeetCodeIcon,
  LinkedInIcon,
  PinterestIcon,
} from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-signature">
            <span className="brand-mark" aria-hidden="true">
              {PROFILE.brandMark}
            </span>
            <strong>{PROFILE.fullName}</strong>
          </div>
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
          <a
            href={CONTACT.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
          >
            <GitHubIcon size={14} />
            <span>GitHub</span>
          </a>
          <a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
          >
            <LinkedInIcon size={14} />
            <span>LinkedIn</span>
          </a>
          <a
            href={CONTACT.pinterest}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
          >
            <PinterestIcon size={14} />
            <span>Pinterest</span>
          </a>
          <a
            href={CONTACT.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
          >
            <LeetCodeIcon size={14} />
            <span>LeetCode</span>
          </a>
          <a href="#top" className="footer-top-link">
            Back to Top &uarr;
          </a>
        </nav>
      </div>
    </footer>
  );
}
