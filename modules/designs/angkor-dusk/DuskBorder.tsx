import { useId } from "react";

/** One cast corner, mirrored with its door. Keep the scrolls at their natural aspect ratio. */
export function DuskBorder() {
  const id = useId();
  const brass = `url(#${id}-brass)`;
  return (
    <>
      <svg className="ad-door-carving absolute top-6 right-3.5 left-6 h-[58%] w-[calc(100%-2.375rem)]" aria-hidden>
        <defs>
          <path id={id+"-bud"} d="M24 37C10 26 22 18 24 8C26 18 38 26 24 37ZM24 30Q20 26 24 19Q28 26 24 30ZM20 37Q6 34 7 21Q14 24 15 29M28 37Q42 34 41 21Q34 24 33 29M5 43Q24 33 43 43"/>
          <pattern id={id+"-relief"} width="48" height="48" patternUnits="userSpaceOnUse" fill="none" strokeWidth=".9">
            <use href={"#"+id+"-bud"} y="1" stroke="#edbb97" opacity=".45"/>
            <use href={"#"+id+"-bud"} stroke="#0b0415"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id}-relief)`}/>
      </svg>
      <span className="absolute top-6 bottom-6 left-[15px] w-2.5 border-x border-[#edbc79]/50 bg-[#241128]/55">
        <span className="absolute inset-y-0 left-[3px] w-0.5 bg-[radial-gradient(circle,#e1a765_1px,transparent_1.2px)] bg-size-[2px_6px]" />
        <svg viewBox="0 0 22 116" className="absolute top-1/2 left-1/2 w-[19px] -translate-x-1/2 -translate-y-1/2">
          {[1,-1].map(direction => (
            <g key={direction} transform={`translate(11 58) scale(1 ${direction})`}>
              <path d="M0 0C-15-13 0-25 0-57C0-25 15-13 0 0" fill="#4b2819" stroke="#c9924e"/>
              <path d="M0-4Q-7-14 0-33Q7-14 0-4M-3-5Q-10-9-10-20Q-6-17-3-5M3-5Q10-9 10-20Q6-17 3-5" fill="#dbb070"/>
            </g>
          ))}
          <circle cx="11" cy="58" r="4" fill="#995e30" stroke="#f8dca0"/>
        </svg>
      </span>
      <svg viewBox="0 0 152 152" className="absolute top-4 left-4 w-[min(80%,160px,23svh)] overflow-visible drop-shadow-[0_2px_2px_#140819]">
        <defs>
          <linearGradient id={id+"-brass"} x2="35%" y2="100%">
            <stop stopColor="#663616"/><stop offset=".23" stopColor="#ffe5a1"/>
            <stop offset=".46" stopColor="#aa682c"/><stop offset=".57" stopColor="#70401d"/><stop offset=".72" stopColor="#f2c77b"/>
            <stop offset="1" stopColor="#854217"/>
          </linearGradient>
          <g id={id+"-curl"} strokeWidth=".65">
            <path d="M0 0C9-2 10-14 21-13C15-11 18-8 15-6C24-13 34-7 42-19C39-7 32-2 23-2C28 1 31 0 33-1C23 9 10-3 0 0Z" fill={brass} stroke="#633616"/>
            <path d="M4-1C13-2 14-7 19-11M10-2Q31-4 38-13M14-2Q22 2 28 1" fill="none" stroke="#fff1b2"/>
          </g>
          <g id={id+"-vine"} fill={brass} stroke="#79411d" strokeWidth=".65">
            <path d="M9 18C33-1 68 3 71 22C74 39 50 44 48 28C47 18 62 16 61 25C57 21 52 25 55 30C63 38 75 22 59 15C46 9 29 14 18 26Z"/>
            <path d="M46 12Q65-5 88 11Q75 10 69 16Q81 14 89 23Q74 25 68 18Q59 9 46 12Z"/>
            <path d="M51 11Q65 1 82 9M70 17Q80 17 86 22M25 16C48 3 71 10 68 26Q66 36 56 35" fill="none" stroke="#ffe3a2"/>
            <path d="M51 12Q61 7 72 10Q65 10 64 13ZM70 18Q75 22 84 22Q77 24 70 18Z" fill="#713d1b" stroke="none"/>
            <path d="M70 26Q82 37 106 15Q116 6 135 9C103 9 99 47 70 29Z"/>
            <path d="M91 26C103 23 113 28 122 15Q104 16 91 26Z"/>
            <path d="M23 18Q46 10 48 33Q36 22 28 29Z"/>
            <path d="M14 16Q46-4 66 15M71 27Q83 35 104 16M89 9H148" fill="none" stroke="#ffe3a2" strokeWidth="1"/>
            <use href={"#"+id+"-curl"} transform="translate(64 33) rotate(13) scale(.92)"/>
            <use href={"#"+id+"-curl"} transform="translate(100 21) scale(1 .68)"/>
            <use href={"#"+id+"-curl"} transform="translate(33 20) rotate(52) scale(.83)"/>
            <path d="M28 35C55 64 82 38 62 29C53 25 52 36 59 35C52 41 46 29 55 26C74 19 89 63 38 48Q45 52 48 58Q32 53 28 35" />
            <path d="M45 44Q70 50 68 34M103 16Q130 4 145 9" stroke="#ffdfa1" fill="none"/>
            <circle cx="148" cy="9" r="2.3"/>
          </g>
          <g id={id+"-petal"}>
            <path d="M0 0C-16-16-4-27 0-41C4-27 16-16 0 0" fill={brass} stroke="#7c431c" strokeWidth="1.2"/>
            <path d="M0-3Q-9-15 0-35Q-3-18 0-3" fill="#ffedba"/>
            <path d="M0-3Q9-15 0-35Q4-16 0-3" fill="#9a4e26"/>
          </g>
        </defs>
        <use href={"#"+id+"-vine"}/>
        <use href={"#"+id+"-vine"} transform="matrix(0 1 1 0 0 0)"/>
        <g fill="none" stroke="#fff8cd" strokeWidth="1.6" strokeLinecap="round">
          <path className="ad-gilt-light" d="M14 16Q46-4 66 15Q78 44 104 16Q115 8 148 9"/>
          <path className="ad-gilt-light" d="M16 14Q-4 46 15 66Q44 78 16 104Q8 115 9 148"/>
        </g>
        <g transform="translate(19 19) rotate(135)">
          {[-60,60,-31,31,0].map(angle => (
            <use key={angle} href={"#"+id+"-petal"} transform={`rotate(${angle}) scale(1 ${1.18-Math.abs(angle)/140})`}/>
          ))}
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} transform={`rotate(${36*i})`} d="M0-5Q-7-10 0-17Q7-10 0-5" fill={brass} stroke="#603219" strokeWidth=".8"/>
          ))}
          <circle r="8" fill="#422015" stroke="#f6cb7b"/>
          <circle r="6" fill="#522439" stroke="#fbd596"/>
          <ellipse cx="-1.5" cy="-2" rx="2.2" ry="1.2" fill="#ffddaf" opacity=".65"/>
          <circle r="4.5" fill="none" stroke="#6f4323" strokeDasharray=".7 1.3"/>
        </g>
      </svg>
      <svg viewBox="0 0 86 86" className="absolute bottom-4 left-4 w-[30%] max-w-16 -scale-y-100">
        <use href={"#"+id+"-vine"} transform="scale(.55)"/>
        <use href={"#"+id+"-vine"} transform="matrix(0 .55 .55 0 0 0)"/>
        <use href={"#"+id+"-petal"} transform="translate(9 9) rotate(135) scale(.65)"/>
      </svg>
    </>
  );
}
