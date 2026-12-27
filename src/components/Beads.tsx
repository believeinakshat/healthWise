const TURN = Math.PI * (3 - Math.sqrt(5));

/** 100 beads in a round bowl, listed from the bottom up, so colouring the first few fills it like water. */
const BEADS = Array.from({ length: 100 }, (_, i) => {
  const reach = Math.sqrt((i + 0.5) / 100) * 86;
  return { x: +(100 + reach * Math.cos(i * TURN)).toFixed(2), y: +(100 + reach * Math.sin(i * TURN)).toFixed(2) };
}).sort((a, b) => b.y - a.y);

/** Each bead is one person. `few` are filled in, and the rest up to `many` are half filled. */
export function Beads({ few, many, label }: { few: number; many: number; label: string }) {
  return (
    <div className="ball" role="img" aria-label={label}>
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          {["bead", "yes"].map((id) => (
            <radialGradient key={id} id={id} cx="34%" cy="28%" r="80%">
              <stop stopColor={`color-mix(in srgb, var(--${id}), #fff 45%)`} />
              <stop offset="0.45" stopColor={`var(--${id})`} />
              <stop offset="1" stopColor={`var(--${id}-dim)`} />
            </radialGradient>
          ))}
        </defs>
        {BEADS.map((bead, i) => (
          <circle key={i} cx={bead.x} cy={bead.y} r="6.4" className={i < few ? "bead yes" : i < many ? "bead maybe" : "bead"} style={{ transitionDelay: `${i * 9}ms` }} />
        ))}
      </svg>
    </div>
  );
}
