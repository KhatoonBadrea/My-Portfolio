import { BEAM } from './circuitData'

// Portrait pixel space, so the beam stays glued to the jacket at every size.
const W = 1008
const H = 1560

export default function HeroBeam() {
  const { from: [x1, y1], to: [x2, y2], node: [nx, ny] } = BEAM

  // The frosted wash runs perpendicular to the beam, from the line toward bottom-right.
  const len = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = -(y2 - y1) / len
  const uy = (x2 - x1) / len
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2
  const depth = 330
  const wash = `${x1},${y1} ${x2},${y2} ${W},${H} 0,${H}`

  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden">
      <defs>
        {/* Frosted white/cyan fill under the beam: denim shows through near the line,
            fading to frosted white toward the bottom-right corner. */}
        <linearGradient id="beam-wash" gradientUnits="userSpaceOnUse"
          x1={mx} y1={my} x2={mx + ux * depth} y2={my + uy * depth}>
          <stop offset="0%" stopColor="#D6F2FB" stopOpacity="0.3" />
          <stop offset="8%" stopColor="#D2F1FB" stopOpacity="0.5" />
          <stop offset="22%" stopColor="#D9F3FC" stopOpacity="0.68" />
          <stop offset="42%" stopColor="#E4F5FD" stopOpacity="0.82" />
          <stop offset="62%" stopColor="#EDF8FE" stopOpacity="0.91" />
          <stop offset="82%" stopColor="#F4FAFF" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#F9FCFF" stopOpacity="0.985" />
        </linearGradient>
        <linearGradient id="beam-band" gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>
          <stop offset="0%" stopColor="#8FE6F3" stopOpacity="0.3" />
          <stop offset="45%" stopColor="#A8EFF9" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#E4FBFE" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="beam-core" gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>
          <stop offset="0%" stopColor="#F0FDFF" stopOpacity="0.85" />
          <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.97" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
        </linearGradient>
        <radialGradient id="beam-halo">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="30%" stopColor="#A8F0FA" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#68D0E0" stopOpacity="0" />
        </radialGradient>
        <pattern id="beam-dots" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="2" fill="#7FBFD6" />
        </pattern>
        <clipPath id="beam-clip">
          <polygon points={wash} />
        </clipPath>
        <filter id="beam-blur" x="-10%" y="-60%" width="120%" height="220%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="beam-soft" x="-10%" y="-60%" width="120%" height="220%">
          <feGaussianBlur stdDeviation="4.5" />
        </filter>
      </defs>

      <polygon points={wash} fill="url(#beam-wash)" />
      <rect x="880" y="1410" width="128" height="150" fill="url(#beam-dots)"
        opacity="0.4" clipPath="url(#beam-clip)" />

      <line x1={x1} y1={y1} x2={x2} y2={y2}
        stroke="url(#beam-band)" strokeWidth="58" strokeLinecap="round" filter="url(#beam-blur)" opacity="0.85" />
      <line x1={x1} y1={y1} x2={x2} y2={y2}
        stroke="url(#beam-band)" strokeWidth="24" strokeLinecap="round" filter="url(#beam-soft)" />
      <line x1={x1} y1={y1} x2={x2} y2={y2}
        stroke="url(#beam-core)" strokeWidth="5" strokeLinecap="round" />
      <g transform={`translate(${nx} ${ny})`}>
        <circle r="58" fill="url(#beam-halo)" />
        <circle r="14" fill="#fff" />
      </g>
    </svg>
  )
}
