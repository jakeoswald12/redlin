"use client";

import { useEffect } from "react";

// Keeps the page locked to its grid.
// 1. Splits the real viewport width (scrollbar excluded) into a whole number
//    of square cells and publishes the size as --c, so the background grid,
//    rails and every layout column land on exact cell lines.
// 2. Rounds every .snap box up to a whole number of cells tall and every
//    .snap-w box up to a whole number of cells wide, deepest boxes first,
//    so nothing ends between grid lines.
// Column counts must match the media queries in globals.css.

function columns() {
  if (window.matchMedia("(min-width: 1200px)").matches) return 28;
  if (window.matchMedia("(min-width: 760px)").matches) return 16;
  if (window.matchMedia("(min-width: 480px)").matches) return 12;
  return 8;
}

function snap() {
  const root = document.documentElement;
  const c = root.clientWidth / columns();
  root.style.setProperty("--c", `${c}px`);

  const tall = Array.from(document.querySelectorAll<HTMLElement>(".snap"));
  const wide = Array.from(document.querySelectorAll<HTMLElement>(".snap-w"));
  tall.forEach((el) => (el.style.minHeight = ""));
  wide.forEach((el) => (el.style.minWidth = ""));

  for (const el of wide) {
    const w = el.getBoundingClientRect().width;
    if (w > 0) el.style.minWidth = `${Math.max(1, Math.ceil(w / c - 0.01)) * c}px`;
  }
  // reverse document order: children are rounded before their parents
  for (let i = tall.length - 1; i >= 0; i--) {
    const el = tall[i];
    const h = el.getBoundingClientRect().height;
    if (h > 0) el.style.minHeight = `${Math.max(1, Math.ceil(h / c - 0.01)) * c}px`;
  }
}

export default function GridSnap() {
  useEffect(() => {
    let t: ReturnType<typeof setTimeout> | undefined;
    const later = () => {
      clearTimeout(t);
      t = setTimeout(snap, 60);
    };

    snap();
    document.fonts?.ready.then(snap);
    window.addEventListener("resize", later);
    window.addEventListener("load", snap);

    const mo = new MutationObserver(later);
    const main = document.querySelector("main");
    if (main) mo.observe(main, { childList: true, subtree: true, characterData: true });

    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", later);
      window.removeEventListener("load", snap);
      mo.disconnect();
    };
  }, []);

  return null;
}
