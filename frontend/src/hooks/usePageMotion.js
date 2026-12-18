import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { animatePageEnter, refreshAos } from "@/lib/motion-stack";

/**
 * Attach to portal <main> (or any page root) for GSAP enter + AOS refresh.
 */
export function usePageMotion() {
  const ref = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    animatePageEnter(ref.current);
    refreshAos();
  }, [pathname]);

  return ref;
}
