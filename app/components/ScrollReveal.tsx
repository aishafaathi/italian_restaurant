"use client";

import { useEffect } from "react";

export function ScrollReveal() {
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );

      revealElements.forEach((element) => observer.observe(element));
      return () => observer.disconnect();
    }

    revealElements.forEach((element) => element.classList.add("visible"));
  }, []);

  return null;
}
