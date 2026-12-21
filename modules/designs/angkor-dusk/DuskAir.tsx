import "./DuskAir.css";

// Fixed positions keep the lettering and latch clear on narrow screens.
const lights = [
  [16, 24], [79, 19], [87, 34], [12, 42], [82, 53],
  [18, 60], [91, 71], [12, 78], [34, 84], [72, 81],
];

// Horizontal position, width, descent time, phase and flutter period.
const petals = [
  [8, 17, 21, -5, 5.7],
  [88, 14, 24, -10, 7.4],
  [5, 12, 26, -20, 6.3],
  [92, 19, 23, -16, 8.1],
] as const;

export function DuskAir({ opening = false }: { opening?: boolean }) {
  return (
    <span aria-hidden className="ad-air pointer-events-none absolute inset-0 overflow-hidden" data-opening={opening}>
      {lights.map(([x, y], i) => (
        <span key={x} className="ad-firefly" style={{
          left: x+"%", top: y+"%", width: 2 + i % 3 * .6,
          animationDuration: (11 + i * 1.3)+"s, "+(4.5 + i * .38)+"s",
          animationDelay: (-i * 3.7)+"s",
          animationDirection: i % 2 ? "alternate-reverse, normal" : "alternate, normal",
        }} />
      ))}
      {petals.map(([x, width, duration, phase, flutter], i) => (
        <span key={x} className="ad-petal-path" style={{
          left: x+"%", width, animationDuration: duration+"s", animationDelay: phase+"s",
          scale: i % 2 ? "-1 1" : "1",
        }}>
          <svg viewBox="0 0 24 32" style={{ animationDuration: flutter+"s", animationDelay: phase+"s" }}>
            <path d="M4 30C7 24-2 18 4 10Q8 4 20 1C17 9 26 17 16 24Q11 28 4 30Z" fill="#df7192"/>
            <path d="M4 30C8 22 0 17 5 10Q10 4 20 1C14 9 21 17 4 30" fill="#f8aaba"/>
            <path d="M4 30Q10 16 19 3C15 13 22 19 4 30" fill="#ffdbd4"/>
            <path d="M4 30C9 26 18 25 20 17Q18 25 4 30" fill="#ad456a"/>
            <path d="M6 26Q11 16 10 10M6 26Q7 17 6 15M8 26Q16 21 17 15" stroke="#fff0dd" strokeWidth=".65" fill="none" opacity=".65"/>
            <path d="M4 30C10 23 14 25 19 19Q15 26 4 30" fill="#fff4dc"/>
          </svg>
        </span>
      ))}
    </span>
  );
}
