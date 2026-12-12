import Sheet from "./components/Sheet";
import SheetCheck from "./components/SheetCheck";
import Workflow from "./components/Workflow";
import DemoForm from "./components/DemoForm";

// The redlīn mark: Space Mono Bold, a dotless ı carrying a red macron bar.
// `animate` runs the bounce (macron shoots right, gravity pulls it back to
// the i, three smaller bounces, settle, loop every 3.2s).
function Wordmark({ animate = false }: { animate?: boolean }) {
  return (
    <span className="wordmark" role="img" aria-label="redlīn">
      <span aria-hidden="true">
        redl
        <span className="rl-i">
          ı<span className={`rl-bar${animate ? " rl-anim" : ""}`} />
        </span>
        n
      </span>
    </span>
  );
}

const BANDS = [
  ["band-must", "Must fix", "Conflicts with the prototype or a change notice."],
  ["band-decide", "Needs a decision", "Could be intended. Someone has to say."],
  ["band-look", "Look at the spot", "Worth a glance at the sheet."],
  ["band-clean", "Clean up", "Drafting slips, like a tag used twice."],
  ["band-send", "Send to another team", "Belongs to a different discipline."],
  ["band-keep", "Keep out of the report", "Recorded, and left off the PDF."],
];

const TEAM = [
  { name: "Steve Neylon", role: "Chief Executive Officer", initials: "SN" },
  { name: "Cole Elzerman", role: "Founding team", initials: "CE" },
  { name: "Braden Peays", role: "Founding team", initials: "BP" },
  { name: "Michael Peays", role: "Founding team", initials: "MP" },
];

