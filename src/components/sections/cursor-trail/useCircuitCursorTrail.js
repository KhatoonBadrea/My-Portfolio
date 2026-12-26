import { useEffect } from 'react'
import { CONFIG, createSprites } from './circuitFragments'

export default function useCircuitCursorTrail(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const query = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    // Fixed pool: no allocations while moving
    const pool = Array.from({ length: CONFIG.max }, () => ({ alive: false }))
    let sprites, dpr, frame = 0, next = 0, last = null, pending = false
    let mouseX = 0, mouseY = 0

    // Protected areas: measured once per frame, only while animating
    let zones = []
    const measure = () => {
      zones = Array.from(document.querySelectorAll('[data-no-trail]'), el => el.getBoundingClientRect())
    }
    const blocked = (x, y, pad = CONFIG.clearance) =>
      zones.some(r => x > r.left - pad && x < r.right + pad && y > r.top - pad && y < r.bottom + pad)

    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 1.5)
      canvas.width = innerWidth * dpr
      canvas.height = innerHeight * dpr
      sprites = createSprites(dpr)
    }

    // Same motion model as the reference: radial scatter + inherited velocity
    const spray = now => {
      pending = false
      const vx = (mouseX - last.x) * CONFIG.inertia
      const vy = (mouseY - last.y) * CONFIG.inertia
      const speed = Math.hypot(vx, vy)
      if (speed < 0.8) return // ignore tiny jitter
      const heading = Math.atan2(vy, vx)
      const count = Math.min(CONFIG.perMove + Math.floor(speed / 14), CONFIG.maxPerMove)
      for (let i = 0; i < count; i++) {
        const p = pool[next]
        next = (next + 1) % pool.length // oldest slot is reused
        const around = Math.random() * Math.PI * 2
        const distance = Math.random() * Math.min(speed, 80) * CONFIG.spread
        p.alive = true
        p.born = now
        p.x = mouseX + Math.cos(around) * distance
        p.y = mouseY + Math.sin(around) * distance
        p.vx = vx * Math.random()
        p.vy = vy * Math.random()
        p.angle = heading + (Math.random() - 0.5) * 1.5
        p.size = CONFIG.minSize + Math.random() * (CONFIG.size - CONFIG.minSize)
        p.sprite = Math.floor(Math.random() * sprites.length)
      }
      last.x = mouseX
      last.y = mouseY
    }

    const tick = now => {
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      measure()
      if (pending && blocked(mouseX, mouseY)) {
        pending = false
        last.x = mouseX
        last.y = mouseY
      }
      if (pending) spray(now) // at most one burst per frame
      let active = false
      for (const p of pool) {
        if (!p.alive) continue
        const age = Math.max(now - p.born, 0)
        if (age >= CONFIG.life) { p.alive = false; continue }
        active = true
        const steps = age / 16.67 // time-based, stable on slow devices
        const x = p.x + p.vx * steps
        const y = p.y + (p.vy + CONFIG.gravity) * steps
        const size = p.size * 1.2
        if (blocked(x, y, size / 2)) continue
        ctx.setTransform(dpr, 0, 0, dpr, x * dpr, y * dpr)
        ctx.rotate(p.angle)
        ctx.globalAlpha = CONFIG.opacity * (1 - age / CONFIG.life)
        ctx.drawImage(sprites[p.sprite], -size / 2, -size / 2, size, size)
      }
      frame = active ? requestAnimationFrame(tick) : 0
    }

    const move = e => {
      if (!query.matches || e.pointerType === 'touch') return
      mouseX = e.clientX
      mouseY = e.clientY
      if (!last) { last = { x: mouseX, y: mouseY }; return }
      pending = true
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const clear = () => {
      cancelAnimationFrame(frame)
      frame = 0
      last = null
      pending = false
      pool.forEach(p => { p.alive = false })
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
    const leave = () => { last = null; pending = false }
    const onResize = () => { clear(); resize() }
    const onVisibility = () => { if (document.hidden) clear() }

    resize()
    addEventListener('pointermove', move, { passive: true })
    addEventListener('resize', onResize)
    document.documentElement.addEventListener('pointerleave', leave)
    document.addEventListener('visibilitychange', onVisibility)
    query.addEventListener('change', clear)
    return () => {
      clear()
      removeEventListener('pointermove', move)
      removeEventListener('resize', onResize)
      document.documentElement.removeEventListener('pointerleave', leave)
      document.removeEventListener('visibilitychange', onVisibility)
      query.removeEventListener('change', clear)
    }
  }, [canvasRef])
}
