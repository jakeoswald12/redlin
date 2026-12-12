"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Sheet, { CLOUDS, TAGS } from "./Sheet";

const FINDINGS = [
  {
    n: 1,
    title: "Door has no tag",
    body: "The prototype tags this door. Check the hardware schedule.",
    band: ["band-look", "Look at the spot"],
    grid: "Grid A-2",
  },
  {
    n: 2,
    title: "Floor finish differs from prototype",
    body: "Prototype calls for LVT-1 in Staff 114. This sheet shows LVT-2.",
    band: ["band-decide", "Needs a decision"],
    grid: "Grid D-1",
  },
  {
    n: 3,
    title: "Room tag used twice",
    body: "MECH 122 is tagged on two rooms on this sheet.",
    band: ["band-clean", "Clean up"],
    grid: "Grid D-3",
  },
];

const START = 60;
const END = 610;
const DURATION = 3800;

export default function SheetCheck() {
  const [scanX, setScanX] = useState<number | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const raf = useRef<number | null>(null);
  const started = useRef(false);
  const root = useRef<HTMLDivElement>(null);

  const run = useCallback(() => {
    if (raf.current) cancelAnimationFrame(raf.current);
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / DURATION);
      setScanX(START + (END - START) * p);
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          run();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [run]);

  const x = scanX ?? 0;
  const read = scanX === null ? 0 : TAGS.filter((t) => x >= t.x).length;
  const shown = CLOUDS.filter((c) => scanX !== null && x >= c.x).map((c) => c.n);
  const done = scanX !== null && x >= END;
  const status = scanX === null ? "Ready" : done ? "Checked" : "Reading tags…";
  const pct = scanX === null ? 0 : ((x - START) / (END - START)) * 100;

  return (
    <div className="demo" ref={root}>
      <div className="sheet-card">
        <div className="sheet-head">
          <span>
            <b>A-201</b> · Floor plan
          </span>
          <span>Sample club · Permit set Rev 2</span>
        </div>
        <Sheet scanX={scanX} clouds={shown} highlightRead activeCloud={active} />
        <div className="progress">
          <div style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="demo-side">
        <div className="demo-status">
          <div>
            <small>Sheet</small>
            <b>A-201</b>
          </div>
          <div>
            <small>Checked against</small>
            <b>Prototype + CN-11–14</b>
          </div>
          <div>
            <small>Tags read</small>
            <b>
              {read} / {TAGS.length}
            </b>
          </div>
          <div>
            <small>Status</small>
            <b style={{ color: done ? "var(--green)" : undefined }}>{status}</b>
          </div>
        </div>

        {FINDINGS.map((f) => (
          <div
            key={f.n}
            className={`finding ${shown.includes(f.n) ? "on" : ""} ${active === f.n ? "active" : ""}`}
            onMouseEnter={() => setActive(f.n)}
            onMouseLeave={() => setActive(null)}
          >
            <div className="finding-num">{f.n}</div>
            <div>
              <h4>{f.title}</h4>
              <p>{f.body}</p>
              <div className="row">
                <span className={`band ${f.band[0]}`}>{f.band[1]}</span>
                <span className="grid-ref">{f.grid}</span>
              </div>
            </div>
          </div>
        ))}

        <div className="demo-controls">
          <button className="btn btn-ghost" onClick={run} type="button">
            ↻ Run it again
          </button>
          <span className="mono" style={{ color: "var(--muted)" }}>
            Read in the browser. Not uploaded.
          </span>
        </div>
      </div>
    </div>
  );
}
