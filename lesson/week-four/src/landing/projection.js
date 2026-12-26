// Inverse of the ground plane, with the origin at the top left in board coordinates.
export function camera(w, h, angle, tilt) {
  const co = Math.cos(angle),
    si = Math.sin(angle),
    k = Math.sin(tilt),
    z = Math.cos(tilt)
  const reach = 55.6 * (Math.abs(co) + Math.abs(si))
  const scale = Math.min((0.92 * w) / (2 * reach), (0.904 * h) / (2 * reach * k + 5 * z))
  const x0 = w * 0.5,
    y0 = h * 0.5 - scale * z * 1.3
  const project = (x, y, lift = 0) => [
    x0 + ((x - 50) * co - (y - 50) * si) * scale,
    y0 + (((x - 50) * si + (y - 50) * co) * k - lift * z) * scale,
  ]
  const inverse = (x, y) => [
    (co * (x - x0) + (si * (y - y0)) / k) / scale + 50,
    ((co * (y - y0)) / k - si * (x - x0)) / scale + 50,
  ]
  const onPlane = (c, lift = 0) => {
    const [x, y] = project(0, 0, lift)
    c.transform(scale * co, scale * si * k, -scale * si, scale * co * k, x, y)
  }
  return { project, inverse, scale, onPlane, k, z, w, h }
}

export function locatePin(items, point, renderedWidth) {
  const radius = Math.max(2.65, Math.min(6, (16 * 120) / renderedWidth))
  let best = -1,
    distance = radius
  items.forEach(({ p }, i) => {
    const d = Math.hypot(point[0] - p[0], point[1] - p[1])
    if (d <= distance) {
      distance = d
      best = i
    }
  })
  return best
}
export function framePoint(x, y, w, h) {
  const p = [x / w, y / h].map((n) => 120 * n - 10)
  if (p.some((a) => !Number.isFinite(a) || a < -0.5 || a > 100.5)) return null
  return p.map((v) => Math.min(100, Math.max(0, Math.round(v * 10) / 10)))
}
