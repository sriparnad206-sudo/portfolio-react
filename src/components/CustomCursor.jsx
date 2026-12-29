import { useEffect, useRef, useState } from "react";

export default function CustomCursor({ reducedMotion }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [cursorState, setCursorState] = useState({
    active: false,
    mode: "default", // "default" | "interactive" | "media" | "text"
    pressed: false,
    label: "",
  });

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId;
    let initialized = false;

    const resolveTargetMode = (target) => {
      if (!(target instanceof Element)) return { mode: "default", label: "" };
      if (target.closest("input, textarea")) {
        return { mode: "text", label: "" };
      }
      if (
        target.closest(
          "a, button, [role='button']:not(.project-thumb), select, label.field, .copy-btn"
        )
      ) {
        return { mode: "interactive", label: "" };
      }
      if (target.closest(".project-thumb")) {
        return { mode: "media", label: "VIEW" };
      }
      if (target.closest(".studio-frame, .about-image-wrap")) {
        return { mode: "media", label: "STUDIO" };
      }
      return { mode: "default", label: "" };
    };

    const onMouseMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;

      if (!initialized) {
        initialized = true;
        ringX = targetX;
        ringY = targetY;
        document.documentElement.classList.add("custom-cursor-active");
      }

      const next = resolveTargetMode(e.target);
      setCursorState((prev) => {
        if (
          prev.active &&
          prev.mode === next.mode &&
          prev.label === next.label
        ) {
          return prev;
        }
        return {
          ...prev,
          active: true,
          mode: next.mode,
          label: next.label,
        };
      });
    };

    const onMouseDown = () => {
      setCursorState((prev) => (prev.pressed ? prev : { ...prev, pressed: true }));
    };

    const onMouseUp = () => {
      setCursorState((prev) =>
        prev.pressed ? { ...prev, pressed: false } : prev
      );
    };

    const onMouseLeave = () => {
      initialized = false;
      document.documentElement.classList.remove("custom-cursor-active");
      setCursorState((prev) => ({ ...prev, active: false, pressed: false }));
    };

    const render = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  const classes = [
    "custom-cursor-layer",
    cursorState.active ? "is-active" : "",
    cursorState.pressed ? "is-pressed" : "",
    `is-${cursorState.mode}`,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} aria-hidden="true">
      <div ref={ringRef} className="custom-cursor-ring">
        <span className="custom-cursor-circle">
          <span className="cursor-reticle cursor-reticle--h" />
          <span className="cursor-reticle cursor-reticle--v" />
          {cursorState.label && (
            <span className="custom-cursor-label">{cursorState.label}</span>
          )}
        </span>
      </div>
      <div ref={dotRef} className="custom-cursor-dot">
        <span className="custom-cursor-core" />
      </div>
    </div>
  );
}
