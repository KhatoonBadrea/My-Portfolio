import { forwardRef } from 'react'
import { TRACES, ORBITS, roundedPath } from './circuitData'

const Terminal = ({ at, strong = false }) => (
  <g transform={`translate(${at})`}>
    <circle r={strong ? 38 : 26} fill="url(#node-halo)" />
    <circle r={strong ? 10 : 9} fill="#fff" stroke="#3CB6D2" strokeWidth="3" />
  </g>
)

const HeroCircuit = forwardRef(function HeroCircuit(_, ref) {
  return (
    <svg ref={ref} viewBox="0 0 800 800" aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden">
      <defs>
        <radialGradient id="aqua-wash">
          <stop offset="0%" stopColor="#D8F4FA" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#E8F9FD" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="aqua-blob">
          <stop offset="0%" stopColor="#BFF0F9" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#CFF3FA" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#E4F8FC" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="node-halo">
          <stop offset="0%" stopColor="#5FD4E8" stopOpacity="0.6" />
          <stop offset="45%" stopColor="#7FE0EE" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#7FE0EE" stopOpacity="0" />
        </radialGradient>
        <filter id="trace-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <ellipse cx="480" cy="400" rx="310" ry="390" fill="url(#aqua-wash)" />
      <ellipse cx="268" cy="600" rx="120" ry="220" transform="rotate(14 268 600)" fill="url(#aqua-blob)" />

      <g fill="none" strokeLinecap="round">
        <path d="M40,770 Q140,720 250,712" stroke="#7FD8EA" strokeWidth="1.6" opacity="0.55" />
        <path d="M120,800 Q190,770 280,758" stroke="#8FDCEB" strokeWidth="1.5" opacity="0.5" />
        <path d="M200,800 Q215,755 270,740" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.9" />
      </g>

      <g fill="none" stroke="#A9DDEB" strokeWidth="1.3">
        {ORBITS.map(({ cx, cy, r, opacity }, i) => (
          <circle key={i} cx={cx} cy={cy} r={r} opacity={opacity} />
        ))}
      </g>

      <g fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#trace-glow)">
        {TRACES.map(({ id, points, color, node, strong, spark, dot }) => (
          <g key={id}>
            <path d={roundedPath(points)} stroke={color} strokeWidth="2.4" />
            {spark && (
              <g transform={`translate(${spark})`}>
                <circle r="16" fill="url(#node-halo)" />
                <circle r="4.5" fill="#fff" />
              </g>
            )}
            {dot && (
              <g transform={`translate(${dot})`}>
                <circle r="10" fill="#BDE9F3" />
              </g>
            )}
            {node && <Terminal at={node} strong={strong} />}
          </g>
        ))}
      </g>
    </svg>
  )
})
export default HeroCircuit