export default function Home() {
  return (
    <main>
      {/* ---------- Nav ---------- */}
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#top" aria-label="redlīn home">
            <Wordmark animate />
          </a>
          <nav className="nav-links">
            <a href="#check">Sheet check</a>
            <a href="#platform">Platform</a>
            <a href="#lifetime">Life Time pilot</a>
            <a href="#rules">Principles</a>
            <a href="#team">Team</a>
          </nav>
          <a className="btn btn-red" href="#demo">
            Request a demo
          </a>
        </div>
      </header>

      {/* ---------- Hero ---------- */}
      <section className="hero" id="top">
        <div className="gridbg" />
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">AI QA/QC for architecture teams</span>
            <h1>
              The first <em>redline</em>, before your reviewer opens the set.
            </h1>
            <p className="hero-lede">
              redlīn checks every sheet against your prototype and change notices, then fills in your code review with
              the section cited on every answer.
            </p>
            <div className="hero-ctas">
              <a className="btn btn-red" href="#demo">
                Request a demo →
              </a>
              <a className="btn btn-ghost" href="#check">
                Watch it check a sheet
              </a>
            </div>
            <div className="hero-pilot">
              <span className="pill">
                <span className="dot" /> First client
              </span>
              <span>
                Piloted with <strong>Life Time</strong> across its athletic club program
              </span>
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <div className="sheet-card">
              <div className="sheet-head">
                <span>
                  <b>A-201</b> · Grid D-1
                </span>
                <span>Rev 2 · 1 of 3 findings</span>
              </div>
              <Sheet clouds={[2]} />
            </div>
            <div className="finding-float">
              <div className="meta">
                <span>Sheet A-201</span>
                <span>Grid D-1</span>
              </div>
              <h4>Floor finish differs from prototype</h4>
              <p>Prototype calls for LVT-1 in Staff 114. This sheet shows LVT-2.</p>
              <span className="band band-decide">Needs a decision</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Pilot strip ---------- */}
      <section className="pilot">
        <div className="wrap pilot-inner">
          <div className="pilot-quote">
            First client and pilot site: Life Time.
            <span>Prototype-driven club buildouts, checked sheet by sheet.</span>
          </div>
          <div>
            <div className="stat-num">$1.2M</div>
            <div className="stat-label">in review man-hours saved each year</div>
          </div>
          <div>
            <div className="stat-num">
              1,540<sup>*</sup>
            </div>
            <div className="stat-label">sheets checked in the pilot</div>
          </div>
          <div>
            <div className="stat-num">
              612<sup>*</sup>
            </div>
            <div className="stat-label">findings caught before human review</div>
          </div>
        </div>
      </section>

      {/* ---------- Sheet check ---------- */}
      <section className="section" id="check">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Sheet check</span>
            <h2>One sheet, start to finish.</h2>
            <p>
              This is A-201 from a sample club set. redlīn reads each tag, compares it with the prototype and change
              notices, and clouds the ones that differ.
            </p>
          </div>
          <SheetCheck />
        </div>
      </section>

      {/* ---------- Platform ---------- */}
      <section className="section dark" id="platform">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Platform</span>
            <h2>The software behind the redlines.</h2>
            <p>Sets, sheets, findings and code answers live in one workspace. Here is a sample set moving through it.</p>
          </div>
          <Workflow />
        </div>
      </section>

      {/* ---------- Bands ---------- */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Findings</span>
            <h2>Sorted by what each finding needs.</h2>
            <p>
              A reviewer shouldn&apos;t have to read a flat list of differences. Every finding lands in one of six
              bands, pinned to its sheet and grid.
            </p>
          </div>
          <div className="bands">
            {BANDS.map(([cls, title, body]) => (
              <div key={title}>
                <span className={`band ${cls}`}>{title}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Tools ---------- */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Two tools, one report</span>
            <h2>Drawings checks the set. Code fills in the review.</h2>
            <p>Run one, or both on the same project.</p>
          </div>
          <div className="tools">
            <div className="tool">
              <div className="tool-top">
                <div className="file">
                  <span>File 01 · Drawings</span>
                  <span>Rev 0 · 2026.12</span>
                </div>
                <h3>
                  redlīn <span>Drawings</span>
                </h3>
                <p>Your set against your prototype.</p>
              </div>
              <table className="spec">
                <tbody>
                  <tr><td>Reads</td><td>Room, door, finish and equipment tags on every sheet</td></tr>
                  <tr><td>Compares with</td><td>Your prototype set and change notices</td></tr>
                  <tr><td>Runs</td><td>In the browser. The set is never uploaded</td></tr>
                  <tr><td>Finds</td><td>Tag mismatches, pinned to sheet and grid</td></tr>
                  <tr><td>Output</td><td>Findings in six bands, in a filterable PDF</td></tr>
                </tbody>
              </table>
            </div>
            <div className="tool">
              <div className="tool-top">
                <div className="file">
                  <span>File 02 · Code</span>
                  <span>Rev 0 · 2026.12</span>
                </div>
                <h3>
                  redlīn <span>Code</span>
                </h3>
                <p>Your code review, filled in.</p>
              </div>
              <table className="spec">
                <tbody>
                  <tr><td>Reads</td><td>Your code-review template</td></tr>
                  <tr><td>Answers from</td><td>The code adopted for the project</td></tr>
                  <tr><td>Cites</td><td>The section behind every answer</td></tr>
                  <tr><td>When unsure</td><td>Returns Not Found</td></tr>
                  <tr><td>Output</td><td>The completed review, in the same PDF</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Life Time ---------- */}
      <section className="section pilot-section" id="lifetime">
        <div className="wrap case">
          <div>
            <span className="eyebrow">Pilot · Life Time</span>
            <h2>Built on a real club program.</h2>
            <p>
              Life Time builds athletic country clubs from a prototype, and every new set has to match it, plus every
              change notice issued since. That check used to be hours of side-by-side sheet flipping per set.
            </p>
            <p>
              redlīn was piloted on Life Time&apos;s club sets and became our first client. The result: an estimated{" "}
              <strong>$1.2M a year</strong> in review man-hours returned to the team.
            </p>
            <p className="mono" style={{ marginTop: 24, color: "var(--muted)" }}>
              * Pilot volume figures are illustrative placeholders pending final pilot data.
            </p>
          </div>
          <ol className="timeline">
            <li>
              <small>Phase 1 · Back-test</small>
              <h4>Ran on sets already reviewed</h4>
              <p>Compared redlīn findings against the team&apos;s own redlines on completed club sets.</p>
            </li>
            <li>
              <small>Phase 2 · Shadow</small>
              <h4>Ran alongside live reviews</h4>
              <p>Every new permit set checked in parallel with the existing QA/QC process.</p>
            </li>
            <li>
              <small>Phase 3 · First pass</small>
              <h4>redlīn goes first</h4>
              <p>Reviewers open a banded findings report instead of a raw set.</p>
            </li>
            <li>
              <small>Today · Client</small>
              <h4>Life Time signs on</h4>
              <p>Rolled into the club design and construction workflow.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* ---------- Rules ---------- */}
      <section className="section dark" id="rules">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Principles</span>
            <h2>Three rules it runs by.</h2>
            <p>redlīn does the first pass. Your reviewers make every call.</p>
          </div>
          <div className="rules">
            <div className="rule">
              <span className="n">01</span>
              <h3>Cites its source.</h3>
              <p>Each code answer names the section it came from, so a reviewer can open the book and check it.</p>
              <div className="ex">Pool deck · 15 sf per occupant · § Table 1004.5</div>
            </div>
            <div className="rule">
              <span className="n">02</span>
              <h3>Says Not Found.</h3>
              <p>If the adopted code doesn&apos;t settle a question, the row comes back Not Found. No guess fills the gap.</p>
              <div className="ex">Local amendment to Ch. 10 · <span style={{ color: "var(--red)" }}>Not Found</span></div>
            </div>
            <div className="rule">
              <span className="n">03</span>
              <h3>Your team decides.</h3>
              <p>A finding is a question for a reviewer. Nothing reaches the report until someone on your team has looked at it.</p>
              <div className="ex">A-201 · D-1 · Needs a decision</div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Team ---------- */}
      <section className="section" id="team">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Team</span>
            <h2>The people behind the redlines.</h2>
          </div>
          <div className="team">
            {TEAM.map((m) => (
              <div className="member" key={m.name}>
                <div className="avatar">{m.initials}</div>
                <h3>{m.name}</h3>
                <p>{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA + footer ---------- */}
      <section className="dark" id="demo">
        <div className="wrap section cta">
          <span className="eyebrow">Request a demo</span>
          <h2>See it on one of your sets.</h2>
          <p>
            Bring a set your team has already reviewed. We&apos;ll run it with you on a call and compare redlīn&apos;s
            findings with your own redlines.
          </p>
          <DemoForm />
        </div>

        <footer className="wrap">
          <div className="titleblock">
            <div>
              <small>Project</small>
              <Wordmark />
            </div>
            <div>
              <small>Sheet</small>
              <span>G-999 · Back cover</span>
            </div>
            <div>
              <small>Tools</small>
              <span>Drawings · Code</span>
            </div>
            <div>
              <small>First client</small>
              <span>Life Time</span>
            </div>
            <div>
              <small>Issued</small>
              <span>Rev 0 · 2026.12</span>
            </div>
          </div>
          <div className="fineprint">
            <span>© {new Date().getFullYear()} redlīn · redlin.io</span>
            <span>Pronounced “redline.” Drawings are read in your browser and never uploaded.</span>
          </div>
        </footer>
      </section>
    </main>
  );
}
