// A sample floor plan (sheet A-201) drawn as SVG. Used static in the hero and
// animated in the sheet-check demo.

type Tag = { id: string; x: number; y: number; label: string; kind: "room" | "door" | "finish" };

export const TAGS: Tag[] = [
  { id: "r112", x: 140, y: 130, label: "LOCKER 112", kind: "room" },
  { id: "r120", x: 320, y: 130, label: "POOL 120", kind: "room" },
  { id: "r114", x: 500, y: 120, label: "STAFF 114", kind: "room" },
  { id: "r110", x: 300, y: 220, label: "CORRIDOR 110", kind: "room" },
  { id: "r115", x: 170, y: 305, label: "OFFICE 115", kind: "room" },
  { id: "r122a", x: 330, y: 305, label: "MECH 122", kind: "room" },
  { id: "r122b", x: 480, y: 305, label: "MECH 122", kind: "room" },
  { id: "d101", x: 252, y: 200, label: "101", kind: "door" },
  { id: "d104", x: 470, y: 200, label: "104", kind: "door" },
  { id: "d105", x: 215, y: 240, label: "105", kind: "door" },
  { id: "d106", x: 420, y: 240, label: "106", kind: "door" },
  { id: "fct1", x: 140, y: 158, label: "CT-1", kind: "finish" },
  { id: "fpt3", x: 320, y: 158, label: "PT-3", kind: "finish" },
  { id: "flvt", x: 500, y: 148, label: "LVT-2", kind: "finish" },
];

// Revision clouds: n matches the finding number in the demo list.
export const CLOUDS = [
  { n: 1, x: 140, d: "M118 188 q6 -10 14 -4 q6 -10 16 -2 q10 -4 12 6 q8 4 2 12 q4 10 -8 10 q-6 8 -14 2 q-8 6 -14 -2 q-12 0 -10 -10 q-8 -6 2 -12 z", lx: 108, ly: 186 },
  { n: 2, x: 500, d: "M456 102 q8 -14 22 -6 q10 -12 24 -2 q14 -6 18 8 q12 6 4 18 q8 12 -6 18 q-4 14 -20 10 q-10 10 -22 2 q-14 6 -20 -6 q-14 -2 -10 -16 q-10 -10 4 -18 q-2 -8 6 -8 z", lx: 452, ly: 100 },
  { n: 3, x: 480, d: "M432 290 q8 -14 24 -6 q12 -12 26 -2 q16 -4 18 10 q12 8 2 18 q4 14 -12 14 q-10 10 -24 2 q-14 8 -24 -2 q-16 0 -14 -14 q-10 -10 4 -20 z", lx: 428, ly: 288 },
];

type Props = {
  scanX?: number | null; // current scan position; tags left of it are "read"
  clouds?: number[]; // which clouds to show
  highlightRead?: boolean;
  activeCloud?: number | null;
};

