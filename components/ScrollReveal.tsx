"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Blocks that fade in as they scroll into view. Nested sections are skipped as
// targets themselves so nothing animates twice; their children are picked up.
const TARGETS = [
  "main > *:not(section)",
  "main section > *:not(section)",
  "footer > *",
].join(", ");

const STAGGER_MS = 90;
const MAX_DELAY_MS = 450;

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let i = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          // Blocks that appear together come in one after another.
          el.style.setProperty("--reveal-delay", `${Math.min(i * STAGGER_MS, MAX_DELAY_MS)}ms`);
          el.classList.add("is-visible");
          observer.unobserve(el);
          i++;
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    const elements = Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter(
      (el) => !el.classList.contains("reveal"),
    );
    for (const el of elements) {
      el.classList.add("reveal");
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      // Leave nothing hidden if the page changes before an element was reached.
      for (const el of elements) el.classList.add("is-visible");
    };
  }, [pathname]);

  return null;
}
