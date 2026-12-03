import type { CSSProperties } from "react";

// Ink running off the top edge of the sheet: a pool that bleeds into the
// paper, slow drips that gather and stretch, and a few drops that let go and
// leave a stain behind. All transform and opacity, so nothing re-renders.
interface Drip {
  left: number;
  width: number;
  height: number;
  tone: "ink" | "stamp" | "water";
  dur: number;
  delay: number;
  fall?: number;
  drop?: number;
}

const drips: Drip[] = [
  { left: 1.5, width: 6, height: 214, tone: "ink", dur: 17, delay: -3, fall: 23, drop: 236 },
  { left: 3.2, width: 4, height: 98, tone: "ink", dur: 13, delay: -8 },
  { left: 4.8, width: 5, height: 158, tone: "stamp", dur: 19, delay: -5, fall: 25, drop: 196 },
  { left: 6.2, width: 3.5, height: 76, tone: "ink", dur: 15, delay: -11 },
  { left: 7.6, width: 5, height: 250, tone: "ink", dur: 21, delay: -14, fall: 27, drop: 274 },
  { left: 30, width: 4, height: 42, tone: "ink", dur: 16, delay: -6 },
  { left: 66, width: 4.5, height: 46, tone: "water", dur: 18, delay: -9 },
  { left: 92.4, width: 5, height: 190, tone: "ink", dur: 18, delay: -6, fall: 24, drop: 212 },
  { left: 94, width: 3.5, height: 82, tone: "water", dur: 14, delay: -9 },
  { left: 95.4, width: 6, height: 148, tone: "ink", dur: 17, delay: -4, fall: 22, drop: 172 },
  { left: 96.8, width: 4, height: 234, tone: "stamp", dur: 22, delay: -12, fall: 28, drop: 252 },
  { left: 98.4, width: 4.5, height: 108, tone: "ink", dur: 15, delay: -1 },
];

const stains = [
  { left: 6.5, top: 268, tone: "is-ink", dur: 23, delay: -4 },
  { left: 11, top: 320, tone: "is-stamp", dur: 27, delay: -13 },
  { left: 90, top: 246, tone: "is-ink", dur: 21, delay: -8 },
  { left: 95.5, top: 296, tone: "is-water", dur: 25, delay: -16 },
];

export default function InkSpill() {
  return (
    <div className="ink-spill" aria-hidden="true">
      <span className="ink-bleed" />

      <svg
        className="ink-pool"
        viewBox="0 0 1440 150"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,0 H1440 V82
             C1400,96 1360,78 1320,92
             C1270,106 1230,84 1180,96
             C1130,108 1080,82 1030,94
             C980,106 930,84 880,98
             C830,110 780,86 730,96
             C680,106 630,84 580,96
             C530,108 480,86 430,98
             C380,108 330,86 280,96
             C230,106 180,84 130,94
             C80,102 40,86 0,96
             Z"
        />
      </svg>

      <div className="ink-drips">
        {drips.map((drip) => (
          <span
            key={drip.left}
            className={`ink-drip ${
              drip.tone === "ink" ? "" : `is-${drip.tone}`
            }`}
            style={
              {
                left: `${drip.left}%`,
                "--w": `${drip.width}px`,
                "--h": `${drip.height}px`,
                "--dur": `${drip.dur}s`,
                "--delay": `${drip.delay}s`,
                "--fall": `${drip.fall ?? 23}s`,
                "--drop": `${drip.drop ?? 180}px`,
              } as CSSProperties
            }
          >
            {drip.fall !== undefined && <span className="ink-drop" />}
          </span>
        ))}
      </div>

      {stains.map((stain) => (
        <span
          key={`${stain.left}-${stain.top}`}
          className={`ink-stain ${stain.tone}`}
          style={
            {
              left: `${stain.left}%`,
              top: `${stain.top}px`,
              "--dur": `${stain.dur}s`,
              "--delay": `${stain.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
