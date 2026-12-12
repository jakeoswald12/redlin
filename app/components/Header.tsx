"use client";

import { useEffect, useState } from "react";
import Wordmark from "./Wordmark";

const LINKS = [
  ["01", "Sheet check", "#check"],
  ["02", "Platform", "#platform"],
  ["03", "Findings", "#bands"],
  ["04", "Tools", "#tools"],
  ["05", "Life Time pilot", "#lifetime"],
  ["06", "Principles", "#rules"],
  ["07", "Team", "#team"],
  ["08", "Request a demo", "#demo"],
];

type Theme = "light" | "dark";

function SunIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="6.5" y="6.5" width="7" height="7" />
      <path d="M10 1.5v2.5M10 16v2.5M1.5 10H4M16 10h2.5M4 4l1.8 1.8M14.2 14.2 16 16M16 4l-1.8 1.8M5.8 14.2 4 16" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M16.5 12.5A7 7 0 0 1 7.5 3.5a7 7 0 1 0 9 9Z" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      {open ? <path d="M4 4l12 12M16 4 4 16" /> : <path d="M2.5 5.5h15M2.5 10h15M2.5 14.5h15" />}
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    // the overlay covers the page, so the page underneath stays put
    document.documentElement.classList.add("menu-open");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("menu-open");
    };
  }, [open]);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#top" className="nav-brand" aria-label="redlīn home">
          <Wordmark animate />
        </a>
        <div className="nav-tools">
          <button
            type="button"
            className="btn icon-btn"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <a className="btn btn-red snap-w nav-cta" href="#demo" onClick={() => setOpen(false)}>
            Request a demo
          </a>
          <button
            type="button"
            className="btn icon-btn"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>
      {open && (
        <nav className="menu" id="site-menu" aria-label="Site">
          <div className="wrap">
            <div className="eyebrow menu-eyebrow">
              <b>[ Index ]</b> Sheet list
            </div>
            <ul className="layout menu-list">
              {LINKS.map(([n, label, href]) => (
                <li key={href} className="ruled">
                  <a href={href} onClick={() => setOpen(false)}>
                    <span className="label">{n}</span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="menu-foot">
              <span>redlin.io</span>
              <span>Esc to close</span>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
