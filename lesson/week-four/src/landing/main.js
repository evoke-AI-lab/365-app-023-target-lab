// icons: PencilLine Crosshair Target Camera Focus ChartScatter ScanLine FlaskConical TableProperties Grip Table2 Box
import {
  $,
  $$,
  cleanup,
  icon,
  resize,
  btn,
  ib,
  tx,
  esc,
  chosen,
  segments,
  modal,
  listen,
  page,
  toast,
  show,
  run,
  clamp,
} from '../shared/ui.js'
import { precision } from './loupe.js'
import { scene, camera } from './table.js'
import { poster, fit, text, box, dot, line, coords } from '../shared/art.js'
import { photo, invalidPhoto, photoInput, confirm, csv } from '../shared/local.js'
import {
  nextLesson,
  initial,
  clean,
  canAdd,
  groups,
  batch,
  analyse,
  quad,
  measureLimit,
  visibleWinners,
} from './model.js'
import { board, colors, handles, samplePhoto, rectify, demoCorners } from './draw.js'
let correction = null
let conceal = false
let angle = -0.395,
  tilt = 0.683,
  flat = false,
  predicted = null,
  focus = null,
  replay = null,
  previousAim = null
let s = initial(),
  view = 'all',
  pick = -1,
  pictures = [null, null, null],
  pending = null,
  anchors = [],
  active = 0,
  fromDemo = false
const fmt = (x) => (x / 10).toFixed(2),
  pt = (p) => p.map(fmt).join(', '),
  idx = () => s.current,
  activeSet = () => s.sets[idx()]
