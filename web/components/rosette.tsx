/** The fine line pattern on banknotes. Each account number draws a different one. */
export function Rosette({ seed }: { seed: number }) {
  const petals = 5 + ((seed * 2) % 9);
  const rings = Array.from({ length: 14 }, (_, ring) => curve(petals, 40 + ring * 11, ring / 14));
  return (
    <svg aria-hidden viewBox="-200 -200 400 400" className="absolute -right-44 -top-24 size-[32rem] opacity-35">
      {rings.map((d, ring) => (
        <path key={ring} d={d} fill="none" stroke="white" strokeWidth="0.8" />
      ))}
    </svg>
  );
}

/** A circle whose radius goes in and out `petals` times. Each ring is turned a little. */
function curve(petals: number, radius: number, turn: number): string {
  const points = Array.from({ length: 361 }, (_, degree) => {
    const angle = (degree * Math.PI) / 180;
    const r = radius + radius * 0.22 * Math.sin(petals * angle + turn * Math.PI * 2);
    return `${(r * Math.cos(angle)).toFixed(1)},${(r * Math.sin(angle)).toFixed(1)}`;
  });
  return `M${points.join("L")}Z`;
}
