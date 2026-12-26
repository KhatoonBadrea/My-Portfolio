import { useRef } from 'react'
import useCircuitCursorTrail from './useCircuitCursorTrail'

export default function CircuitCursorTrail() {
  const ref = useRef(null)
  useCircuitCursorTrail(ref)
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 h-full w-full" />
}