const names = () => ({
  case: tx("k49c6666e1c12"),
  demo: tx("k52619b49f163"),
  practice: tx("k34a51e5ecdd7"),
  modified: tx("k87a28ede300c"),
  manual: tx("kc77e8d2ce292"),
  rectified: tx("k7bbc4413ea51"),
  blank: tx("k7cea09991b5b"),
  preset: tx("k4fb7aa79efbd"),
})
const stats = (i) => analyse(s.sets[i], s.target, s.hide)
function flags(i) {
  return `<b class="flag" style="background:${colors[i]}">${groups[i]}</b>`
}
function batches(key = 'current') {
  return `<div class="chooseBatch">${groups.map((l, i) => `<button data-act="${key}:${i}" ${chosen(key === 'visible' ? s.visible[i] : i === idx())} style="--team:${colors[i]}">${flags(i)}<span>${s.sets[i].length}/10</span></button>`).join('')}</div>`
}
function plot(mode) {
  return `<div class="labPlot"><div class="paperGrid"><canvas id="target" width="720" height="720" role="img" aria-label="${tx("kb1cb3b8b14fc")}"></canvas>${mode === 'edit' ? '<div id="loupe" aria-hidden="true" hidden><canvas width="240" height="240"></canvas><b></b></div>' : ''}</div><div class="ruler"><span>${mode === 'edit' ? tx("kb5fb9f46e205") : tx("kaf82ffd19d9c")}</span><span class="num">⊕ ${pt(s.target)}</span></div></div>`
}
function badges() {
  return groups
    .map((name, i) =>
      s.sets[i].length || i < 2
        ? `<button data-act="visible:${i}" class="keyTeam team${i}" ${chosen(s.visible[i])} aria-label="${tx("k09fa44bae524")} ${name}"><i></i>${name}</button>`
        : '',
    )
    .join('')
}
function scoreStrip(i, limit) {
  const a = stats(i)
  if (!s.visible[i]) return ''
  const values = a
    ? view === 'best'
      ? [[tx("kf7e552e153ca"), a.min]]
      : [
          [tx("kdb4dd553fdb2"), a.bias],
          [tx("k47589d0c3647"), a.rms],
        ]
    : []
  return `<article class="scoreCard team${i}"><div class="teamLine"><span class="teamGlyph">${groups[i]}</span><div><strong>${names()[s.source[i]]}</strong><small>${a?.n || 0} / 10</small></div>${ib('edit:' + i, tx("k3363fed053ca") + ' ' + groups[i], 'PencilLine', 'ghost')}</div>
 ${
   a
     ? `<div class="measureValues" ${conceal ? 'aria-hidden="true"' : ''}>${values.map(([name, v], k) => `<div class="measureUnit"><span>${name}</span><strong class="num" data-val="${i}-${k}">${fmt(v)}</strong><i><i style="width:${(v / limit) * 100}%"></i></i></div>`).join('')}</div>
 ${view === 'all' ? btn('centre:' + i, tx("kfd125c82e993"), 'Crosshair', 'shiftAim small', chosen(a.bias < 0.001) + ' aria-label="' + tx("k7dea81055cb6") + ' ' + groups[i] + '"') : ''}`
     : btn('edit:' + i, tx("k418d93dd3976"), 'Plus', 'stretch')
 }
 </article>`
}
function query() {
  const valid = groups
    .map((g, i) => ({ g, i, stat: stats(i) }))
    .filter((d) => s.visible[d.i] && d.stat?.n >= 2)
  if (!valid.length || valid.length === 1)
    return `<div class="experimentQuestion"><h3>${tx("kadf210224cec")}</h3><p>${tx("k102dd70b768f")}</p>${btn('_tab:edit', tx("k65303759a6f1"), 'Plus', 'solid')}</div>`
  const bests = visibleWinners(valid)
  const names = bests.map((x) => x.g).join(' / ')
  const score = fmt(bests[0].stat.rms)
  const good = bests.some((g) => g.i === predicted)
  const evidence =
    bests.length > 1
      ? tx(
          names + ' 組顯示的散布半徑均為 ' + score + ' 格。以目前的精確度，未能分辨哪一組更集中。',
          names + ' all display a spread of ' + score + ' cells. At this precision they are tied.',
        )
      : tx(
          names + ' 組的分散程度最小，只有 ' + score + ' 格。即使未正中靶心，落點也可以十分集中。',
          names + ' has the smallest spread at ' + score + ' cells. A tight group can still be off target.',
        )
  const result = predicted !== null && view !== 'best'
  const note = previousAim && stats(previousAim.i)
  const extra = note
    ? `${groups[previousAim.i]}　${tx("k9cab284f0651")} ${fmt(previousAim.value)} → ${fmt(note.bias)}　${tx("k44911c184bb1")} ${fmt(note.rms)}`
    : null
  return `<div class="experimentQuestion ${result ? 'solved' : ''}">
 <div class="challengeTop"><span>${extra ? tx("kf5f76ea7e39c") : result ? tx("k64b2a815d895") : conceal || view === 'best' ? tx("kcbd893201d73") : tx("k7ba155180066")}</span>${result || extra ? btn('guessReset', tx("kaa9ff3b11804"), 'RotateCcw', 'ghost small') : ''}</div>
 <h3>${extra ? tx("k133b01340505") : result ? (good ? tx("k78b504d429b6") : tx("k67d49e054d6f")) : tx("k5a6dd8483873")}</h3>
 ${extra || result ? `<p class="resultEvidence">${extra || evidence}</p>` : `<div class="chooseGuess">${valid.map(({ g, i }) => btn('guess:' + i, g + tx("k1e88a00a283a"), '', 'team' + i)).join('')}</div><p>${view === 'best' ? tx("k937c46994d7c") : tx("ke17c7cbd90bc")}</p>`}
 </div>`
}
function compare() {
  const limit = measureLimit(s)
  return `<div class="labTitle"><div><h2>${tx("k71c3259931d6")}</h2><span>${tx("k90e49d54d590")}</span></div>
 ${segments(
   'view',
   [
     ['best', tx("k241cc62fcfae")],
     ['all', tx("ke1616310892b")],
   ],
   view,
 )}</div>
 <div class="arenaLayout">
 <div class="landingArena">
  <div class="tableHeader"><div class="arenaGroups">${badges()}</div>
  ${segments(
    'angle',
    [
      ['depth', tx("k8c3035ed021f"), 'Box'],
      ['top', tx("kcf9614a9ec9a"), 'ScanLine'],
    ],
    flat ? 'top' : 'depth',
  )}
  </div>
  <canvas id="target" tabindex="0" width="1120" height="700" role="img" aria-label="${tx("kc1accf9907ee")}"></canvas>
  <div class="arenaCaption"><span id="inspectHit">${icon(flat ? 'Crosshair' : 'Move', 15)}${flat ? tx("kbea6b44beb78") : tx("k4e51e208cc51")}</span>${ib('homeCam', tx("k6815d04b7c5b"), 'RotateCcw', 'ghost')}</div>
  <div class="replayBar">${ib('replay', tx("k28861c97b93a"), 'Play', 'replay')}
   <div class="tenSteps">${Array.from({ length: 10 }, (_, i) => `<button data-act="inspect:${i}" ${chosen(focus === i)} aria-label="${tx("k5c1c1ecb253d")} ${i + 1}"><b>${i + 1}</b></button>`).join('')}</div>
   ${ib('allSteps', tx("k3dbcec1e5130"), 'Grip', 'ghost resetSteps', chosen(focus === null))}
  </div>
 </div>
 <aside class="dataSheet">
   ${query()}
   <div class="measureHead"><h3>${tx("k58a026a06541")} <small>0–${limit / 10} ${tx("k01362284635b")}</small></h3>
   ${btn('cover', conceal ? tx("k696598392b8e") : tx("k1efb1bc49b81"), conceal ? 'Eye' : 'EyeOff', 'ghost small', chosen(conceal))}</div>
   <div class="reads ${conceal ? 'concealed' : ''}">${groups.map((_, i) => scoreStrip(i, limit)).join('')}</div>
   <div class="labActions">${btn('restore', tx("kbe16ec2ea469"), 'Target', 'ghost small', pt(s.target) === '5.00, 5.00' ? 'disabled' : '')}${btn('details', tx("k893fe2b4d68b"), 'Table2', 'ghost small')}</div>
   <div class="labNext">${btn('photo', tx("kec471a58c6b7"), 'Camera')}${btn('change', tx("kd6b2bfee9615"), 'FlaskConical', 'solid')}</div>
 </aside>
 </div>`
}
function compareNumbers() {
  const used = [0, 1, 2].map((i) => (s.visible[i] ? stats(i) : null))
  if (!used.some(Boolean)) return ''
  const max = Math.max(0.1, ...used.flatMap((a) => (a ? [a.rms, a.bias] : [])))
  const part = (n, k) =>
    `<span class="part ${k}"><b>${fmt(n)}</b><i aria-hidden="true" style="--level:${(100 * n) / max}%"></i></span>`
  return `<section class="evidenceStrip" aria-label="${tx("ka168d9df69b5")}">
 <div class="evidenceTitle"><strong>${tx("k8e2fe2e078f1")}</strong><span>${tx("kdb4dd553fdb2")}</span><span>${tx("k6e2cf1e0ac4f")}</span></div>
 ${used.map((a, i) => (a ? `<div class="evidenceNumbers"><div>${flags(i)} ${a.n} / ${s.sets[i].length}</div>${part(a.bias, 'bias')}${part(a.rms, 'spread')}</div>` : '')).join('')}
 <p>${tx("kd5c4298e2b5d")}</p></section>`
}
function edit() {
  const i = idx(),
    items = activeSet(),
    sel = items[pick],
    done = items.length === 10,
    blocked = i === 2 && !s.change
  const field = (a, x) =>
    `<label class="field"><span>${a}</span><input id="coord${a}" type="number" inputmode="decimal" min="0" max="10" step=".01" value="${fmt(x)}"></label>`
  const sample = ['demo', 'case', 'preset'].includes(s.source[i])
  const question = blocked
    ? tx("k0f7fb4e54e37")
    : sel
      ? tx('更正第 ' + (pick + 1) + ' 次落點', 'Move landing ' + (pick + 1))
      : done
        ? tx("k85f43da5e746")
        : tx('記錄第 ' + (items.length + 1) + ' 次落點', 'Mark landing ' + (items.length + 1))
  const guide = blocked
    ? tx("kdf3cb03334cc")
    : sel
      ? tx("k0ce9dd716877")
      : done
        ? tx("k1ecd1ad0acf9")
        : tx("kb64338d459fc")
  return `<div class="titleRow recordTitle"><div><h2>${question}</h2></div>${batches()}</div><div class="labGrid pointRecord"><div class="instrument">
  <p class="boardHint">${icon('Crosshair', 17)} ${guide}</p>${plot('edit')}</div><div class="panel pad stack recordSheet">
 <div class="actions between"><h3>${flags(i)} ${names()[s.source[i]]} · ${items.length}/10</h3>${blocked ? '' : btn('clear', sample ? tx("ka54f0170f506") : tx("k698600696112"), sample ? 'Plus' : 'Trash2', sample ? 'small solid' : 'small', items.length || pictures[i] ? '' : 'disabled')}</div>
 ${blocked ? btn('change', tx("k4b2381b74a1c"), 'FlaskConical', 'solid') : ''}
  <div class="actions">${btn('photo', tx("kd52a7275297f"), 'Camera', 'tinted')}${btn('details', tx("k62cfbd732057"), 'TableProperties')}</div>
 <div class="trialSummary"><strong>${tx("k4e07f9735263")}</strong><span class="note">${sel ? tx('已選第 ' + (pick + 1) + ' 次', 'Selected ' + (pick + 1)) : tx("k92cc738d7b1d")}</span></div>
 <div class="trials">${Array.from({ length: 10 }, (_, j) => btn('trial:' + j, j + 1 + (items[j]?.why ? ' ×' : ''), '', '', chosen(j === pick) + (j >= items.length ? ' disabled' : ''))).join('')}</div>
 <div class="coords">${field('X', sel?.p[0] ?? 50)}${field('Y', sel?.p[1] ?? 50)}${btn('add', sel ? tx("kb127a78e2c81") : tx("kd526c811f509"), sel ? 'Check' : 'Plus', 'solid', !sel && !canAdd(s, i) ? 'disabled' : '')}</div>
 <div class="actions">${sel ? btn('reason', sel.why ? tx("k44456344f612") : tx("ka8d2d6d45f82"), 'CircleAlert') : ''}${sel ? btn('trial:-1', tx("kb0b28ebb2fce")) : correction && correction.items === items && correction.at >= 0 ? btn('undoCorrection', tx("k50e31938a25b"), 'Undo2') : btn('undo', tx("k2b3fbcd757e8"), 'Undo2', '', !items.length ? 'disabled' : '')}${btn('compare', tx("k940d51a2f046"), 'ChartScatter', 'tinted')}</div>
 <p class="note">${tx("k432bf617024c")}</p>
 </div></div>`
}
function design() {
  return `<div class="titleRow"><h2>${tx("ka693a23748c0")}</h2></div><div class="labGrid changeTrial">${plot('all')}<div class="stack">${compareNumbers()}<section class="panel pad stack trialCard"><div class="over">${tx("kb5f4ac99e3f6")}</div>
 ${s.change ? `<h3>${esc(s.change)}</h3>${btn('edit:2', tx("ka4d681c7099c"), 'Plus', 'solid')}${btn('restartC', tx("k6babcb4a7485"), 'RotateCcw')}` : `<label class="field"><span>${tx("kfcac3262814f")}</span><input id="change" maxlength="75" placeholder="${tx("k2b240444ef41")}"></label>${btn('lock', tx("k6b9cadb08c40"), 'ArrowRight', 'solid')}${btn('demo', tx("k2d91831ca8b8"), 'FlaskConical')}`}
 <label class="field"><span>${tx("k12233eb06b1f")}</span><textarea id="reflection" rows="3" maxlength="175">${esc(s.reflection)}</textarea></label>
 <div class="actions">${btn('compare', tx("k9e2af7032c49"), 'ChartScatter')}${btn('_export', tx("k314ff31db281"), 'FileDown', 'tinted')}</div></section>
 ${btn('details', tx("kd11ebfde53bb"), 'Table2')}</div></div>`
}

