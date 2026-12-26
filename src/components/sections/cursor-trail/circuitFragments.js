export const CONFIG = {
  size: 70,          // largest fragment (px)
  minSize: 26,       // smallest fragment (px)
  life: 1000,        // ms until fully faded (slower dissolve)
  perMove: 1,        // fragments per frame at slow speed
  maxPerMove: 3,     // fragments per frame at high speed
  spread: 8,         // scatter radius = speed * spread
  inertia: 0.12,     // share of cursor velocity inherited (slower drift)
  gravity: 0.5,      // downward drift, px per 60Hz frame
  max: 64,           // max active fragments
  clearance: 40,     // px kept free around [data-no-trail]
  opacity: 0.9,
  glow: 0.28,        // 0 disables
  stroke: '#5FB8BD',
  accent: '#85CED1',
}

// Traces with 45° bends and solid nodes, as in the KB reference
export const FRAGMENTS = [
  { d: 'M16 24 V48 L36 68 H84', nodes: [[16,24,8,1], [84,68,8]] },
  { d: 'M12 76 H40 L76 40 V20 M12 58 H34 L56 36', nodes: [[76,20,8,1], [56,36,8]] },
  { d: 'M10 30 H34 L50 46 H82 V74 M10 18 H40 L56 34 H72 L82 46', nodes: [[82,74,8,1], [82,46,8]] },
  { d: 'M10 80 H76 M10 66 H36 L68 34 M36 80 L48 68', nodes: [[76,80,8], [68,34,8,1], [48,68,6]] },
  { d: 'M10 50 H36 L58 28 H80 M36 50 L58 72 H80 M58 28 V14', nodes: [[80,28,8,1], [80,72,8], [58,14,6]] },
]

// Draw each fragment once; the loop only copies bitmaps
export function createSprites(dpr) {
  const px = Math.ceil(CONFIG.size * 1.2 * dpr)
  return FRAGMENTS.map(({ d, nodes }) => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = px
    const ctx = canvas.getContext('2d')
    ctx.scale(px / 120, px / 120)
    ctx.translate(10, 10) // room for glow
    ctx.strokeStyle = CONFIG.stroke
    ctx.lineWidth = 3
    ctx.lineCap = ctx.lineJoin = 'round'
    ctx.stroke(new Path2D(d))
    for (const [x, y, r, glow] of nodes) {
      if (glow) {
        const halo = ctx.createRadialGradient(x, y, r, x, y, r * 2.6)
        halo.addColorStop(0, `rgba(133,206,209,${CONFIG.glow})`)
        halo.addColorStop(1, 'rgba(133,206,209,0)')
        ctx.fillStyle = halo
        ctx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6)
      }
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fillStyle = CONFIG.stroke
      ctx.fill()
      ctx.beginPath()
      ctx.arc(x - r * 0.2, y - r * 0.25, r * 0.35, 0, Math.PI * 2)
      ctx.fillStyle = '#fff'
      ctx.fill()
    }
    return canvas
  })
}