export default function Sheet({ scanX = null, clouds = [], highlightRead = false, activeCloud = null }: Props) {
  const cols = ["A", "B", "C", "D", "E"];
  const colX = [80, 200, 320, 440, 560];
  const rowY = [80, 200, 280, 380];

  return (
    <svg className="sheet-svg" viewBox="0 0 640 430" role="img" aria-label="Sample floor plan, sheet A-201, with revision clouds on flagged tags">
      {/* grid lines + bubbles */}
      {colX.map((x, i) => (
        <g key={`c${i}`}>
          <line className="gridline" x1={x} y1={42} x2={x} y2={392} />
          <circle className="bubble" cx={x} cy={30} r={11} />
          <text x={x} y={34} fontSize={11} textAnchor="middle">{cols[i]}</text>
        </g>
      ))}
      {rowY.map((y, i) => (
        <g key={`r${i}`}>
          <line className="gridline" x1={44} y1={y} x2={596} y2={y} />
          <circle className="bubble" cx={30} cy={y} r={11} />
          <text x={30} y={y + 4} fontSize={11} textAnchor="middle">{i + 1}</text>
        </g>
      ))}

      {/* walls */}
      <rect className="wall" x={80} y={80} width={480} height={300} />
      <line className="wall" x1={200} y1={80} x2={200} y2={200} />
      <line className="wall" x1={440} y1={80} x2={440} y2={200} />
      <line className="wall" x1={80} y1={200} x2={120} y2={200} />
      <line className="wall" x1={160} y1={200} x2={236} y2={200} />
      <line className="wall" x1={268} y1={200} x2={454} y2={200} />
      <line className="wall" x1={486} y1={200} x2={560} y2={200} />
      <line className="wall" x1={80} y1={240} x2={200} y2={240} />
      <line className="wall" x1={230} y1={240} x2={404} y2={240} />
      <line className="wall" x1={436} y1={240} x2={560} y2={240} />
      <line className="wall" x1={260} y1={240} x2={260} y2={380} />
      <line className="wall" x1={400} y1={240} x2={400} y2={380} />
      {/* door swings */}
      <path className="thin" d="M236 200 a32 32 0 0 1 32 -32" />
      <path className="thin" d="M454 200 a32 32 0 0 1 32 -32" />
      <path className="thin" d="M200 240 a30 30 0 0 0 30 30" />
      <path className="thin" d="M404 240 a32 32 0 0 0 32 32" />
      {/* untagged door between locker and corridor */}
      <path className="thin" d="M120 200 a40 40 0 0 1 40 -40" />
      {/* pool outline */}
      <rect className="thin" x={232} y={98} width={176} height={84} strokeDasharray="4 3" />

      {/* dimension string */}
      <line className="thin" x1={80} y1={408} x2={560} y2={408} />
      {colX.map((x) => (
        <line key={`dim${x}`} className="thin" x1={x - 4} y1={412} x2={x + 4} y2={404} />
      ))}
      {[140, 260, 380, 500].map((x) => (
        <text key={`dt${x}`} x={x} y={402} fontSize={9} textAnchor="middle" style={{ fill: "var(--muted)" }}>
          32&apos;-0&quot;
        </text>
      ))}

      {/* tags */}
      {TAGS.map((t) => {
        const read = highlightRead && scanX !== null && scanX >= t.x;
        if (t.kind === "door") {
          return (
            <g key={t.id}>
              <circle className={`tag ${read ? "tag-read" : ""}`} cx={t.x} cy={t.y} r={10} />
              <text x={t.x} y={t.y + 3.5} fontSize={8.5} textAnchor="middle">{t.label}</text>
            </g>
          );
        }
        if (t.kind === "finish") {
          return (
            <g key={t.id}>
              <path className={`tag ${read ? "tag-read" : ""}`} d={`M${t.x - 18} ${t.y} l8 -8 h20 l8 8 l-8 8 h-20 z`} />
              <text x={t.x} y={t.y + 3} fontSize={8.5} textAnchor="middle">{t.label}</text>
            </g>
          );
        }
        const w = t.label.length * 6.2 + 14;
        return (
          <g key={t.id}>
            <rect className={`tag ${read ? "tag-read" : ""}`} x={t.x - w / 2} y={t.y - 10} width={w} height={18} />
            <text x={t.x} y={t.y + 3} fontSize={9.5} textAnchor="middle" fontWeight={600}>{t.label}</text>
          </g>
        );
      })}

      {/* revision clouds */}
      {CLOUDS.map((c) => (
        <g key={c.n} className={`cloud-g ${clouds.includes(c.n) ? "on" : ""}`}>
          <path className="cloud" d={c.d} strokeWidth={activeCloud === c.n ? 3.4 : 2.2} />
          <path d={`M${c.lx} ${c.ly} l9 -15 l9 15 z`} style={{ fill: "var(--paper)" }} stroke="var(--red)" strokeWidth={1.4} />
          <text className="cloud-label" x={c.lx + 9} y={c.ly - 3} fontSize={8.5} textAnchor="middle" fontWeight={700}>{c.n}</text>
        </g>
      ))}

      {/* scan line */}
      {scanX !== null && scanX < 600 && highlightRead && (
        <line className="scanline" x1={scanX} y1={42} x2={scanX} y2={392} />
      )}

      <text x={80} y={426} fontSize={9} style={{ fill: "var(--muted)" }}>A-201 · FLOOR PLAN · 1/8&quot; = 1&apos;-0&quot;</text>
    </svg>
  );
}
