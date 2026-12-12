"use client";

import { useEffect } from "react";

// Keeps the page locked to its grid after load: re-runs the grid pass from
// gridsnap-script.ts (which already ran before first paint) on resize, late
// font loads and content changes.

declare global {
  interface Window {
    __gridSnap?: () => void;
  }
}

function snap() {
  window.__gridSnap?.();
}

export default function GridSnap() {
  useEffect(() => {
    let t: ReturnType<typeof setTimeout> | undefined;
    const later = () => {
      clearTimeout(t);
      t = setTimeout(snap, 60);
    };

    document.fonts?.ready.then(snap);
    window.addEventListener("resize", later);
    // some browsers and embedded views skip resize events; watch the box too
    let size = "";
    const ro = new ResizeObserver(() => {
      const now = `${document.documentElement.clientWidth}x${window.innerHeight}`;
      if (now !== size) {
        size = now;
        later();
      }
    });
    ro.observe(document.documentElement);
    window.addEventListener("load", snap);

    const mo = new MutationObserver(later);
    const main = document.querySelector("main");
    if (main) mo.observe(main, { childList: true, subtree: true, characterData: true });

    return () => {
      ro.disconnect();
      clearTimeout(t);
      window.removeEventListener("resize", later);
      window.removeEventListener("load", snap);
      mo.disconnect();
    };
  }, []);

  return null;
}
