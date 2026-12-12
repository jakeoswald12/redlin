"use client";

import { useEffect } from "react";

// Keeps the page locked to its grid.
// 1. Splits the real viewport width (scrollbar excluded) into a whole number
//    of square cells and publishes the size as --c, so the background grid,
//    rails and every layout column land on exact cell lines.
// 2. Rounds every .snap box up to a whole number of cells tall and every
//    .snap-w box up to a whole number of cells wide, deepest boxes first,
//    so nothing ends between grid lines.
// 3. Publishes --panel, the screen height under the header in whole cells,
//    which sizes the full-screen section panels, and centers each panel's
//    content vertically by whole cells.
// Column counts must match the media queries in globals.css.

// Must match the "Panels" media query in globals.css.
const PANEL_MEDIA = "(min-width: 1200px) and (min-height: 640px)";

function columns() {
  if (window.matchMedia("(min-width: 1200px)").matches) return 36;
  if (window.matchMedia("(min-width: 760px)").matches) return 20;
  if (window.matchMedia("(min-width: 480px)").matches) return 16;
  return 10;
}

function snap() {
  const root = document.documentElement;
  const c = root.clientWidth / columns();
  root.style.setProperty("--c", `${c}px`);
  // a panel is the screen height under the header, in whole cells
  const panel = Math.max(1, Math.floor((window.innerHeight - c) / c + 0.001)) * c;
  root.style.setProperty("--panel", `${panel}px`);
  // the last panel also takes the fraction of a cell left under the screen,
  // so at the end of the page its top still meets the header exactly
  root.style.setProperty("--tail", `${Math.max(0, window.innerHeight - c - panel)}px`);

  const panels = Array.from(document.querySelectorAll<HTMLElement>("main > section.panel"));
  panels.forEach((el) => (el.style.paddingTop = ""));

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

  // Center each panel's content in whole cells, so it still sits on the grid.
  if (window.matchMedia(PANEL_MEDIA).matches) {
    for (const el of panels) {
      if (el.classList.contains("last")) continue;
      const st = getComputedStyle(el);
      let used = parseFloat(st.paddingTop) + parseFloat(st.paddingBottom);
      for (const ch of Array.from(el.children) as HTMLElement[]) {
        used += ch.getBoundingClientRect().height + parseFloat(getComputedStyle(ch).marginTop);
      }
      const spare = Math.floor((panel - used) / c + 0.01);
      if (spare >= 2) el.style.paddingTop = `${parseFloat(st.paddingTop) + Math.floor(spare / 2) * c}px`;
    }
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
