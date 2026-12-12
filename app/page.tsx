import Sheet from "./components/Sheet";
import SheetCheck from "./components/SheetCheck";
import Workflow from "./components/Workflow";
import DemoForm from "./components/DemoForm";
import Header from "./components/Header";
import GridSnap from "./components/GridSnap";
import Wordmark from "./components/Wordmark";
import SnapPager from "./components/SnapPager";

// Layout rules: see the header comment in globals.css. Everything sits in
// .layout grids of whole cells; boxes carry .snap so their heights round up
// to whole cells; buttons and tags carry .snap-w so their widths do too.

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

const TOOLS = [
  {
    file: "File 01 · Drawings",
    name: "Drawings",
    line: "Your set against your prototype.",
    spec: [
      ["Reads", "Room, door, finish and equipment tags on every sheet"],
      ["Compares with", "Your prototype set and change notices"],
      ["Runs", "In the browser. The set is never uploaded"],
      ["Finds", "Tag mismatches, pinned to sheet and grid"],
      ["Output", "Findings in six bands, in a filterable PDF"],
    ],
  },
  {
    file: "File 02 · Code",
    name: "Code",
    line: "Your code review, filled in.",
    spec: [
      ["Reads", "Your code-review template"],
      ["Answers from", "The code adopted for the project"],
      ["Cites", "The section behind every answer"],
      ["When unsure", "Returns Not Found"],
      ["Output", "The completed review, in the same PDF"],
    ],
  },
];

const RULES = [
  ["01", "Cites its source.", "Each code answer names the section it came from, so a reviewer can open the book and check it.", "Pool deck · 15 sf/occ · § Table 1004.5"],
  ["02", "Says Not Found.", "If the adopted code doesn’t settle a question, the row comes back Not Found. No guess fills the gap.", "Local amendment, Ch. 10 · Not Found"],
  ["03", "Your team decides.", "A finding is a question for a reviewer. Nothing reaches the report until someone on your team has looked at it.", "A-201 · D-1 · Needs a decision"],
];

