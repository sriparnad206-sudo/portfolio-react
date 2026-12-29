import { useEffect, useRef, useState } from "react";

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export function useScrollProgressAndSpy(sectionIds) {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(
        docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0
      );
      setScrolled(scrollTop > 80);

      const marker = scrollTop + window.innerHeight * 0.32;
      let current = "";
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) current = id;
      });
      setActiveId(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [sectionIds]);

  return { progress, activeId, scrolled };
}

export function usePointerGlow(reducedMotion) {
  const glowRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const el = glowRef.current;
    if (!el) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.3;
    let curX = targetX;
    let curY = targetY;
    let rafId;
    let visible = false;

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        el.style.opacity = "1";
      }
    };

    const onLeave = () => {
      visible = false;
      el.style.opacity = "0";
    };

    const loop = () => {
      curX += (targetX - curX) * 0.12;
      curY += (targetY - curY) * 0.12;
      el.style.transform = `translate3d(${curX - 210}px, ${curY - 210}px, 0)`;
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reducedMotion]);

  return glowRef;
}

export function useTypewriter(phrases, reducedMotion) {
  const [text, setText] = useState(phrases[0] || "");

  useEffect(() => {
    if (reducedMotion || phrases.length === 0) {
      setText(phrases[0] || "");
      return;
    }

    let roleIdx = 0;
    let charIdx = phrases[0].length;
    let deleting = true;
    let timer;

    const tick = () => {
      const current = phrases[roleIdx];
      if (!deleting) {
        if (charIdx < current.length) {
          charIdx++;
          setText(current.slice(0, charIdx));
          timer = setTimeout(tick, 52);
        } else {
          deleting = true;
          timer = setTimeout(tick, 2000);
        }
      } else if (charIdx > 0) {
        charIdx--;
        setText(current.slice(0, charIdx));
        timer = setTimeout(tick, 26);
      } else {
        deleting = false;
        roleIdx = (roleIdx + 1) % phrases.length;
        timer = setTimeout(tick, 320);
      }
    };

    timer = setTimeout(tick, 2200);
    return () => clearTimeout(timer);
  }, [phrases, reducedMotion]);

  return text;
}

export function useReveal(ref) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.02 && rect.bottom > 0) {
      setVisible(true);
      return;
    }

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisible(true);
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
      );
      io.observe(el);

      const fallback = setTimeout(() => setVisible(true), 1800);
      return () => {
        io.disconnect();
        clearTimeout(fallback);
      };
    }

    setVisible(true);
  }, [ref]);

  return visible;
}

export function useCountUp(
  target,
  decimals = 0,
  active = true,
  reducedMotion = false
) {
  const [display, setDisplay] = useState(() =>
    reducedMotion ? target.toFixed(decimals) : (0).toFixed(decimals)
  );
  const completedRef = useRef(false);

  useEffect(() => {
    if (!active) return;

    if (reducedMotion || completedRef.current) {
      setDisplay(target.toFixed(decimals));
      return;
    }

    const duration = 1200;
    const start = performance.now();
    let rafId;

    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay((target * eased).toFixed(decimals));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        completedRef.current = true;
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, target, decimals, reducedMotion]);

  return display;
}

export function getTiltHandlers(reducedMotion, lift = -6) {
  if (reducedMotion) return {};
  return {
    onMouseMove: (e) => {
      const card = e.currentTarget;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = (y / rect.height - 0.5) * -5.5;
      const ry = (x / rect.width - 0.5) * 5.5;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      card.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(${lift}px)`;
    },
    onMouseLeave: (e) => {
      e.currentTarget.style.transform = "";
    },
  };
}

export function getMagneticHandlers(reducedMotion) {
  if (reducedMotion) return {};
  return {
    onMouseMove: (e) => {
      const btn = e.currentTarget;
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.2;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.24;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    },
    onMouseLeave: (e) => {
      e.currentTarget.style.transform = "";
    },
  };
}
