// viewBox 800x800. a=fixed anchor (behind portrait), c1/c2=curve controls, n=node
export const CIRCUITS = [
  { id: 'tl', a: [250,230], c1: [180,230], c2: [190,130], n: [85,140], branch: [120,200] },
  { id: 'ml', a: [220,390], c1: [160,390], c2: [130,330], n: [45,335] },
  { id: 'bl', a: [230,560], c1: [150,560], c2: [170,650], n: [80,650] },
  { id: 'tr', a: [550,210], c1: [620,210], c2: [610,100], n: [720,100] },
  { id: 'mr', a: [590,370], c1: [660,370], c2: [660,290], n: [750,280], branch: [745,360] },
  { id: 'br', a: [580,540], c1: [660,540], c2: [640,630], n: [735,620] },
]
export const BRANCH_T = 0.3
export const bezier = (a, b, c, d, t) => {
  const u = 1 - t
  return [0, 1].map(i => u*u*u*a[i] + 3*u*u*t*b[i] + 3*u*t*t*c[i] + t*t*t*d[i])
}
// Corner of the 45° bend (same geometry as the cursor fragments)
export const joint = (a, d) => [d[0] - Math.sign(d[0] - a[0]) * Math.abs(d[1] - a[1]), d[1]]
// Point on the horizontal + 45° path at fraction t of its length
export const along = (a, _b, _c, d, t) => {
  const j = joint(a, d)
  const h = Math.abs(j[0] - a[0])
  const diag = Math.hypot(d[0] - j[0], d[1] - j[1])
  const dist = t * (h + diag)
  return dist <= h
    ? [a[0] + Math.sign(j[0] - a[0]) * dist, a[1]]
    : [j[0] + (d[0] - j[0]) * (dist - h) / diag, j[1] + (d[1] - j[1]) * (dist - h) / diag]
}
export const curve = (a, _b, _c, d) => `M${a} H${joint(a, d)[0]} L${d}`
export const twig = (s, e) =>
  `M${s} H${e[0] - Math.sign(e[0] - s[0]) * Math.abs(e[1] - s[1])} L${e}`

// Polyline -> SVG path with soft rounded corners (like the reference traces)
export const roundedPath = (points, r = 16) => {
  let d = `M${points[0]}`
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1]
    const [cx, cy] = points[i]
    const [nx, ny] = points[i + 1]
    const inLen = Math.hypot(cx - px, cy - py) || 1
    const outLen = Math.hypot(nx - cx, ny - cy) || 1
    const cr = Math.min(r, inLen / 2, outLen / 2)
    const ax = cx - ((cx - px) / inLen) * cr
    const ay = cy - ((cy - py) / inLen) * cr
    const bx = cx + ((nx - cx) / outLen) * cr
    const by = cy + ((ny - cy) / outLen) * cr
    d += ` L${ax},${ay} Q${cx},${cy} ${bx},${by}`
  }
  const [lx, ly] = points[points.length - 1]
  return `${d} L${lx},${ly}`
}

// Glowing traces around the portrait, matched to the reference artwork.
// `node` = glowing ring terminal, `strong` = bigger halo, `spark` = bright dot on the line,
// `dot` = solid pale-aqua terminal, `fadeIn` = soft start where it leaves the hair.
export const TRACES = [
  // left side
  { id: 'l1', points: [[120, 150], [240, 150], [300, 210], [325, 210]], color: '#4CB8D4', node: [120, 150] },
  { id: 'l2', points: [[100, 345], [200, 345], [290, 255], [322, 255]], color: '#5CC8DE', node: [100, 345] },
  { id: 'l3', points: [[120, 560], [160, 560], [200, 600], [225, 600], [260, 565]], color: '#3FB2D0', node: [120, 560], strong: true },
  // right side
  { id: 'r1', points: [[715, 120], [752, 120], [800, 72]], color: '#3E9EB9', node: [715, 120] },
  { id: 'r2', points: [[655, 235], [720, 235], [764, 191], [800, 191]], color: '#2F8CA8' },
  { id: 'r3', points: [[660, 285], [710, 285], [752, 243], [800, 243]], color: '#4FC0DA', spark: [757, 238] },
  { id: 'r4', points: [[670, 345], [766, 345]], color: '#E8F9FD', dot: [774, 345] },
  { id: 'r5', points: [[752, 410], [690, 472]], color: '#8FD4E4', node: [752, 410] },
  { id: 'r6', points: [[668, 522], [750, 440], [800, 440]], color: '#6BC9DF' },
  { id: 'r7', points: [[676, 579], [750, 505], [800, 505]], color: '#4CB8D4' },
  { id: 'r8', points: [[756, 610], [716, 610], [692, 634]], color: '#8FD4E4', node: [756, 610] },
]

// Glowing beam across the lower-right of the portrait, matched to the reference.
// Coordinates are portrait pixels (1008x1560): it enters at the left lapel near the
// bottom and rises to the right edge at pocket height, with the disc on the sleeve.
export const BEAM = { from: [0, 1516], to: [1008, 1182], node: [843, 1237] }

// Faint orbit arcs in the background
export const ORBITS = [
  { cx: 120, cy: 560, r: 90, opacity: 0.55 },
  { cx: 120, cy: 560, r: 160, opacity: 0.45 },
  { cx: 120, cy: 560, r: 240, opacity: 0.35 },
  { cx: 440, cy: 540, r: 400, opacity: 0.3 },
  { cx: 470, cy: 580, r: 500, opacity: 0.22 },
]
