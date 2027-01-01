"use client";

import { useEffect } from "react";

export function FocusRingCleanup() {
  useEffect(() => {
    let clickedByMouse = false;

    function handleMouseDown() {
      clickedByMouse = true;
    }

    function handleKeyDown() {
      clickedByMouse = false;
    }

    function handleMouseMove() {
      if (!clickedByMouse) return;
      const active = document.activeElement;
      if (
        active instanceof HTMLElement &&
        (active.tagName === "BUTTON" ||
          active.tagName === "A" ||
          active.getAttribute("role") === "button")
      ) {
        active.blur();
      }
      clickedByMouse = false;
    }

    window.addEventListener("mousedown", handleMouseDown, true);
    window.addEventListener("keydown", handleKeyDown, true);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousedown", handleMouseDown, true);
      window.removeEventListener("keydown", handleKeyDown, true);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return null;
}
