import { dot, line, text, box, surface, shape, label } from '../shared/art.js'
import { groups, analyse, map, quad, sample } from './model.js'
export const colors = ['#f15034', '#1278d3', '#007353']
export const pale = ['#ffdacf', '#c8eaff', '#c1f0db']
export const demoCorners = [
  [0.235, 0.074],
  [0.898, 0.19],
  [0.837, 0.939],
  [0.071, 0.811],
]
const aperture = ([x, y]) => [60 + 6 * x, 60 + 6 * y]
function pin(c, x, y, i, k, cross = false) {
  c.save()
  c.translate(x, y)
  c.rotate((((k * 7 + i * 13) % 9) - 4) * 0.08)
  c.shadowColor = '#1a284b55'
  c.shadowBlur = 8
  c.shadowOffsetY = 5
  const grad = c.createLinearGradient(0, -17, 0, 17)
  grad.addColorStop(0, pale[i])
  grad.addColorStop(0.14, colors[i])
  grad.addColorStop(0.85, colors[i])
  grad.addColorStop(1, '#2e314e')
  box(c, -16, -16, 32, 32, [9, 16, 4][i], grad, '#ffffff', 2)
  c.shadowColor = 'transparent'
  c.setLineDash([3, 2])
  box(c, -12, -12, 24, 24, [7, 12, 3][i], '', '#fff9', 1)
  c.setLineDash([])
  c.rotate(-(((k * 7 + i * 13) % 9) - 4) * 0.08)
  text(c, k + 1, 0, 0.4, 15, 'white', 730, 'center')
  if (cross)
    line(
      c,
      [
        [-19, -19],
        [19, 19],
      ],
      '#162b39',
      4,
    )
  c.restore()
}
export function board(c, s, view = 'all', pic = null, pick = -1) {
  const paper = c.createLinearGradient(0, 0, 720, 720)
  paper.addColorStop(0, '#fffdf8')
  paper.addColorStop(1, '#f6f0dd')
  box(c, 0, 0, 720, 720, 0, paper)
  const [x, y] = aperture(s.target)
  const isEdit = view === 'edit'
  if (pic && isEdit) c.drawImage(pic, 60, 60, 600, 600)
  c.save()
  box(c, 60, 60, 600, 600, 0, '#fff0')
  c.clip()
  if (!pic || !isEdit) {
    for (let i = 5; i > 0; i--) {
      dot(c, x, y, i * 60, ['', '#f9d082', '#ffe3ad', '#f9ebcc', '#fdf6df', '#fffaf0'][i], '#d3b576', 2)
    }
  }
  for (let i = 0; i <= 10; i++) {
    const ink = i % 5 === 0 ? '#46566c55' : '#46566c26'
    line(
      c,
      [
        [60 + i * 60, 60],
        [60 + i * 60, 660],
      ],
      ink,
      1.5,
    )
    line(
      c,
      [
        [60, 60 + i * 60],
        [660, 60 + i * 60],
      ],
      ink,
      1.5,
    )
  }
  const entries = s.sets
    .map((g, i) => ({ g, i, a: analyse(g, s.target, s.hide) }))
    .filter(({ i, a }) => (isEdit ? i === s.current : a && s.visible[i]))
  if (!isEdit && view !== 'best')
    for (const { a, i } of entries) {
      const [u, v] = aperture(a.mean)
      dot(c, u, v, a.rms * 6, colors[i] + '16')
      c.setLineDash([8, 6])
      dot(c, u, v, a.rms * 6, '', colors[i] + 'bc', 2.7)
      c.setLineDash([])
      line(
        c,
        [
          [x, y],
          [u, v],
        ],
        colors[i],
        3,
        [5, 6],
      )
    }
  c.restore()
  box(c, 60, 60, 600, 600, 0, '', '#314658', 2)
  for (let i = 0; i <= 10; i++) {
    for (const a of [31, 689]) {
      text(c, String(i), a, i * 60 + 60, 16, '#465464', 650, 'center')
      text(c, String(i), i * 60 + 60, a, 16, '#465464', 650, 'center')
    }
  }
  dot(c, x, y, 13, 'white', '#283b4c', 3)
  line(
    c,
    [
      [x - 25, y],
      [x + 25, y],
    ],
    '#25364c',
    3,
  )
  line(
    c,
    [
      [x, y - 25],
      [x, y + 25],
    ],
    '#25364c',
    3,
  )
  for (const { g, i, a } of entries) {
    let count = -1
    g.forEach(({ p, why }, k) => {
      if (!isEdit && s.hide && why) return
      count++
      if (view === 'best' && count !== a.distances.indexOf(a.min)) return
      const [u, v] = aperture(p)
      if (isEdit && pick === k) dot(c, u, v, 25, '#ffd07583', '#141f35', 3)
      pin(c, u, v, i, k, !!why)
    })
  }
  if (!isEdit && view !== 'best')
    for (const { i, a } of entries) {
      const [u, v] = aperture(a.mean)
      shape(
        c,
        [
          [u, v - 10],
          [u + 10, v],
          [u, v + 10],
          [u - 10, v],
        ],
        'white',
        colors[i],
        3,
      )
      label(c, groups[i], u + 22, v - 15, colors[i], 'white', 15)
    }
}
export function samplePhoto() {
  const can = surface(1080, 825),
    c = can.getContext('2d'),
    q = quad(demoCorners)
  const proj = (x, y) => map(q, x, y).map((a, i) => a * (i ? 825 : 1080))
  box(c, 0, 0, 1080, 825, 0, '#c99868')
  for (let i = 0; i < 26; i++)
    line(
      c,
      [
        [0, i * 34],
        [1080, i * 34 + 80],
      ],
      i % 3 === 0 ? '#77432055' : '#ffffff33',
      3,
    )
  c.shadowColor = '#53301077'
  c.shadowOffsetY = 21
  c.shadowBlur = 32
  shape(c, [proj(0, 0), proj(1, 0), proj(1, 1), proj(0, 1)], '#fffcf1')
  c.shadowColor = 'transparent'
  for (let i = 0; i <= 10; i++) {
    line(c, [proj(0, i / 10), proj(1, i / 10)], '#36475c91', 1.7)
    line(c, [proj(i / 10, 0), proj(i / 10, 1)], '#36475c91', 1.7)
  }
  for (let i = 1; i < 6; i++) {
    const pts = Array.from({ length: 181 }, (_, j) =>
      proj(0.5 + i * 0.1 * Math.cos((j * Math.PI) / 90), 0.5 + i * 0.1 * Math.sin((j * Math.PI) / 90)),
    )
    line(c, pts, '#df8146', 3)
  }
  sample[0].forEach(([x, y], j) => pin(c, ...proj(x / 100, y / 100), 0, j))
  return can
}
// The stored mapping goes from output square to input, so every output pixel has a source.
export function rectify(photo, m, size = 900) {
  const n = surface(size, size),
    c = n.getContext('2d'),
    inCtx = photo.getContext('2d')
  const w = photo.width,
    h = photo.height,
    src = inCtx.getImageData(0, 0, w, h).data
  const dest = c.createImageData(size, size)
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const [u, v] = map(m, (x + 0.5) / size, (y + 0.5) / size)
      const start =
        4 *
        (Math.min(h - 1, Math.max(0, Math.floor(v * h))) * w +
          Math.min(w - 1, Math.max(0, Math.floor(u * w))))
      const out = 4 * (y * size + x)
      for (let ch = 0; ch < 4; ch++) dest.data[out + ch] = src[start + ch]
    }
  c.putImageData(dest, 0, 0)
  return n
}
export function handles(c, photo, anchors, pick) {
  const w = photo.width,
    h = photo.height
  c.drawImage(photo, 0, 0)
  const corners = anchors.map(([x, y]) => [x * w, y * h])
  const m = quad(anchors),
    r = w / 41
  if (m) {
    const xy = (x, y) => map(m, x, y).map((v, i) => v * (i ? h : w))
    for (let i = 1; i <= 9; i++) {
      line(c, [xy(0, i * 0.1), xy(1, i * 0.1)], '#006fc174', w / 700)
      line(c, [xy(i * 0.1, 0), xy(i * 0.1, 1)], '#006fc174', w / 700)
    }
  }
  line(c, [...corners, corners[0]], m ? '#004dad' : '#e14026', r * 0.16)
  corners.forEach(([x, y], i) => {
    dot(c, x, y, r, i === pick ? '#fa5224' : '#005db7', '#fff', 3)
    text(c, i + 1, x, y, r, 'white', 700, 'center')
  })
}
