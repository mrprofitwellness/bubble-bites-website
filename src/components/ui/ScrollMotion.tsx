"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Brings things in as they scroll into view. Mark an element with data-reveal
 * ("rise", "pop", "fan" or "melt"), or a list with data-reveal-each to bring its items in one by one.
 * Everything is visible without JavaScript, and nothing moves for people who ask for less motion.
 */
export default function ScrollMotion() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = [...document.querySelectorAll<HTMLElement>("[data-reveal], [data-reveal-each] > *")]
      // Leave alone whatever the visitor can already see
      .filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting || e.boundingClientRect.bottom < 0)
          .forEach((e, i) => {
            const el = e.target as HTMLElement;
            el.style.setProperty("--wait", `${i * 90}ms`);
            el.dataset.motion = "in";
            observer.unobserve(el);
          });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );
    targets.forEach((el) => {
      el.dataset.motion = "wait";
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      targets.forEach((el) => delete el.dataset.motion);
    };
  }, [path]);

  return null;
}