function Head({ n, label, title, body }: { n: string; label: string; title: string; body?: string }) {
  return (
    <div className="layout head snap">
      <div className="eyebrow gutter">
        <b>[ {n} ]</b> {label}
      </div>
      <h2 className="h2 gutter">{title}</h2>
      {body && <p className="body lede gutter">{body}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <GridSnap />
      <SnapPager />
      <Header />

      {/* ---------- Hero ---------- */}
      <section className="hero sec snap panel" id="top">
        <div className="wrap layout">
          <div className="hero-text">
            <div className="eyebrow gutter">
              <b>[ 00 ]</b> AI QA/QC for architecture teams
            </div>
            <h1 className="h1 gutter snap">
              The first <span className="red">redline</span>, before your reviewer opens the set.
            </h1>
            <p className="lede gutter snap">
              redlīn checks every sheet against your prototype and change notices, then fills in your code review with
              the section cited on every answer.
            </p>
            <div className="btn-row">
              <a className="btn btn-red snap-w" href="#demo">
                Request a demo →
              </a>
              <a className="btn snap-w" href="#check">
                Watch it check a sheet
              </a>
            </div>
            <div className="pilot-line snap">
              <span className="tag snap-w">
                <span className="sq" /> First client
              </span>
              <span className="small">
                Piloted with <strong>Life Time</strong> across its athletic club program
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="sheet-card ruled snap">
              <div className="sheet-head">
                <span>
                  <b>A-201</b> · Grid D-1
                </span>
                <span>Rev 2 · 1 of 3 findings</span>
              </div>
              <Sheet clouds={[2]} />
            </div>
            <div className="float snap">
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

      {/* ---------- Sheet check ---------- */}
      <section className="sec snap panel" id="check">
        <div className="wrap">
          <Head
            n="01"
            label="Sheet check"
            title="One sheet, start to finish."
            body="This is A-201 from a sample club set. redlīn reads each tag, compares it with the prototype and change notices, and clouds the ones that differ."
          />
          <SheetCheck />
        </div>
      </section>

      {/* ---------- Platform ---------- */}
      <section className="sec snap panel" id="platform">
        <div className="wrap">
          <Head
            n="02"
            label="Platform"
            title="The software behind the redlines."
            body="Sets, sheets, findings and code answers live in one workspace. Here is a sample set moving through it."
          />
          <Workflow />
        </div>
      </section>

      {/* ---------- Bands ---------- */}
      <section className="sec snap panel" id="bands">
        <div className="wrap">
          <Head
            n="03"
            label="Findings"
            title="Sorted by what each finding needs."
            body="A reviewer shouldn’t have to read a flat list of differences. Every finding lands in one of six bands, pinned to its sheet and grid."
          />
          <div className="layout cards mt">
            {BANDS.map(([cls, title, body]) => (
              <div className="span-8 box ruled snap" key={title}>
                <span className={`band ${cls}`}>{title}</span>
                <h3 className="h3">{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Tools ---------- */}
      <section className="sec snap panel" id="tools">
        <div className="wrap">
          <Head n="04" label="Two tools, one report" title="Drawings checks the set. Code fills in the review." body="Run one, or both on the same project." />
          <div className="layout mt">
            {TOOLS.map((t) => (
              <div className="span-12" key={t.name}>
                <div className="box ruled snap">
                  <div className="file-line">
                    <span>{t.file}</span>
                    <span>Rev 0 · 2026.12</span>
                  </div>
                  <h3 className="h3">
                    redlīn <span className="red">{t.name}</span>
                  </h3>
                  <p>{t.line}</p>
                </div>
                {t.spec.map(([k, v]) => (
                  <div className="spec ruled snap" key={k}>
                    <span className="label">{k}</span>
                    <span>{v}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Life Time ---------- */}
      <section className="sec snap panel" id="lifetime">
        <div className="wrap">
          <Head n="05" label="Pilot · Life Time" title="Built on a real club program." />
          <div className="layout mt">
          <div className="pilot-q box ruled snap">
            <h3 className="h3">Life Time</h3>
            <p className="small">First client and pilot site</p>
          </div>
          <div className="pilot-s box ruled snap">
            <div className="stat">$1.2M</div>
            <p className="small">review man-hours saved each year</p>
          </div>
          <div className="pilot-s box ruled snap">
            <div className="stat">
              1,540<sup>*</sup>
            </div>
            <p className="small">sheets checked in the pilot</p>
          </div>
          <div className="pilot-s box ruled snap">
            <div className="stat">
              612<sup>*</sup>
            </div>
            <p className="small">findings caught before human review</p>
          </div>
          </div>
          <div className="layout mt">
            <div className="case-text gutter">
              <p className="lede snap">
                Life Time builds athletic country clubs from a prototype, and every new set has to match it, plus every
                change notice issued since. That check used to be hours of side-by-side sheet flipping per set.
              </p>
              <p className="lede mt snap">
                redlīn was piloted on Life Time&apos;s club sets and became our first client. The result: an estimated{" "}
                <strong style={{ color: "var(--fg)" }}>$1.2M a year</strong> in review man-hours returned to the team.
              </p>
              <p className="label mt snap">* Pilot volume figures are placeholders pending final pilot data.</p>
            </div>
            <ol className="timeline">
              {[
                ["Phase 1 · Back-test", "Ran on sets already reviewed", "Compared findings with the team’s own redlines on finished sets."],
                ["Phase 2 · Shadow", "Ran alongside live reviews", "Checked every new permit set alongside the existing QA/QC."],
                ["Phase 3 · First pass", "redlīn goes first", "Reviewers open a banded findings report instead of a raw set."],
                ["Today · Client", "Life Time signs on", "Rolled into the club design and construction workflow."],
              ].map(([k, t, d]) => (
                <li key={k} className="snap">
                  <span className="label">{k}</span>
                  <h4>{t}</h4>
                  <p className="body">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- Rules ---------- */}
      <section className="sec snap panel" id="rules">
        <div className="wrap">
          <Head n="06" label="Principles" title="Three rules it runs by." body="redlīn does the first pass. Your reviewers make every call." />
          <div className="layout cards mt">
            {RULES.map(([n, t, d, ex]) => (
              <div className="span-8" key={n}>
                <div className="box ruled snap">
                  <span className="label red">{n}</span>
                  <h3 className="h3 mt-half">{t}</h3>
                  <p className="mt-half">{d}</p>
                </div>
                <div className="spec ruled snap" style={{ gridTemplateColumns: "1fr" }}>
                  <span className="label" style={{ color: "var(--fg)" }}>
                    {ex}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Team ---------- */}
      <section className="sec snap panel" id="team">
        <div className="wrap">
          <Head n="07" label="Team" title="The people behind the redlines." />
          <div className="layout mt">
            <div className="span-6 team-label box ruled snap">
              <span className="label">Founding team</span>
              <p className="small">Building redlīn with Life Time as first client.</p>
            </div>
            {TEAM.map((m) => (
              <div className="span-6 member ruled snap" key={m.name}>
                <div className="avatar">{m.initials}</div>
                <div className="who">
                  <h3 className="h3">{m.name}</h3>
                  <p className="small">{m.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA + footer ---------- */}
      <section className="sec snap panel last" id="demo">
        <div className="wrap cta">
          <div className="eyebrow">
            <b>[ 08 ]</b> Request a demo
          </div>
          <h2 className="h2 snap gutter">See it on one of your sets.</h2>
          <p className="lede mt snap gutter">
            Bring a set your team has already reviewed. We&apos;ll run it with you on a call and compare redlīn&apos;s
            findings with your own redlines.
          </p>
          <DemoForm />
        </div>
        <footer className="wrap">
          <div className="layout">
            <div className="tb-brand tb ruled snap">
              <span className="label">Project</span>
              <Wordmark />
            </div>
            {[
              ["Sheet", "G-999 · Back cover"],
              ["Tools", "Drawings · Code"],
              ["First client", "Life Time"],
              ["Issued", "Rev 0 · 2026.12"],
            ].map(([k, v]) => (
              <div className="tb-cell tb ruled snap" key={k}>
                <span className="label">{k}</span>
                <span className="v">{v}</span>
              </div>
            ))}
          </div>
          <div className="fineprint gutter">
            <span>© 2026 redlīn · redlin.io</span>
            <span>Pronounced “redline.” Drawings are read in your browser and never uploaded.</span>
          </div>
        </footer>
      </section>


    </main>
  );
}
