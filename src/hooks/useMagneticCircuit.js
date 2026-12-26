import { useEffect } from 'react'
import { CIRCUITS, BRANCH_T, bezier, curve, twig } from '../components/sections/hero/circuitData'

const RADIUS = 170      // magnetic field (SVG units)
const MAX_PULL = 40     // max node travel
const STIFFNESS = 0.07  // higher = faster response
const DAMPING = 0.78    // higher = more elastic

const spring = home => ({ home, x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 })
const add = (p, s, k = 1) => [p[0] + s.x * k, p[1] + s.y * k]

function aim(s, pointer, power) {
  s.tx = s.ty = 0
  if (!pointer) return
  const dx = pointer.x - s.home[0], dy = pointer.y - s.home[1]
  const d = Math.hypot(dx, dy)
  if (!d || d >= RADIUS) return
  const t = 1 - d / RADIUS
  const pull = Math.min(d * 0.9, MAX_PULL * power * t * t * (3 - 2 * t)) // smoothstep falloff
  s.tx = dx / d * pull
  s.ty = dy / d * pull
}

function step(s) {
  s.vx = (s.vx + (s.tx - s.x) * STIFFNESS) * DAMPING
  s.vy = (s.vy + (s.ty - s.y) * STIFFNESS) * DAMPING
  s.x += s.vx
  s.y += s.vy
}

const settled = s =>
  Math.abs(s.vx) + Math.abs(s.vy) < 0.04 && Math.abs(s.tx - s.x) + Math.abs(s.ty - s.y) < 0.1

export default function useMagneticCircuit(svgRef) {
  useEffect(() => {
    const svg = svgRef.current
    const area = svg?.closest('section')
    if (!area) return

    // Query the DOM once, never inside the loop
    const items = CIRCUITS.map(c => {
      const g = svg.querySelector(`[data-circuit="${c.id}"]`)
      const el = name => g.querySelector(`[data-part="${name}"]`)
      return {
        ...c,
        el: { line: el('line'), node: el('node'), twig: el('twig'), leaf: el('leaf') },
        tip: spring(c.n),
        belly: spring(bezier(c.a, c.c1, c.c2, c.n, 0.5)),
        bud: c.branch && spring(c.branch),
      }
    })
    const springs = items.flatMap(i => [i.tip, i.belly, i.bud].filter(Boolean))

    const query = matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 768px) and (prefers-reduced-motion: no-preference)',
    )
    let frame = 0, last = 0, carry = 0, matrix = null, pointer = null

    const draw = () => items.forEach(({ a, c1, c2, n, branch, el, tip, belly, bud }) => {
      const p1 = [c1[0] + tip.x * 0.3 + belly.x, c1[1] + tip.y * 0.3 + belly.y]
      const p2 = [c2[0] + tip.x * 0.9 + belly.x * 0.6, c2[1] + tip.y * 0.9 + belly.y * 0.6]
      const end = add(n, tip)
      el.line.setAttribute('d', curve(a, p1, p2, end))
      el.node.setAttribute('transform', `translate(${end})`)
      if (bud) {
        const leaf = add(branch, bud)
        el.twig.setAttribute('d', twig(bezier(a, p1, p2, end, BRANCH_T), leaf))
        el.leaf.setAttribute('transform', `translate(${leaf})`)
      }
    })

    const tick = now => {
      // Fixed 60Hz steps: same feel on slow and high-refresh screens
      carry = Math.min(carry + now - last, 50)
      last = now
      while (carry >= 16.67) { springs.forEach(step); carry -= 16.67 }
      const done = springs.every(settled)
      if (done) springs.forEach(s => { s.x = s.tx; s.y = s.ty; s.vx = s.vy = 0 })
      draw()
      frame = done ? 0 : requestAnimationFrame(tick)
    }
    const wake = () => {
      if (frame || document.hidden) return
      last = performance.now()
      carry = 16.67
      frame = requestAnimationFrame(tick)
    }
    const retarget = () => {
      const power = innerWidth < 1280 ? 0.6 : 1
      items.forEach(i => {
        aim(i.tip, pointer, power)
        aim(i.belly, pointer, power * 0.55)
        if (i.bud) aim(i.bud, pointer, power * 0.7)
      })
      wake()
    }

    const move = e => {
      if (!query.matches || e.pointerType === 'touch') return
      matrix ||= svg.getScreenCTM()?.inverse() // cached until scroll/resize
      if (!matrix) return
      pointer = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix)
      retarget()
    }
    const leave = () => { pointer = null; retarget() }
    const invalidate = () => { matrix = null }
    const visibility = () => {
      if (document.hidden) { cancelAnimationFrame(frame); frame = 0; pointer = null }
      else retarget()
    }
    const modeChange = () => {
      if (query.matches) return
      cancelAnimationFrame(frame); frame = 0; pointer = null
      springs.forEach(s => { s.x = s.y = s.vx = s.vy = s.tx = s.ty = 0 })
      draw()
    }

    area.addEventListener('pointermove', move, { passive: true })
    area.addEventListener('pointerleave', leave)
    addEventListener('scroll', invalidate, { passive: true })
    addEventListener('resize', invalidate)
    document.addEventListener('visibilitychange', visibility)
    query.addEventListener('change', modeChange)
    return () => {
      cancelAnimationFrame(frame)
      area.removeEventListener('pointermove', move)
      area.removeEventListener('pointerleave', leave)
      removeEventListener('scroll', invalidate)
      removeEventListener('resize', invalidate)
      document.removeEventListener('visibilitychange', visibility)
      query.removeEventListener('change', modeChange)
    }
  }, [svgRef])
}