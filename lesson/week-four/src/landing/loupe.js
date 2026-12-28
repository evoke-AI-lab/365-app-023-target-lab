// The photo, plot and saved marks all share the same 60–660 px aperture.
// The lens is only an aid to read the original board. It never serialises an image.
import { listen } from '../shared/ui.js'
import { locatePin, framePoint } from './projection.js'
function focusAt(board, p, lens) {
  const x = 60 + 6 * p[0],
    y = 60 + 6 * p[1]
  const c = lens.querySelector('canvas').getContext('2d')
  c.clearRect(0, 0, 240, 240)
  c.fillStyle = '#142b38'
  c.fillRect(0, 0, 240, 240)
  c.imageSmoothingQuality = 'high'
  // A 2 × 2 cell crop centred under the finger, right up to the four edges.
  c.drawImage(board, x - 60, y - 60, 120, 120, 0, 0, 240, 240)
  c.beginPath()
  c.arc(120, 120, 13, 0, Math.PI * 2)
  for (const [a, b] of [
    [1, 0],
    [0, -1],
    [-1, 0],
    [0, 1],
  ]) {
    c.moveTo(120 + a * 13, 120 + b * 13)
    c.lineTo(120 + a * 70, 120 + b * 70)
  }
  c.lineCap = 'round'
  c.lineWidth = 7
  c.strokeStyle = '#ffffff'
  c.stroke()
  c.lineWidth = 3
  c.strokeStyle = '#092d3e'
  c.stroke()
  lens.querySelector('b').textContent = p.map((v) => (v / 10).toFixed(2)).join(' , ')
  lens.classList.toggle('atRight', p[0] < 50)
  lens.hidden = false
}
export function precision(board, { lens, items, selected, canPlace, choose, commit, guide }) {
  let pointer = null
  const location = (e) => {
    const r = board.getBoundingClientRect()
    return framePoint(e.clientX - r.left, e.clientY - r.top, r.width, r.height)
  }
  const cancel = () => {
    pointer = null
    lens.hidden = true
  }
  listen(board, 'pointerdown', (e) => {
    if (pointer !== null || !e.isPrimary || e.button !== 0) return
    const at = location(e)
    if (!at) return
    board.setPointerCapture(e.pointerId)
    pointer = e.pointerId
    if (selected >= 0 || canPlace) focusAt(board, at, lens)
  })
  listen(board, 'pointermove', (e) => {
    if (pointer !== e.pointerId || (!canPlace && selected < 0)) return
    const p = location(e)
    if (p) focusAt(board, p, lens)
    else lens.hidden = true
  })
  listen(board, 'pointerup', (e) => {
    if (pointer !== e.pointerId) return
    const at = location(e)
    cancel()
    if (!at) return
    if (selected < 0 && !canPlace) {
      const idx = locatePin(items, at, board.getBoundingClientRect().width)
      if (idx >= 0) choose(idx)
      else guide()
    } else commit(at)
  })
  for (const evt of ['pointercancel', 'lostpointercapture'])
    listen(board, evt, (e) => {
      if (pointer === e.pointerId) cancel()
    })
}
