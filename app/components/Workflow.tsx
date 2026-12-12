"use client";

import { useState } from "react";

const STEPS = [
  {
    key: "set",
    label: "Set",
    title: "Load the set.",
    body: "Add the PDF permit set, the prototype, and the change notices. Drawings are read in the browser, so the set never leaves your machine.",
    points: ["Permit set, prototype and notices side by side", "No upload, no file transfer", "Works with the PDFs your team already issues"],
  },
  {
    key: "sheets",
    label: "Sheets",
    title: "Every sheet is read.",
    body: "Room, door, finish and equipment tags come straight off the PDF, each pinned to the sheet and grid where it sits.",
    points: ["Architectural, MEP and life-safety sheets", "Tags located to sheet + grid", "Re-run on every revision"],
  },
  {
    key: "findings",
    label: "Findings",
    title: "Differences fold into findings.",
    body: "The same mismatch on twelve sheets becomes one finding. Each finding lands in a band that says what it needs from you.",
    points: ["Duplicates collapsed across sheets", "Six bands, sorted by what they need", "Every finding links back to the spot"],
  },
  {
    key: "code",
    label: "Code",
    title: "Code answers carry their section.",
    body: "Your review template is filled in from the adopted code. When redlīn can’t confirm an answer, the row says Not Found.",
    points: ["Built on the code your jurisdiction adopted", "Section cited on every answer", "No guesses filling the gaps"],
  },
  {
    key: "report",
    label: "Report",
    title: "Export the report.",
    body: "Pick the bands to include and export one PDF for the project team. They can filter it by band, sheet or discipline.",
    points: ["One PDF per set, per revision", "Filter by band, sheet, discipline", "Nothing ships until a person signs off"],
  },
];

const FINDINGS = [
  ["band-must", "Must fix", "Door 104 hardware set differs from CN-12", "A-601", "1 sheet"],
  ["band-decide", "Needs a decision", "Floor finish LVT-2, prototype has LVT-1", "A-201 · D-1", "12 sheets"],
  ["band-look", "Look at the spot", "Ceiling tag 9'-0\", prototype 10'-0\"", "A-301 · D-2", "3 sheets"],
  ["band-clean", "Clean up", "Room tag MECH 122 used twice", "A-201 · D-3", "2 sheets"],
  ["band-send", "Send to another team", "EF-3 not in the mechanical schedule", "M-201 · C-4", "1 sheet"],
];

const CODE = [
  ["Occupancy", "A-3, indoor pool without spectator seating", "303.4"],
  ["Occupant load, pool deck", "15 sf per occupant, gross", "Table 1004.5"],
  ["Sprinklers", "Required, fire area over 12,000 sf", "903.2.1.3"],
  ["Door swing at exits", "With egress travel, 50+ occupants", "1010.1.2.1"],
  ["Local amendment to Ch. 10", "Not Found", "—"],
];

const SHEETS = [
  ["G-001", "Cover"],
  ["A-101", "Life safety"],
  ["A-201", "Floor plan", true],
  ["A-202", "Level 2"],
  ["A-301", "Reflected ceiling", true],
  ["A-401", "Elevations"],
  ["A-501", "Sections"],
  ["A-601", "Door schedule", true],
  ["M-201", "Mechanical", true],
  ["P-201", "Plumbing"],
  ["E-201", "Power"],
  ["E-301", "Lighting"],
] as const;

function Panel({ k }: { k: string }) {
  if (k === "set")
    return (
      <div className="app-body">
        {[
          ["Permit set, Rev 2", "86 sheets · PDF", "Set"],
          ["Prototype v4", "92 sheets · PDF", "Prototype"],
          ["CN-11 to CN-14", "4 change notices", "Notices"],
        ].map(([a, b, c]) => (
          <div className="app-row" key={a}>
            <div>
              <div>{a}</div>
              <div className="sub">{b}</div>
            </div>
            <div className="right">{c}</div>
          </div>
        ))}
        <div className="app-row" style={{ borderStyle: "dashed" }}>
          <div>
            <div style={{ color: "var(--paper)" }}>Read in this browser. Not uploaded.</div>
            <div className="sub">3 sources · 182 sheets indexed</div>
          </div>
          <div className="right">Run check ⇧↵</div>
        </div>
      </div>
    );
  if (k === "sheets")
    return (
      <div className="app-body">
        <div className="sheets-grid">
          {SHEETS.map(([id, t, flag]) => (
            <div className={`sheet-thumb ${flag ? "flag" : ""}`} key={id}>
              <div className="art" />
              <b>{id}</b>
              <div className="t">{t}</div>
            </div>
          ))}
        </div>
      </div>
    );
  if (k === "findings")
    return (
      <div className="app-body">
        {FINDINGS.map(([cls, band, title, where, n]) => (
          <div className="app-row" key={title}>
            <div>
              <div>{title}</div>
              <div className="sub">{where}</div>
            </div>
            <div className="right">
              <span className={`band ${cls}`}>{band}</span>
              <div style={{ marginTop: 4 }}>{n}</div>
            </div>
          </div>
        ))}
        <div className="sub mono" style={{ color: "var(--on-dark-muted)", padding: "4px 2px" }}>
          47 findings from 212 differences
        </div>
      </div>
    );
  if (k === "code")
    return (
      <div className="app-body" style={{ overflowX: "auto" }}>
        <table className="app-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Answer</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            {CODE.map(([a, b, c]) => (
              <tr key={a}>
                <td>{a}</td>
                <td className={b === "Not Found" ? "nf" : ""}>{b}</td>
                <td className="src">{c === "—" ? "—" : `§ ${c}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  return (
    <div className="app-body">
      <div className="app-row">
        <div>
          <div>redlīn QA/QC report</div>
          <div className="sub">Sample club · permit set Rev 2 · 33 findings · 6 code items</div>
        </div>
        <div className="right">PDF</div>
      </div>
      {[
        ["band-must", "Must fix", true],
        ["band-decide", "Needs a decision", true],
        ["band-look", "Look at the spot", true],
        ["band-clean", "Clean up", true],
        ["band-send", "Send to another team", false],
        ["band-keep", "Keep out of the report", false],
      ].map(([cls, label, on]) => (
        <div className="app-row" key={label as string} style={{ opacity: on ? 1 : 0.5 }}>
          <span className={`band ${cls}`}>{label}</span>
          <div className="right">{on ? "✓ Included" : "Excluded"}</div>
        </div>
      ))}
      <div className="app-row" style={{ borderColor: "var(--red)" }}>
        <div>sample-club-rev2-qaqc.pdf is ready</div>
        <div className="right" style={{ color: "var(--red)" }}>Export ↓</div>
      </div>
    </div>
  );
}

export default function Workflow() {
  const [i, setI] = useState(0);
  const s = STEPS[i];
  return (
    <div>
      <div className="flow-tabs" role="tablist">
        {STEPS.map((st, idx) => (
          <button
            key={st.key}
            role="tab"
            aria-selected={i === idx}
            className={i === idx ? "on" : ""}
            onClick={() => setI(idx)}
            type="button"
          >
            <span>0{idx + 1}</span>
            {st.label}
          </button>
        ))}
      </div>
      <div className="flow-panel">
        <div className="flow-copy">
          <h3>{s.title}</h3>
          <p>{s.body}</p>
          <ul>
            {s.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        <div className="app">
          <div className="app-bar">
            <div className="dots">
              <i />
              <i />
              <i />
            </div>
            <span>Sample club / Permit set, Rev 2 / {s.label}</span>
            <span>⌘K</span>
          </div>
          <Panel k={s.key} />
        </div>
      </div>
    </div>
  );
}
