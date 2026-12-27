import { useLayoutEffect } from "react";
import AOS from "aos";

export const AOS_CONFIG = Object.freeze({
  once: true,
  duration: 650,
  easing: "ease-out-cubic",
  offset: 80,
  delay: 0,
});

let isScrollRevealInitialized = false;

function clearAosState() {
  document.documentElement.classList.remove("aos-ready", "aos-preload");
  document.body?.removeAttribute("data-aos-easing");
  document.body?.removeAttribute("data-aos-duration");
  document.body?.removeAttribute("data-aos-delay");

  document.querySelectorAll("[data-aos]").forEach((element) => {
    element.classList.remove("aos-init", "aos-animate");
  });
}

export function initScrollReveal() {
  if (isScrollRevealInitialized || typeof window === "undefined") return;
  isScrollRevealInitialized = true;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) return;

  const root = document.documentElement;
  root.classList.add("aos-preload");

  try {
    AOS.init(AOS_CONFIG);
    root.classList.add("aos-ready");

    // Let AOS snap off-screen elements into their hidden state before enabling
    // transitions, so nothing visibly animates out on first load.
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        root.classList.remove("aos-preload");
      });
    });

    let refreshFrame = 0;
    const scheduleRefresh = () => {
      const hasPendingReveal = () =>
        Boolean(
          document.querySelector(
            "[data-aos].aos-init:not(.aos-animate)",
          ),
        );

      if (refreshFrame || !hasPendingReveal()) return;

      refreshFrame = window.requestAnimationFrame(() => {
        refreshFrame = 0;
        if (!hasPendingReveal()) return;
        AOS.refresh();
      });
    };

    document.fonts?.ready.then(scheduleRefresh).catch(() => {});

    if (document.readyState !== "complete") {
      window.addEventListener("load", scheduleRefresh, { once: true });
    }

    if (typeof ResizeObserver === "function") {
      const observer = new ResizeObserver(scheduleRefresh);
      observer.observe(document.body);
    }
  } catch {
    clearAosState();
  }
}

export default function useScrollReveal() {
  useLayoutEffect(() => {
    initScrollReveal();
  }, []);
}
