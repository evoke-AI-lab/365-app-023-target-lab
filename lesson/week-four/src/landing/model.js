// World coordinates are hundredths of the side of a square. (0,0) is top left.
// Display distances divide by ten. One display unit is one cell.
export const groups = ['A', 'B', 'C']
export const sample = [
  [
    [50, 50],
    [19, 25],
    [33, 77],
    [71, 62],
    [83, 44],
    [45, 14],
    [70, 24],
    [25, 53],
    [86, 84],
    [39, 64],
  ],
  [
    [23, 43],
    [35, 40],
    [27, 40],
    [32, 37],
    [22, 33],
    [29, 46],
    [32, 43],
    [27, 35],
    [34, 33],
    [25, 39],
  ],
  [
    [48, 53],
    [53, 45],
    [44, 44],
    [54, 50],
    [48, 48],
    [45, 52],
    [51, 43],
    [56, 55],
    [47, 42],
    [50, 50],
  ],
]
const pt = (p, max) =>
  Array.isArray(p) && p.length === 2 && p.every((v) => Number.isFinite(v) && v >= 0 && v <= max)
const len = (x, y) => Math.hypot(x[0] - y[0], x[1] - y[1])
export function quad(c) {
  if (!Array.isArray(c) || c.length !== 4 || !c.every((p) => pt(p, 1))) return null
  for (let i = 0; i < 4; i++) {
    const p = c[i],
      u = c[(i + 1) % 4],
      v = c[(i + 2) % 4]
    if ((u[0] - p[0]) * (v[1] - p[1]) - (u[1] - p[1]) * (v[0] - p[0]) < 0.002 || len(p, u) < 0.04) return null
  }
  const [[x, y], [x1, y1], [x2, y2], [x3, y3]] = c,
    dx = x1 - x2,
    ex = x3 - x2,
    dy = y1 - y2,
    ey = y3 - y2,
    rx = x - x1 + x2 - x3,
    ry = y - y1 + y2 - y3,
    det = dx * ey - ex * dy,
    g = (rx * ey - ex * ry) / det,
    h = (dx * ry - rx * dy) / det
  const m = [x1 * (1 + g) - x, x3 * (1 + h) - x, x, y1 * (1 + g) - y, y3 * (1 + h) - y, y, g, h]
  if (Math.min(1 + g, 1 + h, 1 + g + h) < 0.035 || Math.max(g, h, g + h) > 30) return null
  return m
}
export function map([a, b, c, d, e, f, g, h], u, v) {
  const z = g * u + h * v + 1
  return [(a * u + b * v + c) / z, (d * u + e * v + f) / z]
}
export function unmap([a, b, c, d, e, f, g, h], x, y) {
  const A = a - x * g,
    B = b - x * h,
    D = d - y * g,
    E = e - y * h,
    z = A * E - B * D
  return [((x - c) * E - B * (y - f)) / z, (A * (y - f) - (x - c) * D) / z]
}
export const batch = (i) => sample[i].map((p) => ({ p: p.slice(), why: '' }))
export function initial() {
  return {
    sets: [batch(0), batch(1), []],
    target: [50, 50],
    change: '',
    reflection: '',
    current: 0,
    visible: [true, true, false],
    hide: false,
    source: ['demo', 'demo', 'blank'],
  }
}
export function analyse(list, target, hide = false) {
  const data = list.filter((row) => !hide || !row.why),
    n = data.length
  if (!n) return null
  const mean = [0, 1].map((d) => data.reduce((sum, { p }) => sum + p[d], 0) / n)
  const distances = data.map(({ p }) => len(p, target))
  const rms = Math.sqrt(data.reduce((sum, { p }) => sum + len(p, mean) ** 2, 0) / n)
  const bias = len(mean, target)
  return {
    n,
    mean,
    rms,
    bias,
    min: Math.min(...distances),
    distance: distances.reduce((u, v) => u + v, 0) / n,
    distances,
  }
}
export function canAdd(s, i) {
  return s.sets[i].length < 10 && (i !== 2 || !!s.change.trim())
}
export function clean(s) {
  if (
    !s ||
    !Array.isArray(s.sets) ||
    s.sets.length !== 3 ||
    !pt(s.target, 100) ||
    !Array.isArray(s.visible) ||
    s.visible.length !== 3 ||
    !s.visible.every((v) => typeof v === 'boolean') ||
    !s.visible.some(Boolean)
  )
    return null
  if (
    ![0, 1, 2].includes(s.current) ||
    typeof s.hide !== 'boolean' ||
    typeof s.change !== 'string' ||
    s.change.length > 75 ||
    typeof s.reflection !== 'string' ||
    s.reflection.length > 175
  )
    return null
  if (
    !Array.isArray(s.source) ||
    s.source.length !== 3 ||
    s.source.some(
      (v) => !['demo', 'blank', 'manual', 'rectified', 'preset', 'modified', 'practice', 'case'].includes(v),
    )
  )
    return null
  if (
    s.sets.some(
      (list) =>
        !Array.isArray(list) ||
        list.length > 10 ||
        list.some(
          (row) =>
            !pt(row?.p, 100) ||
            typeof row.why !== 'string' ||
            row.why.length > 80 ||
            (row.why !== '' && !row.why.trim()),
        ),
    )
  )
    return null
  if (s.sets[2].length && !s.change.trim()) return null
  const sets = s.sets.map((list) => list.map(({ p, why }) => ({ p: [...p], why })))
  const source = s.source.map((name, i) => {
    if (name === 'preset' || name === 'demo') {
      if (
        sets[i].length !== 10 ||
        sets[i].some(({ p }, j) => p[0] !== sample[i][j][0] || p[1] !== sample[i][j][1])
      )
        return 'modified'
    }
    if (name === 'blank' && sets[i].length) return 'manual'
    return name
  })
  return { ...Object.fromEntries(Object.keys(initial()).map((k) => [k, s[k]])), sets, source }
}

