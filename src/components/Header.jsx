import { useEffect, useRef, useState } from "react";
import { PROFILE, MARQUEE_ITEMS } from "../data/portfolioData";
import {
  getMagneticHandlers,
  useCountUp,
  useTypewriter,
} from "../hooks/usePortfolioEffects";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Capabilities" },
  { id: "projects", label: "Selected Work" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact", isCta: true },
];

export default function Header({ activeId, reducedMotion }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const canvasRef = useRef(null);
  const headerRef = useRef(null);

  const typedRole = useTypewriter(PROFILE.roles, reducedMotion);
  const projectCount = useCountUp(4, 0, true, reducedMotion);
  const cgpaValue = useCountUp(7.9, 2, true, reducedMotion);
  const magnetic = getMagneticHandlers(reducedMotion);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    const header = headerRef.current;
    if (!canvas || !canvas.getContext) return;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let mouseX = -999;
    let mouseY = -999;
    let rafId;

    const resize = () => {
      const parent = canvas.parentElement;
      width = canvas.width = parent ? parent.offsetWidth : window.innerWidth;
      height = canvas.height = parent ? parent.offsetHeight : 600;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e) => {
      if (!header) return;
      const rect = header.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouseX = -999;
      mouseY = -999;
    };

    if (header) {
      header.addEventListener("mousemove", onMove);
      header.addEventListener("mouseleave", onLeave);
    }

    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 0.9,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -Math.random() * 0.45 - 0.15,
      alpha: Math.random() * 0.55 + 0.2,
      red: Math.random() > 0.3,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 110) {
          const force = (110 - dist) / 110;
          p.x += (dx / dist) * force * 1.4;
          p.y += (dy / dist) * force * 1.4;
        }

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.red
          ? `rgba(225, 29, 72, ${p.alpha})`
          : `rgba(251, 113, 133, ${p.alpha * 0.85})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const linkDist = Math.hypot(p.x - q.x, p.y - q.y);
          if (linkDist < 105) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(225, 29, 72, ${(1 - linkDist / 105) * 0.14})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      if (header) {
        header.removeEventListener("mousemove", onMove);
        header.removeEventListener("mouseleave", onLeave);
      }
    };
  }, [reducedMotion]);

  const marqueeDoubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <>
      <header className="site-header" id="top" ref={headerRef}>
        <nav className="navbar container" aria-label="Primary Navigation">
          <a href="#top" className="brand" aria-label="Sriparna Dutta Home">
            <span className="brand-mark" aria-hidden="true">
              {PROFILE.brandMark}
            </span>
            <span className="brand-name">
              {PROFILE.firstName}{" "}
              <span className="serif-italic">{PROFILE.lastName}</span>
            </span>
          </a>

          <button
            type="button"
            className="nav-toggle-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <ul className={`nav-links ${menuOpen ? "is-open" : ""}`}>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={[
                    item.isCta ? "nav-cta" : "",
                    activeId === item.id ? "active" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hero-bg-shapes" aria-hidden="true">
          <div
            className="hero-bg-photo"
            style={{ backgroundImage: `url("${PROFILE.heroBg}")` }}
          />
          <div className="hero-bg-scrim" />
          <canvas ref={canvasRef} className="hero-particles" />
          <span className="bg-orb orb-1" />
          <span className="bg-orb orb-2" />
          <span className="bg-orb orb-3" />
          <span className="bg-grid" />
        </div>

        <div className="hero container">
          <div className="hero-content">
            <p className="hero-eyebrow hero-animate delay-1">
              <span className="status-dot" aria-hidden="true" />
              <span>{typedRole}</span>
              <span className="typing-cursor" aria-hidden="true" />
            </p>
            <h1 className="hero-title hero-animate delay-2">
              Hi, I&apos;m {PROFILE.fullName} &mdash; designing{" "}
              <span className="serif-italic gradient-text">
                logos, posters, thumbnails
              </span>{" "}
              &amp; websites.
            </h1>
            <p className="hero-tagline hero-animate delay-3">{PROFILE.tagline}</p>
            <div className="hero-actions hero-animate delay-4">
              <a href="#projects" className="btn btn-primary" {...magnetic}>
                Explore Selected Work
              </a>
              <a href="#resume" className="btn btn-secondary" {...magnetic}>
                Download Resume
              </a>
            </div>
          </div>

          <div
            className="hero-highlights hero-animate delay-3"
            aria-label="Quick profile highlights"
          >
            <div className="highlight-card">
              <span className="highlight-number">Design</span>
              <span className="highlight-label">
                Logos, Posters &amp; Thumbnails in Canva
              </span>
            </div>
            <div className="highlight-card">
              <span className="highlight-number">{projectCount}+</span>
              <span className="highlight-label">
                Frontend &amp; Full-Stack Web Projects
              </span>
            </div>
            <div className="highlight-card">
              <span className="highlight-number">{cgpaValue}</span>
              <span className="highlight-label">
                BCA CGPA &bull; Brainware University
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-track">
          {marqueeDoubled.map((item, idx) => (
            <span className="marquee-item" key={`${item}-${idx}`}>
              <span>{item}</span>
              <span className="dot">/</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
