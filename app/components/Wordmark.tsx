// The redlīn mark (07 Bounce): Space Mono Bold, "redl" + dotless ı + "n",
// with a red bar as the macron. `animate` runs the bounce: the bar shoots
// right, gravity pulls it back to the i, three smaller bounces, settle,
// loop every 3.2s.
export default function Wordmark({ animate = false }: { animate?: boolean }) {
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
