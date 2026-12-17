// Each line starts at the outer edge and ends in a small ring: [path, ring x, ring y]
const LINES: [string, number, number][] = [
  ['M0 25H200L230 55H340', 346, 55],
  ['M0 60H120L160 100H270', 276, 100],
  ['M0 100H90L150 160H210', 216, 160],
  ['M0 150H60L110 200H320', 326, 200],
  ['M0 205H70L100 235H240', 246, 235],
  ['M0 310H130L170 270H290', 296, 270],
  ['M0 360H90L120 330H220', 226, 330],
  ['M0 410H170L210 370H330', 336, 370],
  ['M0 460H110L140 430H250', 256, 430],
  ['M0 500H180L200 480H310', 316, 480],
];

function Side({ className, offset }: { className: string; offset: number }) {
  return (
    <svg viewBox="0 0 400 524" preserveAspectRatio="xMinYMid slice" fill="none" className={`absolute inset-y-0 h-full w-[calc(50%-21rem)] ${className}`}>
      {LINES.map(([d, x, y], i) => {
        const orange = i % 2 === 0;
        return (
          <g key={d}>
            <path d={d} stroke="#193d6d" strokeOpacity="0.16" strokeWidth="1.25" />
            <circle cx={x} cy={y} r="5" stroke={orange ? '#ff8c00' : '#193d6d'} strokeOpacity={orange ? 0.7 : 0.35} strokeWidth="1.5" />
            <path
              d={d}
              pathLength={100}
              stroke={orange ? '#ff8c00' : '#4084dc'}
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="7 200"
              strokeDashoffset="8"
              style={{ animation: `cdpl-circuit ${6 + (i % 4)}s linear ${(i * 1.7 + offset) % 8}s infinite` }}
            />
          </g>
        );
      })}
    </svg>
  );
}

/** HeroCircuit - circuit lines with moving points of light in the empty sides of the hero (desktop only). */
export default function HeroCircuit() {
  return (
    <div className="hidden xl:block">
      <Side className="left-0 [mask-image:linear-gradient(to_right,#000_70%,transparent)]" offset={0} />
      <Side className="right-0 rotate-180 [mask-image:linear-gradient(to_right,#000_70%,transparent)]" offset={3} />
    </div>
  );
}
