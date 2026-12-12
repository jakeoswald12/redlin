"use client";

import { useEffect } from "react";

/**
 * Keyboard paging between the full-screen section panels, as on Build
 * Ventures: arrow keys, Page Up/Down and j/k glide one panel at a time. A
 * panel taller than the screen is read through before the next panel. The
 * snapping itself is CSS (globals.css, "Panels").
 */
const PANELS = "main > section.panel";

export default function SnapPager() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (/input|textarea|select|button|summary/i.test(t.tagName) || t.isContentEditable)) return;
      const k = e.key;
      const dir =
        k === "ArrowDown" || k === "PageDown" || k === "j" ? 1 : k === "ArrowUp" || k === "PageUp" || k === "k" ? -1 : 0;
      if (!dir) return;
      const panels = Array.from(document.querySelectorAll<HTMLElement>(PANELS));
      if (!panels.length) return;
      const head = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--c")) || 0;
      const vh = window.innerHeight - head;
      const y = window.scrollY + head;
      let i = 0;
      panels.forEach((p, j) => {
        if (p.offsetTop <= y + 8) i = j;
      });
      const cur = panels[i];
      const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
      // Inside a long panel, scroll it a screen at a time until its edge.
      if (cur.offsetHeight > vh + 8) {
        const top = cur.offsetTop;
        const bottom = top + cur.offsetHeight;
        if (dir > 0 && y + vh < bottom - 8) {
          e.preventDefault();
          window.scrollTo({ top: Math.min(y + vh * 0.85, bottom - vh) - head, behavior });
          return;
        }
        if (dir < 0 && y > top + 8) {
          e.preventDefault();
          window.scrollTo({ top: Math.max(y - vh * 0.85, top) - head, behavior });
          return;
        }
      }
      const n = Math.min(panels.length - 1, Math.max(0, i + dir));
      if (n === i) return;
      e.preventDefault();
      panels[n].scrollIntoView({ behavior, block: "start" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return null;
}
