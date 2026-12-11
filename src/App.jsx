import { useCallback, useEffect, useRef, useState } from "react";
import Header from "./components/Header";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectModal from "./components/ProjectModal";
import {
  usePrefersReducedMotion,
  useScrollProgressAndSpy,
} from "./hooks/usePortfolioEffects";

const SECTION_IDS = ["about", "skills", "projects", "resume", "contact"];

export default function App() {
  const reducedMotion = usePrefersReducedMotion();
  const { progress, activeId } = useScrollProgressAndSpy(SECTION_IDS);
  const [selectedProject, setSelectedProject] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const toastTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.add("js-enabled");
  }, []);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage("");
    }, 2400);
  }, []);

  return (
    <>
      <div
        className="scroll-progress"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />
      <a className="skip-link" href="#about">
        Skip to content
      </a>

      <Header activeId={activeId} reducedMotion={reducedMotion} />

      <main>
        <About />
        <Skills reducedMotion={reducedMotion} />
        <Projects
          onSelectProject={setSelectedProject}
          reducedMotion={reducedMotion}
        />
        <Resume reducedMotion={reducedMotion} />
        <Contact onToast={showToast} reducedMotion={reducedMotion} />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <div
        className={`toast ${toastMessage ? "is-shown" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toastMessage}
      </div>
    </>
  );
}
