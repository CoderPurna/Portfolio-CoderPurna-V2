"use client";

import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import * as motion from "motion/react-m";
import { useId } from "react";

import { useClickSound } from "@/hooks/use-click-sound";

const LETTERS = ["011 1110", "100 1001", "100 1110", "011 1000"];
const DEPTH = 24;
const ANGLE = Math.PI / 6;
const RUN = 38;
const RISE = RUN * Math.tan(ANGLE);

function point(x: number, y: number, z = 0) {
  return [48 + (x + y) * RUN, 184 + (y - x) * RISE + z] as const;
}

function project(x: number, y: number, z = 0) {
  return point(x, y, z).join(" ");
}

// Outer corner of the P's top-right tile. Its y-axis edge slopes down 30°.
const [angleX, angleY] = point(8, 1);
const radius = 66;
const arcStart = `${angleX + radius} ${angleY}`;
const arcEndX = angleX + radius * Math.cos(ANGLE);
const arcEndY = angleY + radius * Math.sin(ANGLE);
const arcEnd = `${arcEndX} ${arcEndY}`;
const arrow = "M0 0-2.75 7h5.5Z";
const guides = [
  `M${project(4, -24, DEPTH)}L${project(4, 24, DEPTH)}`,
  `M${project(0, -24, DEPTH)}L${project(0, 24, DEPTH)}`,
  `M${project(-24, 4, DEPTH)}L${project(24, 4, DEPTH)}`,
].join("");

const faces: string[] = [];
const edges: string[] = [];
const walls: { path: string; depth: number }[] = [];

for (const [y, row] of LETTERS.entries()) {
  for (let x = 0; x < row.length; x++) {
    if (row[x] !== "1") continue;

    const a = project(x, y);
    const b = project(x + 1, y);
    const c = project(x + 1, y + 1);
    const d = project(x, y + 1);
    faces.push(`M${a} ${b} ${c} ${d}Z`);

    if (LETTERS[y - 1]?.[x] !== "1") edges.push(`M${a}L${b}`);
    if (row[x + 1] !== "1") edges.push(`M${b}L${c}`);
    if (row[x - 1] !== "1") {
      edges.push(`M${a}L${d}`);
      walls.push({
        path: `M${a} ${d} ${project(x, y + 1, DEPTH)} ${project(x, y, DEPTH)}Z`,
        depth: y - x,
      });
    }
    if (LETTERS[y + 1]?.[x] !== "1") {
      edges.push(`M${d}L${c}`);
      walls.push({
        path: `M${d} ${c} ${project(x + 1, y + 1, DEPTH)} ${project(x, y + 1, DEPTH)}Z`,
        depth: y - x + 1,
      });
    }
  }
}

walls.sort((a, b) => a.depth - b.depth);

const spring = { stiffness: 300, damping: 30, mass: 0.1 };

export function ProfileCover() {
  const id = useId();
  const hatch = `${id}-hatch`;
  const light = `${id}-light`;
  const guideClip = `${id}-guides`;
  const pointerX = useMotionValue(304);
  const pointerY = useMotionValue(144);
  const cx = useSpring(pointerX, spring);
  const cy = useSpring(pointerY, spring);
  const reduceMotion = useReducedMotion();
  const playClick = useClickSound();

  return (
    <button
      type="button"
      aria-label="Press the CoderPurna blueprint"
      onClick={playClick}
      className="group relative flex h-44 w-full cursor-pointer items-center justify-center text-foreground outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:h-auto sm:aspect-[1.52]"
    >
      <svg
        viewBox="78 0 420 308"
        aria-hidden="true"
        className="h-full w-full overflow-visible"
        fill="none"
        onPointerMove={(event) => {
          if (reduceMotion || event.pointerType !== "mouse") return;
          const matrix = event.currentTarget.getScreenCTM();
          if (!matrix) return;
          const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
          pointerX.set(point.x);
          pointerY.set(point.y);
        }}
        onPointerLeave={() => {
          pointerX.set(304);
          pointerY.set(144);
        }}
      >
        <defs>
          <clipPath id={guideClip}>
            <rect x="-1500" width="3000" height="364" />
          </clipPath>
          <pattern id={hatch} width="7" height="7" patternUnits="userSpaceOnUse">
            <path d="M-1 1 1-1M0 7 7 0M6 8 8 6" className="stroke-current opacity-12" />
          </pattern>
          <motion.radialGradient id={light} cx={cx} cy={cy} r="105" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="currentColor" stopOpacity=".95" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </motion.radialGradient>
        </defs>

        <path
          d={guides}
          clipPath={`url(#${guideClip})`}
          className="pointer-events-none stroke-current opacity-12"
          strokeDasharray="4 4"
          vectorEffect="non-scaling-stroke"
        />

        <g className="transition-transform duration-200 ease-out group-active:translate-y-2 motion-reduce:transform-none motion-reduce:transition-none">
          {walls.map(({ path }) => (
            <path key={path} d={path} className="fill-background stroke-current" strokeOpacity=".25" />
          ))}
          <path d={faces.join("")} className="fill-background" />
          <path d={faces.join("")} fill={`url(#${hatch})`} />
          <path d={edges.join("")} stroke="currentColor" strokeOpacity=".25" />
          <g className="opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
            <path d={edges.join("")} stroke={`url(#${light})`} strokeWidth="1.35" />
          </g>
        </g>
        <g className="pointer-events-none stroke-current opacity-40" strokeLinejoin="round">
          <path d={`M${angleX} ${angleY}H${angleX + radius + 12}M${angleX} ${angleY}L${arcEnd}`} />
          <path d={`M${arcStart}A${radius} ${radius} 0 0 1 ${arcEnd}`} />
          <path d={arrow} transform={`translate(${arcStart})`} className="fill-background" />
          <path d={arrow} transform={`translate(${arcEnd})rotate(210)`} className="fill-background" />
          <text x={angleX + radius + 3} y={angleY + 20} className="fill-current stroke-none font-mono text-[11px]">30°</text>
        </g>
      </svg>
    </button>
  );
}
