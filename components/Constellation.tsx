// The Cygnus constellation as drawn on the Cygnus Ventures letterhead.
// Traced from the letterhead page image (2382x3369 px, offset -1900,-60): five gold diamonds,
// five faint points and the two crossing lines. Do not redraw or "improve" it; see DESIGN.md.

const STARS = [
  { x: 380, y: 53, w: 22, h: 34 }, // Deneb
  { x: 116, y: 105, w: 16, h: 22 }, // west wing
  { x: 235, y: 215, w: 20, h: 27 }, // Sadr
  { x: 355, y: 326, w: 16, h: 22 }, // east wing
  { x: 50, y: 414, w: 22, h: 30 }, // Albireo
];
const LINES: [number, number][] = [
  [0, 2],
  [2, 4],
  [1, 2],
  [2, 3],
];
const POINTS = [
  [272, 30],
  [32, 228],
  [158, 300],
  [428, 228],
  [314, 486],
];

function diamond({ x, y, w, h }: (typeof STARS)[number]) {
  return `M${x} ${y - h / 2}L${x + w / 2} ${y}L${x} ${y + h / 2}L${x - w / 2} ${y}Z`;
}

export function Constellation({ className = "constellation" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 470 520" aria-hidden="true" focusable="false">
      {LINES.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={STARS[a].x} y1={STARS[a].y} x2={STARS[b].x} y2={STARS[b].y} />
      ))}
      {POINTS.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={3} />
      ))}
      {STARS.map((s) => (
        <path key={`${s.x}-${s.y}`} d={diamond(s)} />
      ))}
    </svg>
  );
}

/** The obsidian disc ringed in gold from the letterhead, holding the constellation. */
export function Orbit({ className = "" }: { className?: string }) {
  return (
    <div className={`orbit ${className}`} role="img" aria-label="The Cygnus constellation, from the Cygnus Ventures letterhead">
      <div className="orbit-rings" aria-hidden="true" />
      <div className="orbit-disc">
        <Constellation />
      </div>
    </div>
  );
}