// A second, unsolved activity for the same classroom. No student data in its URL.
export function nextLesson() {
  const a = initial()
  const teamA = [
    [48, 48],
    [52, 52],
    [50, 50],
    [49, 50],
    [50, 48],
    [52, 50],
    [50, 53],
    [50, 49],
    [49, 50],
    [97, 95],
  ]
  const teamB = [
    [39, 50],
    [67, 50],
    [53, 63],
    [53, 37],
    [60, 44],
    [46, 56],
    [58, 58],
    [48, 42],
    [45, 42],
    [61, 58],
  ]
  a.sets = [teamA, teamB, []].map((team) => team.map((p) => ({ p, why: '' })))
  a.source = ['case', 'case', 'blank']
  return a
}

// A target can move to any point of [0,100]². The distance from a fixed point
// never exceeds its distance to its furthest corner. The best miss is bounded
// by the smallest such upper bound. The ruler therefore stays fixed while dragging.
export function measureLimit(state) {
  const furthest = ([x, y]) => Math.hypot(Math.max(x, 100 - x), Math.max(y, 100 - y))
  const maxima = state.sets.map((list) => {
    const used = list.filter((o) => !state.hide || !o.why)
    if (!used.length) return 0
    const { mean, rms } = analyse(used, [50, 50])
    return Math.max(furthest(mean), rms, Math.min(...used.map((o) => furthest(o.p))))
  })
  return Math.max(...maxima) > 100 ? 150 : 100
}
// A real class can submit identical spreads, or observations too close to
// distinguish at the displayed precision. Do not mark a displayed tie wrong.
export function visibleWinners(entries) {
  const rounded = entries.map((x) => Number((x.stat.rms / 10).toFixed(2)))
  const minimum = Math.min(...rounded)
  return entries.filter((_, i) => rounded[i] === minimum)
}
