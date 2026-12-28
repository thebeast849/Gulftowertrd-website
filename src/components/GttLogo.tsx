import { useId, type CSSProperties } from "react";
import { cn } from "../utils/cn";

/* ---------- geometry helpers (viewBox 120 × 120) ---------- */
const pt = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [+(64 + r * Math.cos(a)).toFixed(2), +(62 + r * Math.sin(a)).toFixed(2)] as const;
};

const ARCS = [
  { r: 48, t1: 280, t2: 80, w: 8, ow: 11 },
  { r: 40, t1: 292, t2: 96, w: 6.4, ow: 8.8 },
  { r: 32.5, t1: 300, t2: 108, w: 4.8, ow: 7 },
].map((a) => {
  const [x1, y1] = pt(a.r, a.t1);
  const [x2, y2] = pt(a.r, a.t2);
  return { ...a, d: `M ${x1} ${y1} A ${a.r} ${a.r} 0 1 0 ${x2} ${y2}` };
});

/** The GTT emblem — layered silver wing wrapping a globe with the red GTT lettering. */
export function GttMark({ className }: { className?: string }) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (n: string) => `${n}-${raw}`;

  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="Gulf Tower Trading Co. emblem"
    >
      <defs>
        <linearGradient id={id("chrome")} x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.32" stopColor="#d5dbe0" />
          <stop offset="0.6" stopColor="#98a2aa" />
          <stop offset="0.82" stopColor="#c9d0d6" />
          <stop offset="1" stopColor="#87919a" />
        </linearGradient>
        <radialGradient id={id("knob")} cx="0.34" cy="0.28" r="0.85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#c3ccd3" />
          <stop offset="0.8" stopColor="#8b959d" />
          <stop offset="1" stopColor="#6a747c" />
        </radialGradient>
        <radialGradient id={id("globe")} cx="0.38" cy="0.32" r="0.9">
          <stop offset="0" stopColor="#f8faf3" />
          <stop offset="0.65" stopColor="#e6eddf" />
          <stop offset="1" stopColor="#c6d3c2" />
        </radialGradient>
        <clipPath id={id("clip")}>
          <circle cx="72" cy="62" r="35.2" />
        </clipPath>
      </defs>

      {/* layered silver wing */}
      <g fill="none" strokeLinecap="round">
        {ARCS.map((a) => (
          <path key={`o${a.r}`} d={a.d} stroke="#39404a" strokeWidth={a.ow} opacity="0.95" />
        ))}
        {ARCS.map((a) => (
          <path key={`f${a.r}`} d={a.d} stroke={`url(#${id("chrome")})`} strokeWidth={a.w} />
        ))}
      </g>

      {/* globe */}
      <circle cx="72" cy="62" r="35.2" fill={`url(#${id("globe")})`} stroke="#3c424b" strokeWidth="2.2" />
      <g clipPath={`url(#${id("clip")})`}>
        <g fill="#4a86c8" stroke="#2b5d95" strokeWidth="0.9" strokeLinejoin="round">
          <path d="M58 36c8-6 22-6 28 2 4 6 0 12-6 14-6 2-10 6-12 12-2 6-4 14-10 16-6 2-10-4-10-12 0-8 2-16 4-22 2-4 3-7 6-10Z" />
          <path d="M92 52c6 2 8 10 6 18-2 8-6 14-10 12-4-2-2-10 0-16 2-6 0-12 4-14Z" />
          <path d="M88 33c6 0 11 4 10 9-1 4-7 3-10 1-3-2-4-8 0-10Z" />
          <path d="M42 44c4-4 10-4 11 1 1 4-4 7-8 7-4 0-6-5-3-8Z" />
        </g>
        <g fill="none" stroke="#9c4a3f" strokeWidth="1.5" opacity="0.85">
          <ellipse cx="72" cy="62" rx="13" ry="35.2" />
          <ellipse cx="72" cy="62" rx="25" ry="35.2" />
          <ellipse cx="72" cy="62" rx="35.2" ry="11" />
          <ellipse cx="72" cy="40.5" rx="28" ry="6.4" />
          <ellipse cx="72" cy="83.5" rx="28" ry="6.4" />
        </g>
      </g>

      {/* knobs */}
      <circle cx="73.5" cy="15" r="7.6" fill={`url(#${id("knob")})`} stroke="#39404a" strokeWidth="1.6" />
      <circle cx="73.5" cy="107.5" r="7.6" fill={`url(#${id("knob")})`} stroke="#39404a" strokeWidth="1.6" />
      <circle cx="80.5" cy="24.5" r="5.2" fill={`url(#${id("knob")})`} stroke="#39404a" strokeWidth="1.4" />
      <circle cx="53.5" cy="94" r="5" fill={`url(#${id("knob")})`} stroke="#39404a" strokeWidth="1.4" />

      {/* GTT lettering */}
      <g
        fontFamily="Archivo, 'Arial Black', Arial, sans-serif"
        fontWeight="900"
        fill="#d2352a"
        stroke="#f9f0e0"
        strokeWidth="2.2"
        paintOrder="stroke"
        strokeLinejoin="round"
        textAnchor="middle"
      >
        <text x="54.5" y="67" fontSize="16">G</text>
        <text x="67.5" y="70.5" fontSize="21">T</text>
        <text x="82.5" y="67" fontSize="16">T</text>
      </g>
    </svg>
  );
}

/** Rotating 3D version of the emblem. */
export default function GttLogo({
  className,
  spin = true,
  duration = 16,
}: {
  className?: string;
  spin?: boolean;
  duration?: number;
}) {
  return (
    <span className={cn("gtt-stage inline-block shrink-0", className)}>
      <span
        className={cn("gtt-inner block h-full w-full", spin && "gtt-spin")}
        style={{ "--gtt-dur": `${duration}s` } as CSSProperties}
      >
        <GttMark className="h-full w-full" />
      </span>
    </span>
  );
}