function measureBoard() {
  const pane = $('#target')
  if (!pane) return
  board(pane.getContext('2d'), s, page() === 'edit' ? 'edit' : view, pictures[idx()], pick)
}
function gamepad() {
  const canvas = $('#target')
  let cam,
    marks = [],
    handle = 0,
    progress = 10,
    moving = null,
    on = false,
    start = 0,
    last = 0
  const limit = measureLimit(s)
  const caption = $('#inspectHit')
  const baseCaption = caption.innerHTML
  const play = $('[data-act="replay"]')
  function sync() {
    const elapsed = progress === 10 ? 10 : Math.floor(progress)
    const subset =
      focus === null
        ? []
        : s.sets
            .map((g, i) =>
              s.visible[i] && g[focus] && !(s.hide && g[focus].why)
                ? groups[i] + '  ' + fmt(Math.hypot(g[focus].p[0] - s.target[0], g[focus].p[1] - s.target[1]))
                : '',
            )
            .filter(Boolean)
    if (progress !== 10)
      caption.textContent =
        tx("kf21379852d41") + '   ' + Math.min(10, elapsed + 1) + ' / 10'
    else if (focus !== null)
      caption.textContent =
        focus +
        1 +
        '　·　' +
        (conceal
          ? tx("kbb0dabc5dd86")
          : (subset.join('　') || tx("k68b2c409acb6")) +
            (subset.length ? tx("k6680c0f56db8") : ''))
    else caption.innerHTML = baseCaption
    $$('.tenSteps button').forEach((b, i) => {
      b.setAttribute('aria-pressed', '' + (focus === i || (progress !== 10 && elapsed === i)))
      b.classList.toggle('mutedStep', progress !== 10 && i > elapsed)
    })
    $('.resetSteps').setAttribute('aria-pressed', '' + (focus === null && progress === 10))
    play.innerHTML = icon(on ? 'Pause' : 'Play')
    play.setAttribute(
      'aria-label',
      on ? tx("k9019de5d4611") : progress < 10 ? tx("k72f4f2f946eb") : tx("k28861c97b93a"),
    )
    play.title = play.getAttribute('aria-label')
  }
  function paint() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    if (!w || !h) return
    cam = camera(w, h, flat ? 0 : angle, flat ? Math.PI / 2 : tilt)
    const ctx = fit(canvas, w, h, Math.min(2.4, Math.max(1.65, window.devicePixelRatio)))
    marks = scene(ctx, s, cam, { best: view === 'best', progress, focus })
  }
  function tick(t) {
    progress = Math.min(10, (t - start) / 720)
    if (progress === 10) {
      on = false
      cancelAnimationFrame(handle)
    }
    if (last !== Math.floor(progress)) {
      last = Math.floor(progress)
      sync()
    }
    paint()
    if (on) handle = requestAnimationFrame(tick)
  }
  function pause() {
    cancelAnimationFrame(handle)
    on = false
  }
  function select(which) {
    pause()
    progress = 10
    focus = which === focus ? null : which
    paint()
    sync()
  }
  function toggle() {
    if (on) {
      pause()
      sync()
      return
    }
    if (view === 'best') {
      view = 'all'
      show()
      replay.toggle()
      return
    }
    focus = null
    if (progress === 10) progress = 0
    start = performance.now() - progress * 720
    on = true
    sync()
    handle = requestAnimationFrame(tick)
  }
  replay = { toggle, select }
  cleanup(() => {
    pause()
    replay = null
  })
  resize(canvas, paint)
  sync()
  const xy = (e) => coords(e, canvas)
  function position(e) {
    const pt = xy(e)
    const pair = cam.inverse(...pt).map((v) => clamp(Math.round(v * 10) / 10, 0, 100))
    s.target = pair
    paint()
    caption.textContent = tx("k7edf482fd168") + '　' + pair.map(fmt).join(' , ')
    for (const n of $$('[data-val]')) {
      const [i, k] = n.dataset.val.split('-').map(Number)
      const a = stats(i)
      const v = view === 'best' ? a.min : k ? a.rms : a.bias
      n.textContent = fmt(v)
      n.nextElementSibling.firstElementChild.style.width = (100 * v) / limit + '%'
    }
  }
  listen(canvas, 'pointerdown', (e) => {
    if (!cam || !e.isPrimary || e.button !== 0) return
    const [x, y] = xy(e)
    const origin = cam.project(...s.target)
    moving = {
      x,
      y,
      angle,
      tilt,
      aim: flat && Math.hypot(x - origin[0], y - origin[1]) < Math.max(20, cam.scale * 5),
      dragged: false,
      target: [...s.target],
    }
    canvas.setPointerCapture(e.pointerId)
  })
  listen(canvas, 'pointermove', (e) => {
    if (!moving || !canvas.hasPointerCapture(e.pointerId)) return
    const [x, y] = xy(e)
    if (!moving.dragged && Math.hypot(x - moving.x, y - moving.y) < 3) return
    moving.dragged = true
    if (moving.aim) position(e)
    else if (!flat) {
      angle = moving.angle + ((x - moving.x) * 4) / cam.w
      tilt = clamp(moving.tilt + ((y - moving.y) * 1.4) / cam.h, 0.37, 1.48)
      paint()
    }
  })
  listen(canvas, 'pointercancel', () => {
    if (moving?.aim) {
      s.target = moving.target
      show()
    }
    moving = null
  })
  listen(canvas, 'pointerup', (e) => {
    if (!moving) return
    const m = moving
    moving = null
    if (m.dragged) {
      if (m.aim) {
        previousAim = null
        show()
      }
      return
    }
    const [x, y] = xy(e)
    const hits = marks
      .map((d) => ({ ...d, r: Math.hypot(d.screen[0] - x, d.screen[1] - y) }))
      .sort((a, b) => a.r - b.r)
    if (hits[0] && hits[0].r < Math.max(13, cam.scale * 4.5) && view !== 'best') select(hits[0].k)
    else if (flat && (!hits[0] || hits[0].r > Math.max(13, cam.scale * 3))) {
      const pt = cam.inverse(x, y)
      if (pt.every((n) => n >= 0 && n <= 100)) {
        position(e)
        previousAim = null
        show()
      }
    } else select(null)
  })
  listen(canvas, 'keydown', (e) => {
    if (e.key === ' ') {
      e.preventDefault()
      toggle()
      return
    }
    if (!e.key.startsWith('Arrow')) return
    e.preventDefault()
    const sign = ['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : -1
    const vertical = ['ArrowDown', 'ArrowUp'].includes(e.key)
    if (flat) {
      const i = +vertical
      s.target[i] = clamp(s.target[i] + sign * (e.shiftKey ? 10 : 1), 0, 100)
      previousAim = null
      show()
    } else {
      if (vertical) tilt = clamp(tilt + 0.09 * sign, 0.37, 1.48)
      else angle += 0.16 * sign
      paint()
    }
  })
}
function mount() {
  if (page() === 'compare') gamepad()
  else measureBoard()
  if (page() === 'edit') {
    precision($('#target'), {
      lens: $('#loupe'),
      items: activeSet(),
      selected: pick,
      canPlace: canAdd(s, idx()),
      choose: (index) => {
        pick = index
        show()
      },
      guide: () =>
        toast(
          idx() === 2 && !s.change
            ? tx("k8659528f768f")
            : tx("kbd73a45043fe"),
        ),
      commit: add,
    })
  }
  listen($('#reflection'), 'input', (e) => (s.reflection = e.target.value))
}
function add(values) {
  const i = idx()
  if (!values.every((x) => Number.isFinite(x) && x >= -0.5 && x <= 100.5))
    return toast(tx("k0ccca6226754"))
  const p = values.map((x) => clamp(Math.round(x * 10) / 10, 0, 100))
  if (pick !== -1) {
    correction = { items: activeSet(), at: pick, p: activeSet()[pick].p, source: s.source[i] }
    activeSet()[pick].p = p
  } else if (canAdd(s, i)) {
    correction = null
    activeSet().push({ p, why: '' })
  } else return toast(tx("k44296523e90f"))
  s.source[i] = ['demo', 'preset', 'modified', 'case'].includes(s.source[i])
    ? 'modified'
    : s.source[i] === 'practice'
      ? 'practice'
      : pictures[i]
        ? 'rectified'
        : 'manual'
  pick = -1
  show()
}
function records() {
  modal(
    tx("kca7725f33308"),
    `<div class="stack"><div class="actions between">${btn('hide', s.hide ? tx("kbe1cbbffd31c") : tx("k3ffd037c1a90"), s.hide ? 'Eye' : 'EyeOff', 'tinted', chosen(s.hide))}${btn('csv', tx("k012baf9b9fa2"), 'FileDown')}</div><p class="note">${tx("kf1467d6c2f99")}</p>${groups.map((g, i) => `<section><h3>${g}　${names()[s.source[i]]}</h3><div class="rawlist">${s.sets[i].map(({ p, why }, j) => `<button data-act="locate:${i}:${j}" class="${why ? 'flagged' : ''}"><b>${j + 1}</b><span>${pt(p)}</span><span>↗ ${fmt(Math.hypot(p[0] - s.target[0], p[1] - s.target[1]))}</span>${why ? '<em>' + esc(why) + '</em>' : ''}</button>`).join('')}</div></section>`).join('')}</div>`,
    true,
  )
}
function calibrate() {
  modal(
    tx("kf4c3a3870797"),
    `<div class="stack"><div class="actions">${btn('local', tx("k4edaa9568ffd"), 'Camera', 'solid')}${btn('loadDemo', tx("kfb556481179e"), 'ScanLine')}${photoInput}</div><p class="note">${tx("k9e0bec1da021")}</p>
 <canvas id="align" width="${pending.width}" height="${pending.height}" tabindex="0" aria-label="${tx("k955707ed9fbe")}"></canvas>
 <div class="actions between"><div class="seg">${[1, 2, 3, 4].map((j) => btn('anchor:' + (j - 1), String(j), '', '', chosen(active === j - 1))).join('')}</div>${btn('calibrate', tx("k37e5f4859c05"), 'Focus', 'solid')}</div>
 <p id="validity" role="status"></p></div>`,
    true,
  )
  const can = $('#align')
  const xy = (e) => coords(e, can).map((x, i) => clamp(x / (i ? can.clientHeight : can.clientWidth), 0, 1))
  function shift(e) {
    anchors[active] = xy(e)
    renderAlign()
  }
  can.onpointerdown = (e) => {
    const pos = xy(e),
      near = anchors.findIndex((a) => Math.hypot(a[0] - pos[0], a[1] - pos[1]) < 0.067)
    if (near !== -1) active = near
    can.setPointerCapture(e.pointerId)
    if (near === -1) shift(e)
    else renderAlign()
  }
  can.onpointermove = (e) => {
    if (can.hasPointerCapture(e.pointerId)) shift(e)
  }
  can.onkeydown = (e) => {
    if (!e.key.startsWith('Arrow')) return
    e.preventDefault()
    const p = anchors[active],
      axis = ['ArrowUp', 'ArrowDown'].includes(e.key) ? 1 : 0
    p[axis] = clamp(
      p[axis] + (['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : -1) * (e.shiftKey ? 0.02 : 0.002),
      0,
      1,
    )
    renderAlign()
  }
  $('#photoFile').onchange = async (e) => {
    if (!e.target.files[0]) return
    try {
      const image = await photo(e.target.files[0])
      if (!e.target.isConnected || !$('#sheet').open) return
      pending = image
      fromDemo = false
      anchors = [
        [0.07, 0.07],
        [0.93, 0.07],
        [0.93, 0.93],
        [0.07, 0.93],
      ]
      active = 0
      calibrate()
    } catch {
      invalidPhoto()
    }
  }
  renderAlign()
}
function renderAlign() {
  handles($('#align').getContext('2d'), pending, anchors, active)
  anchors.forEach((a, i) =>
    $('[data-act="anchor:' + i + '"]').setAttribute('aria-pressed', String(active === i)),
  )
  const valid = !!quad(anchors)
  $('[data-act="calibrate"]').disabled = !valid
  $('#validity').textContent = valid
    ? tx("ka99f061a9f5e")
    : tx("k7ebf47f4be5c")
}
function previewRect() {
  const m = quad(anchors)
  if (!m) return
  const pic = rectify(pending, m)
  modal(
    tx("kaa316a609b5e"),
    `<div class="stack"><canvas id="rectified" width="900" height="900"></canvas><p>${tx("k986dcf2823dc")}</p>${batches('place')}<div class="actions">${btn('backAlign', tx("kf449601e772f"), 'ArrowLeft')}${btn('applyPhoto', tx("k3b44f3f09ab0"), 'Check', 'solid')}</div></div>`,
  )
  $('#rectified').getContext('2d').drawImage(pic, 0, 0)
}
function resetBatch(i) {
  correction = null
  s.sets[i] = []
  s.source[i] = 'blank'
  pictures[i] = null
  pick = -1
}
function editGroup(i, j = -1) {
  previousAim = null
  focus = null
  predicted = null
  s.current = i
  pick = j
  s.visible[i] = true
  show('edit', true)
}
function action(a, v, rest) {
  const i = idx(),
    j = +v
  if (a === 'angle') {
    flat = v === 'top'
    show()
  }
  if (a === 'homeCam') {
    angle = -0.395
    tilt = 0.683
    flat = false
    focus = null
    show()
  }
  if (a === 'cover') {
    conceal = !conceal
    if (conceal) {
      predicted = null
      previousAim = null
    }
    show()
  }
  if (a === 'guess') {
    conceal = false
    predicted = j
    view = 'all'
    focus = null
    previousAim = null
    show()
  }
  if (a === 'guessReset') {
    conceal = true
    predicted = null
    previousAim = null
    focus = null
    show()
  }
  if (a === 'replay') replay?.toggle()
  if (a === 'allSteps') {
    if (view === 'best') {
      view = 'all'
      focus = null
      show()
    } else replay?.select(null)
  }
  if (a === 'inspect') {
    if (view === 'best') {
      view = 'all'
      focus = j
      show()
    } else replay?.select(j)
  }
  if (a === 'view') {
    focus = null
    predicted = null
    previousAim = null
    view = v
    show()
  }
  if (a === 'compare') {
    view = 'all'
    show('compare', true)
  }
  if (a === 'change') {
    view = 'all'
    focus = null
    predicted = null
    previousAim = null
    show('change', true)
  }
  if (a === 'current' || a === 'edit' || a === 'locate') editGroup(j, rest?.length ? +rest[0] : -1)
  if (a === 'visible') {
    previousAim = null
    predicted = null
    focus = null
    if (s.visible[j] && s.visible.filter(Boolean).length === 1)
      return toast(tx("kd5b20cc83853"))
    s.visible[j] = !s.visible[j]
    show()
  }
  if (a === 'centre') {
    conceal = false
    previousAim = { i: j, value: stats(j).bias }
    focus = null
    s.target = [...stats(j).mean]
    show()
  }
  if (a === 'restore') {
    previousAim = null
    focus = null
    s.target = [50, 50]
    show()
  }
  if (a === 'trial') {
    pick = pick === j ? -1 : j
    show()
  }
  if (a === 'undoCorrection' && correction?.items === activeSet()) {
    activeSet()[correction.at].p = correction.p
    s.source[i] = correction.source
    correction = null
    pick = -1
    show()
  }
  if (a === 'undo') {
    correction = null
    activeSet().pop()
    if (['demo', 'preset', 'case'].includes(s.source[i])) s.source[i] = 'modified'
    show()
  }
  if (a === 'clear')
    confirm(
      tx('重新記錄 ' + groups[i] + ' 組？', 'Restart group ' + groups[i] + '?'),
      tx("ka5c3283757e8"),
      'cleared',
      tx("kb1608521c877"),
    )
  if (a === 'cleared') {
    resetBatch(i)
    show()
  }
  if (a === 'add') {
    const p = ['X', 'Y'].map((k) => $('#coord' + k).valueAsNumber * 10)
    if (p.some((x) => !Number.isFinite(x) || x < 0 || x > 100))
      return toast(tx("kcfb58f52853f"))
    add(p)
  }
  if (a === 'reason') {
    const row = activeSet()[pick]
    if (row.why) {
      row.why = ''
      show()
      return
    }
    modal(
      tx("k725e60668684"),
      `<label class="field"><span>${tx("kf72d2034d9ed")}</span><input data-first id="why" maxlength="80"></label><p id="whyError" role="alert"></p><div class="actions">${btn('flag', tx("k082e539e7b7b"), 'Check', 'solid')}</div>`,
    )
  }
  if (a === 'flag') {
    const why = $('#why').value.trim()
    if (!why) {
      $('#whyError').textContent = tx("k222f7c14a31f")
      return
    }
    activeSet()[pick].why = why
    s.hide = true
    pick = -1
    show()
  }
  if (a === 'details') records()
  if (a === 'hide') {
    previousAim = null
    predicted = null
    focus = null
    s.hide = !s.hide
    show()
    records()
  }
  if (a === 'csv')
    csv('DD365-023', [
      [
        'batch',
        'trial',
        'source',
        'x',
        'y',
        'target_x',
        'target_y',
        'distance',
        'included',
        'reason',
        'change',
      ],
      ...s.sets.flatMap((g, i) =>
        g.map(({ p, why }, n) => [
          groups[i],
          n + 1,
          s.source[i],
          ...p.map((x) => x / 10),
          ...s.target.map((x) => x / 10),
          Math.hypot(p[0] - s.target[0], p[1] - s.target[1]) / 10,
          !(why && s.hide),
          why,
          i === 2 ? s.change : '',
        ]),
      ),
    ])
  if (a === 'lock' || a === 'demo') {
    const val =
      a === 'lock'
        ? $('#change').value.trim()
        : tx("k909b05dd54ca")
    if (!val) return toast(tx("ka1a03305e007"))
    s.change = val
    s.visible = [true, true, true]
    if (a === 'demo') {
      s.sets[2] = batch(2)
      s.source[2] = 'preset'
      view = 'all'
      show('compare', true)
    } else editGroup(2)
  }
  if (a === 'restartC')
    confirm(
      tx("k181f704fcec5"),
      tx("k60ae447754ef"),
      'newC',
      tx("k14558989f478"),
    )
  if (a === 'newC') {
    s.change = s.reflection = ''
    resetBatch(2)
    show()
  }
  if (a === 'photo' || a === 'loadDemo') {
    pending = samplePhoto()
    fromDemo = true
    active = 0
    anchors = demoCorners.map((x) => [...x])
    calibrate()
  }
  if (a === 'anchor') {
    active = j
    renderAlign()
    $('#align').focus({ preventScroll: true })
  }
  if (a === 'local') $('#photoFile').click()
  if (a === 'calibrate' || a === 'place') {
    if (a === 'place') s.current = j
    previewRect()
  }
  if (a === 'backAlign') calibrate()
  if (a === 'applyPhoto') {
    if (i === 2 && !s.change) return toast(tx("kb1ac4d10c81f"))
    const pic = $('#rectified')
    resetBatch(i)
    pictures[i] = pic
    s.source[i] = fromDemo ? 'practice' : 'rectified'
    pending = null
    editGroup(i)
  }
}

function output() {
  const rows = []
  s.sets.forEach((g, i) => {
    const a = stats(i)
    if (!g.length) return
    rows.push([
      groups[i] + ' · ' + names()[s.source[i]],
      a
        ? tx("keaba2221218b") +
          fmt(a.bias) +
          tx("k4ba354790634") +
          fmt(a.rms) +
          tx("k2e215e96dc9b") +
          a.n +
          '/' +
          g.length
        : tx("k22797f19d411"),
    ])
    rows.push([
      tx("k165232be6600"),
      g.map(({ p, why }, k) => k + 1 + ' (' + pt(p) + ')' + (why ? ' *' : '')).join('　'),
    ])
    g.forEach(({ why }, k) => {
      if (why) rows.push([groups[i] + (k + 1) + ' *', why])
    })
  })
  if (s.change) rows.push([tx("kd9a6522bbc95"), s.change])
  if (s.reflection) rows.push([tx("k033f15139b55"), s.reflection])
  return poster({
    heading: tx("k7933583aa362"),
    tag:
      tx("k302077af3b79") +
      pt(s.target) +
      '　·　' +
      (s.hide ? tx("k8a7ff461b403") : tx("kb88e9c085fcc")),
    color: '#135d60',
    height: 674,
    art(c, w, h) {
      c.save()
      c.scale(h / 720, h / 720)
      board(c, { ...s, visible: [true, true, true] })
      c.restore()
      groups.forEach((g, i) => {
        const a = stats(i),
          y = 39 + i * 203
        dot(c, 742, y + 8, 16, colors[i])
        text(c, g + '    ' + (a?.n || 0) + '/10', 778, y + 8, 27, '#072a36', 740)
        if (!a) return
        text(c, tx("kffdc455b4c75"), 729, y + 60, 20, '#526869')
        a.distances.forEach((x, j) => {
          box(
            c,
            730 + 40 * j,
            y + 150 - Math.min(73, x * 0.52),
            25,
            Math.max(2, Math.min(73, x * 0.52)),
            4,
            colors[i],
          )
        })
        line(
          c,
          [
            [727, y + 155],
            [1130, y + 155],
          ],
          '#9fadb2',
          1.5,
        )
      })
    },
    rows,
    credit: tx("ka567bbb85710"),
  })
}
function help() {
  return {
    intro: tx("k0aaa6de96084"),
    steps: [
      [
        tx("k7197d1b6f842"),
        tx("k714d3eb78d68"),
      ],
      [
        tx("k940d51a2f046"),
        tx("kf6e60749e4e8"),
      ],
      [
        tx("k1dc6b04ba412"),
        tx("kcaee24ac11c0"),
      ],
    ],
    limit: tx("k1d2d0ebbe6e9"),
    sources: [['香港科學館｜投枝有道', 'https://hk.science.museum/tc/web/scm/event/fsc2027.html']].concat([
      ['NIST · Bias and accuracy', 'https://www.itl.nist.gov/div898/handbook/mpc/section1/mpc113.htm'],
      [
        'OpenCV · Perspective transformation',
        'https://docs.opencv.org/4.9.0/dd/d52/tutorial_js_geometric_transformations.html',
      ],
    ]),
    credit: tx("k29656ca6d050"),
  }
}
function changeState(v) {
  correction = null
  conceal = false
  previousAim = null
  focus = null
  predicted = null
  angle = -0.395
  tilt = 0.683
  flat = false
  s = v
  pick = -1
  view = 'all'
  pictures = [null, null, null]
  pending = null
}
run({
  nextLesson,
  start: 'compare',
  icon: 'Target',
  tabs: () => [
    ['compare', tx("k4bee118642c6"), 'ChartScatter'],
    ['edit', tx("k37972a9ff37f"), 'Crosshair'],
    ['change', tx("kf7a6c2a6a560"), 'FlaskConical'],
  ],
  render: (k) => (k === 'edit' ? edit() : k === 'compare' ? compare() : design()),
  before: (k) => {
    conceal = false
    predicted = null
    focus = null
    previousAim = null
    if (k !== 'compare') view = 'all'
    pick = -1
  },
  action,
  mount,
  help,
  output,
  save: () => s,
  validate: clean,
  load: (v) => {
    changeState(v)
    return 'compare'
  },
  reset: () => changeState(initial()),
})
