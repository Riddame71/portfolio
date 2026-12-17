/**
 * Ambient page backdrop: slow aurora light at the top of the page, a fading
 * grid and a fine film grain. Pure CSS — no JavaScript.
 */
export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[140vh] overflow-hidden">
      <div className="absolute left-1/2 top-[-38vh] h-[100vh] w-[150vw] max-w-[2200px] -translate-x-1/2 opacity-80">
        <div className="aurora-blob animate-aurora left-[6%] top-[12%] h-[70%] w-[46%] bg-[radial-gradient(closest-side,rgb(99_102_241/0.42),transparent)]" />
        <div className="aurora-blob animate-aurora-rev left-[36%] top-[2%] h-[78%] w-[40%] bg-[radial-gradient(closest-side,rgb(168_85_247/0.28),transparent)]" />
        <div className="aurora-blob animate-aurora right-[4%] top-[16%] h-[62%] w-[38%] bg-[radial-gradient(closest-side,rgb(34_211_238/0.24),transparent)]" />
      </div>
      <div className="absolute inset-0 bg-grid mask-radial opacity-70" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent to-canvas" />
    </div>
  );
}

/** Fixed film grain over everything — gives the glass a tactile finish. */
export function Grain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60] bg-noise opacity-[0.028]"
    />
  );
}
