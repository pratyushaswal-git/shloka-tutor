import type { VerseState } from "@/lib/progress";

const WIDTH = 360;
const DROP = 162;

/** Points at even distances along a hanging string, from the top left to the top right. */
function hang(count: number) {
  const at = (u: number) => ({ x: WIDTH / 2 + u * (WIDTH / 2 - 14), y: DROP * (1 - Math.abs(u) ** 3.2) });
  const points = Array.from({ length: 801 }, (_, i) => at(i / 400 - 1));
  const along = [0];
  for (let i = 1; i < points.length; i++)
    along.push(along[i - 1] + Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y));
  const total = along[along.length - 1];
  const gap = total / count;
  const beads = Array.from({ length: count }, (_, i) => {
    const { x, y } = points[along.findIndex((d) => d >= gap * (i + 0.5))];
    // Rounded, so the server and the browser draw the same thing.
    return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
  });
  const line = points.filter((_, i) => i % 20 === 0).map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  return { beads, line, radius: Math.min(gap * 0.42, 9) };
}

const looks: Record<VerseState, string> = {
  new: "fill-white/40",
  started: "fill-white/70",
  practise: "fill-deep stroke-haldi stroke-[1.5]",
  learnt: "fill-haldi",
};

/** Prayer beads, one for each verse. A mala has 108, as many as the shlokas of the Sahasranamam. */
export function Mala({ states, current }: { states: VerseState[]; current: number }) {
  const { beads, line, radius } = hang(states.length);
  const middle = WIDTH / 2;
  return (
    <svg viewBox={`0 -8 ${WIDTH} 214`} aria-hidden className="block w-full">
      <polyline points={line} fill="none" className="stroke-white/30" />
      {beads.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={i === current ? Math.max(radius * 1.35, 4.5) : radius}
          className={`${looks[states[i]]} ${i === current ? "stroke-white stroke-2" : ""}`}
        />
      ))}
      <path d={`M${middle} ${DROP + 8}v8`} className="stroke-haldi stroke-2" />
      <circle cx={middle} cy={DROP + 20} r="6" className="fill-haldi" />
      <path d={`M${middle} ${DROP + 26}l-5 17M${middle} ${DROP + 26}v18M${middle} ${DROP + 26}l5 17`} className="stroke-haldi stroke-2" />
    </svg>
  );
}
