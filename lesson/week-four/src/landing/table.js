// Orthographic camera. x and y are the same 0–100 board coordinates used for analysis.
// The vertical dimension is only used for the board and the replay, never as measured data.
import { box, line, shape, text, rand, mono } from '../shared/art.js'
import { analyse, groups } from './model.js'
export const palette = [
  ['#ff7347', '#f54e29', '#a4321c', '#612316'],
  ['#51d2ff', '#0090e4', '#0b5893', '#0c325c'],
  ['#83ef98', '#17b066', '#02743d', '#114e37'],
]
const tau = Math.PI * 2
export { camera } from './projection.js'
function gradient(c, x, y, u, v, colors) {
  const fill = c.createLinearGradient(x, y, u, v)
  colors.forEach((value, i) => fill.addColorStop(i / (colors.length - 1), value))
  return fill
}
function disc(c, x, y, r, col, edge = '', width = 1) {
  c.beginPath()
  c.arc(x, y, r, 0, tau)
  if (col) {
    c.fillStyle = col
    c.fill()
  }
  if (edge) {
    c.lineWidth = width
    c.strokeStyle = edge
    c.stroke()
  }
}
// A stitched cloth marker has a thin rim, a raised face and a contact shadow.
function cushion(c, i, k, x, y, lift, cam, selected, flagged, best) {
  const p = palette[i]
  const wide = best ? 3.35 : selected ? 2.38 : 1.84
  const rnd = (((i * 137 + k * 11) % 9) - 4) * 0.15
  c.save()
  cam.onPlane(c)
  c.translate(x + lift * 0.23 + 0.52, y + lift * 0.25 + 0.74)
  c.rotate(rnd)
  const shade = c.createRadialGradient(0, 0, 1, 0, 0, wide * 1.82 + lift * 0.12)
  shade.addColorStop(0, '#071e45a0')
  shade.addColorStop(1, '#06143500')
  disc(c, 0, 0, wide * 1.88 + lift * 0.12, shade)
  c.restore()
  for (const j of [0, 1]) {
    c.save()
    cam.onPlane(c, lift + (j ? 1.1 : 0))
    c.translate(x, y)
    c.rotate(rnd)
    c.scale(wide, wide)
    const rr = [0.55, 1, 0.25][i],
      edge = j ? p[2] : p[3]
    box(
      c,
      -1,
      -1,
      2,
      2,
      rr,
      gradient(c, -0.9, -1, 0.5, 1, j ? ['#fff8df', p[0], p[1], p[1], p[2]] : [p[1], edge, p[2], p[3]]),
      edge,
      0.044,
    )
    if (j) {
      c.setLineDash([0.12, 0.09])
      box(c, -0.82, -0.82, 1.64, 1.64, rr * 0.87, '', '#fff9e2ad', 0.07)
      c.setLineDash([])
      box(c, -0.99, -0.99, 1.98, 1.98, rr, '', '#fff8', 0.063)
      if (flagged) {
        line(
          c,
          [
            [-0.8, -0.8],
            [0.8, 0.8],
          ],
          '#2c2127',
          0.25,
        )
        line(
          c,
          [
            [-0.8, 0.8],
            [0.8, -0.8],
          ],
          '#2c2127',
          0.25,
        )
      } else if (best || selected) text(c, k + 1, 0, 0.04, 1.14, 'white', 780, 'center', 1.3, mono)
    }
    c.restore()
  }
}
function tray(c, cam) {
  const { w, h } = cam
  const bg = c.createRadialGradient(w * 0.54, h * 0.26, 0, w * 0.54, h * 0.28, w * 0.65)
  bg.addColorStop(0, '#284963')
  bg.addColorStop(0.73, '#162d43')
  bg.addColorStop(1, '#0e2237')
  box(c, 0, 0, w, h, 0, bg)
  for (let y = 10; y < h; y += 19) for (let x = 9; x < w; x += 19) disc(c, x, y, 0.77, '#c6f1ff23')
  // Laminated sides. The same rotated footprint is projected at each height.
  for (let z = -4; z <= 0; z += 0.25) {
    c.save()
    cam.onPlane(c, z)
    if (z === -4) {
      c.shadowOffsetY = h * 0.048
      c.shadowBlur = h * 0.075
      c.shadowColor = '#021120bb'
    }
    const material =
      z < -3.25
        ? '#0c2435'
        : z === -3
          ? '#53cdc6'
          : z < -0.8
            ? gradient(c, -2, 0, 107, 12, ['#3b6d7a', '#183b51', '#427887', '#122936'])
            : z < 0
              ? '#b4d8d1'
              : '#ecdbb6'
    box(c, -4, -4, 108, 108, 3.6, material)
    c.restore()
  }
  c.save()
  cam.onPlane(c)
  box(
    c,
    -4,
    -4,
    108,
    108,
    3.6,
    gradient(c, 0, 0, 65, 110, ['#fffce7', '#f8f1da', '#eee6d2']),
    '#ffffffeb',
    0.42,
  )
  box(c, -0.6, -0.6, 101.2, 101.2, 0.32, '', '#baa483', 0.16)
  box(c, 0, 0, 100, 100, 0.18, '#fff9ec', '#35585e', 0.25)
  for (let n = 0; n <= 100; n++) {
    const w = n % 10 === 0 ? 0.95 : n % 5 === 0 ? 0.64 : 0.28
    for (const t of [0, 100]) {
      const b = t === 0 ? -1 : 1
      line(
        c,
        [
          [n, t],
          [n, t + w * b],
        ],
        '#47656d',
        0.104,
      )
      line(
        c,
        [
          [t, n],
          [t + w * b, n],
        ],
        '#47656d',
        0.104,
      )
    }
    if (n % 10 === 0) {
      text(c, '' + n / 10, n, 102.17, 1.66, '#2d4e54', 650, 'center', 3, mono)
      text(c, '' + n / 10, -2.24, n, 1.66, '#2d4e54', 650, 'center', 3, mono)
    }
  }
  for (const [x, y] of [
    [-2, -2],
    [102, -2],
    [-2, 102],
    [102, 102],
  ]) {
    disc(
      c,
      x,
      y,
      0.72,
      gradient(c, x - 0.5, y - 0.7, x + 0.4, y + 0.7, ['#fff', '#aec4be', '#5c7a7e']),
      '#426060',
      0.1,
    )
    line(
      c,
      [
        [x - 0.31, y + 0.31],
        [x + 0.31, y - 0.31],
      ],
      '#596561',
      0.2,
    )
  }
  c.restore()
}
function ink(c, cam, s, groupsInView, best) {
  c.save()
  cam.onPlane(c)
  c.beginPath()
  c.rect(0, 0, 100, 100)
  c.clip()
  const [x, y] = s.target
  const fills = [
    '#f5b137',
    '#ffd66e',
    '#fff4bd',
    '#84c8c3',
    '#afdcd5',
    '#d5eeeb',
    '#e5f0e9',
    '#fffbef',
    '#fbf6e8',
    '#fffaf1',
  ]
  for (let j = 10; j >= 1; j--) {
    disc(c, x, y, j * 5, fills[j - 1], j === 3 ? '#d49534' : '#77979c', j % 2 ? 0.145 : 0.215)
  }
  for (let n = 0; n <= 10; n++) {
    const color = n % 5 ? '#16486132' : '#16486158'
    line(
      c,
      [
        [10 * n, 0],
        [10 * n, 100],
      ],
      color,
      0.128,
    )
    line(
      c,
      [
        [0, 10 * n],
        [100, 10 * n],
      ],
      color,
      0.128,
    )
  }
  // Faint printed grain, seeded so it stays fixed when rotating.
  const r = rand(884)
  c.fillStyle = '#533e1e17'
  for (let n = 0; n < 3100; n++) c.fillRect(r() * 100, r() * 100, 0.13, 0.13)
  if (!best)
    for (const { a, i } of groupsInView) {
      const [u, v] = a.mean
      c.setLineDash([1.2, 1.05])
      disc(c, u, v, a.rms, palette[i][1] + '17', palette[i][1], 0.51)
      c.setLineDash([])
      line(
        c,
        [
          [x, y],
          [u, v],
        ],
        palette[i][2],
        0.52,
        [1.1, 1],
      )
    }
  disc(c, x, y, 2.7, '#fffdf2', '#103747', 0.42)
  disc(c, x, y, 1.02, '#193847')
  for (let t = 0; t < 4; t++) {
    c.save()
    c.translate(x, y)
    c.rotate((t * tau) / 4)
    line(
      c,
      [
        [0, 1.9],
        [0, 4.2],
      ],
      '#123949',
      0.45,
    )
    c.restore()
  }
  c.restore()
}
function pointer(c, cam, anch, i, best, side) {
  const [x, y] = cam.project(...anch)
  const radius = Math.min(15.7, Math.max(10, cam.w / 51)),
    r = radius
  const dy = i === 0 ? -1 : i === 1 ? -1 : 1
  const px = Math.max(r + 6, Math.min(cam.w - r - 6, x + (side || 1) * r * (i === 0 ? 3.3 : 2.9)))
  const py = Math.max(r + 6, Math.min(cam.h - r - 6, y + dy * r * (i === 0 ? 2.96 : 3.92)))
  line(
    c,
    [
      [x, y],
      [px, py],
    ],
    '#fffdf1ec',
    3.2,
  )
  line(
    c,
    [
      [x, y],
      [px, py],
    ],
    palette[i][2],
    1.7,
  )
  if (!best)
    shape(
      c,
      [
        [x, y - 4.7],
        [x + 4.7, y],
        [x, y + 4.7],
        [x - 4.7, y],
      ],
      '#fff',
      palette[i][2],
      1.8,
    )
  disc(c, px, py, r + 1.4, '#fffffa')
  disc(c, px, py, r, palette[i][2])
  text(c, groups[i], px, py + 0.4, r * 1.12, '#fff', 730, 'center', 2 * r, mono)
}
export function scene(c, s, cam, opt) {
  const { best, progress, focus } = opt
  const hits = []
  const sets = s.sets
    .map((g, i) => {
      const rows = g.map((row, k) => ({ ...row, k })).filter((x) => !x.why || !s.hide)
      const a = analyse(rows, s.target)
      return { a, i, rows }
    })
    .filter((d) => s.visible[d.i] && d.a)
  tray(c, cam)
  ink(c, cam, s, sets, best || progress < 10)
  for (const { i, rows, a } of sets) {
    const bestIndex = a.distances.indexOf(a.min)
    rows.forEach(({ p, k, why }, index) => {
      if (best && bestIndex !== index) return
      if (!best && k >= Math.ceil(progress)) return
      const u = Math.min(1, progress - k)
      const air = !best && progress < 10 && u < 0.83
      const t = air ? u / 0.83 : 1
      const lift = air ? 63 * t * (1 - t) : 0
      const [x, y] = air ? [50 + (p[0] - 50) * t + (i === 0 ? -34 : 34) * (1 - t), 98 + (p[1] - 98) * t] : p
      const selected = focus === k
      const screen = cam.project(x, y, lift)
      if (air) {
        const trail = []
        for (let m = 0; m < 13; m++) {
          const v = Math.max(0, t - 0.013 * m)
          trail.push(
            cam.project(
              50 + (p[0] - 50) * v + (i === 0 ? -34 : 34) * (1 - v),
              98 + (p[1] - 98) * v,
              63 * v * (1 - v),
            ),
          )
        }
        line(c, trail, palette[i][1] + 'b6', 4)
      }
      hits.push({ i, k, x, y, lift, screen, selected, why, point: p, best })
    })
  }
  hits.sort((a, b) => Number(a.selected) - Number(b.selected) || a.screen[1] - b.screen[1])
  for (const { i, k, x, y, lift, selected, why } of hits) {
    c.save()
    if (focus !== null && !selected) c.globalAlpha = 0.3
    cushion(c, i, k, x, y, lift, cam, selected, !!why, best)
    c.restore()
  }
  if (progress === 10 && focus === null)
    for (const { i, a, rows } of sets)
      pointer(c, cam, best ? rows[a.distances.indexOf(a.min)].p : a.mean, i, best, i === 1 ? -1 : 1)
  if (focus !== null)
    for (const entry of hits.filter((d) => d.selected))
      pointer(c, cam, entry.point, entry.i, true, entry.i === 1 ? -1 : 1)
  return hits
}
