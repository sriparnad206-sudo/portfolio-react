import { useCallback, useEffect, useRef, useState } from "react";
import Header from "./components/Header";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectModal from "./components/ProjectModal";
import ResumeModal from "./components/ResumeModal";
import CustomCursor from "./components/CustomCursor";
import { PROJECTS } from "./data/portfolioData";
import {
  usePointerGlow,
  usePrefersReducedMotion,
  useScrollProgressAndSpy,
} from "./hooks/usePortfolioEffects";

const SECTION_IDS = ["about", "skills", "projects", "resume", "contact"];

export default function App() {
  const reducedMotion = usePrefersReducedMotion();
  const { progress, activeId, scrolled } = useScrollProgressAndSpy(SECTION_IDS);
  const pointerGlowRef = usePointerGlow(reducedMotion);
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [theme, setTheme] = useState("paper");
  const toastTimerRef = useRef(null);

  const selectedIndex = selectedProject
    ? PROJECTS.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const handlePrevProject = useCallback(() => {
    if (selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[prevIdx]);
  }, [selectedIndex]);

  const handleNextProject = useCallback(() => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIdx]);
  }, [selectedIndex]);

  useEffect(() => {
    document.documentElement.classList.add("js-enabled");
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "paper" ? "ink" : "paper"));
  }, []);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage("");
    }, 2400);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <div className="atelier-shell">
      <div className="grain-overlay" aria-hidden="true" />
      <div className="ambient-backdrop" aria-hidden="true">
        <span className="ambient-orb ambient-orb--1" />
        <span className="ambient-orb ambient-orb--2" />
      </div>
      <div
        ref={pointerGlowRef}
        className="pointer-aura"
        aria-hidden="true"
      />

      <div
        className="scroll-progress"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />
      <a className="skip-link" href="#about">
        Skip to content
      </a>

      <Header
        activeId={activeId}
        scrolled={scrolled}
        reducedMotion={reducedMotion}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main>
        <About reducedMotion={reducedMotion} />
        <Skills reducedMotion={reducedMotion} />
        <Projects
          onSelectProject={setSelectedProject}
          reducedMotion={reducedMotion}
        />
        <Resume
          reducedMotion={reducedMotion}
          onPreviewResume={() => setResumeOpen(true)}
        />
        <Contact onToast={showToast} reducedMotion={reducedMotion} />
      </main>

      <Footer />

      <button
        type="button"
        className={`back-to-top ${scrolled ? "is-visible" : ""}`}
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        title="Back to top"
      >
        <span className="back-to-top-arrow" aria-hidden="true">
          &uarr;
        </span>
      </button>

      <ProjectModal
        project={selectedProject}
        currentIndex={selectedIndex}
        totalCount={PROJECTS.length}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      <div
        className={`toast ${toastMessage ? "is-shown" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toastMessage}
      </div>

      <CustomCursor reducedMotion={reducedMotion} />
    </div>
  );
}
