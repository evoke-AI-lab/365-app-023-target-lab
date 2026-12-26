import { test, expect } from 'vitest'
// @ts-expect-error Editable JavaScript for this lesson.
import * as model from './model.js'
const { initial, quad, map, unmap, analyse, clean } = model
test('perspective roundtrip and invalid corner order', () => {
  const q = quad([
    [0.1, 0.14],
    [0.81, 0.23],
    [0.89, 0.9],
    [0.23, 0.72],
  ])
  for (let i = 0; i <= 10; i++) {
    const [x, y] = unmap(q, ...map(q, i / 10, 0.45))
    expect(x).toBeCloseTo(i / 10, 8)
    expect(y).toBeCloseTo(0.45, 8)
  }
  expect(
    quad([
      [0, 0],
      [1, 1],
      [1, 0],
      [0, 1],
    ]),
  ).toBeNull()
})
test('retargeting changes bias but preserves spread and all raw trials', () => {
  const s = initial(),
    before = analyse(s.sets[1], s.target),
    after = analyse(s.sets[1], before.mean)
  expect(after.bias).toBe(0)
  expect(after.rms).toBe(before.rms)
  s.sets[0][1].why = 'A bump'
  expect(analyse(s.sets[0], s.target, true).n).toBe(9)
  expect(s.sets[0].length).toBe(10)
  expect(clean({ ...s, target: [1, 101] })).toBeNull()
})
