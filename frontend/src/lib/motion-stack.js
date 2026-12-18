/**
 * Motion stack: Lenis + AOS + GSAP.
 * Optimized: single RAF, debounced AOS refresh, reduced-motion safe.
 */
import Lenis from "lenis";
import AOS from "aos";
import gsap from "gsap";

let lenisInstance = null;
let aosReady = false;
let rafId = 0;
let reducedMotion = false;
let aosRefreshTimer = 0;

function readReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function initLenis() {
  if (typeof window === "undefined") return null;
  reducedMotion = readReducedMotion();
  if (reducedMotion) {
    destroyLenis();
    return null;
  }
  if (lenisInstance) return lenisInstance;

  lenisInstance = new Lenis({
    duration: 0.95,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: "vertical",
    gestureOrientation: "vertical",
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.1,
    infinite: false,
    autoResize: true,
  });

  const tick = (time) => {
    lenisInstance?.raf(time);
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);
  document.documentElement.classList.add("lenis");
  return lenisInstance;
}

export function destroyLenis() {
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
  if (lenisInstance) {
    try {
      lenisInstance.destroy();
    } catch (_) {}
    lenisInstance = null;
  }
  if (typeof document !== "undefined") {
    document.documentElement.classList.remove("lenis");
  }
}

export function getLenis() {
  return lenisInstance;
}

export function initAos() {
  if (typeof window === "undefined") return;
  reducedMotion = readReducedMotion();
  if (reducedMotion) {
    aosReady = false;
    return;
  }
  if (aosReady) return;
  AOS.init({
    duration: 520,
    easing: "ease-out-cubic",
    once: true,
    offset: 40,
    delay: 0,
    mirror: false,
    anchorPlacement: "top-bottom",
  });
  aosReady = true;
}

export function refreshAos() {
  if (!aosReady || reducedMotion) return;
  if (aosRefreshTimer) clearTimeout(aosRefreshTimer);
  aosRefreshTimer = setTimeout(() => {
    aosRefreshTimer = 0;
    requestAnimationFrame(() => {
      try {
        AOS.refreshHard();
      } catch (_) {
        try {
          AOS.refresh();
        } catch (__) {}
      }
    });
  }, 40);
}

export function animatePageEnter(el) {
  if (!el || typeof window === "undefined") return;
  if (readReducedMotion()) {
    gsap.set(el, { clearProps: "all", opacity: 1, y: 0 });
    return;
  }
  gsap.killTweensOf(el);
  gsap.fromTo(
    el,
    { opacity: 0, y: 12 },
    { opacity: 1, y: 0, duration: 0.38, ease: "power2.out", overwrite: true }
  );
}

export function animateStaggerChildren(container, childSelector = "[data-gsap-item]") {
  if (!container || typeof window === "undefined") return;
  if (readReducedMotion()) return;
  const items = container.querySelectorAll(childSelector);
  if (!items.length) return;
  gsap.killTweensOf(items);
  gsap.fromTo(
    items,
    { opacity: 0, y: 16, scale: 0.98 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.42,
      stagger: 0.05,
      ease: "power2.out",
      overwrite: true,
    }
  );
}

export function animateLoginCard(el) {
  if (!el || typeof window === "undefined") return;
  if (readReducedMotion()) return;
  gsap.killTweensOf(el);
  gsap.fromTo(
    el,
    { opacity: 0, y: 20, scale: 0.98 },
    { opacity: 1, y: 0, scale: 1, duration: 0.48, ease: "power3.out" }
  );
}

export { gsap, AOS, Lenis };
