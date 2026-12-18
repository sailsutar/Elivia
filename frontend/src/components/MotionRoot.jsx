/**
 * App-wide motion: Lenis smooth scroll + AOS refresh on route change.
 * Wrap the router tree once (see main.jsx).
 */
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { initLenis, destroyLenis, initAos, refreshAos } from "@/lib/motion-stack";
import "aos/dist/aos.css";
import "lenis/dist/lenis.css";

export function MotionRoot({ children }) {
  const location = useLocation();

  useEffect(() => {
    initLenis();
    initAos();

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      destroyLenis();
      if (!mq.matches) {
        initLenis();
        initAos();
      }
    };
    mq.addEventListener?.("change", onChange);

    return () => {
      mq.removeEventListener?.("change", onChange);
      destroyLenis();
    };
  }, []);

  useEffect(() => {
    // New route: re-scan AOS attributes; scroll near top for page feel
    refreshAos();
    try {
      window.scrollTo({ top: 0, behavior: "instant" in document.documentElement.style ? "instant" : "auto" });
    } catch (_) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  return children;
}

export default MotionRoot;
