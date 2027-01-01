"use client";

import { useEffect } from "react";
import gsap from "gsap";

/** The page's single load sequence: fade and rise the hero's `.stagger-in` children once. */
export function useStaggerIn(ref, selector = ".stagger-in", stagger = 0.08) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const targets = root.querySelectorAll(selector);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(targets, { opacity: 1 });
      return;
    }
    const tween = gsap.fromTo(
      targets,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.5, stagger, ease: "power2.out", delay: 0.05 }
    );
    return () => tween.kill();
  }, [ref, selector, stagger]);
}
