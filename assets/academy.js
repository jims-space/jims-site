// The academy: shows one course at a time, marks the exam and prints the diploma. Progress stays in this browser.
(() => {
  const C = window.COURSES, keys = Object.keys(C), $ = s => document.querySelector(s), BASE = 'https://jims-space.github.io/training/';
  let done = {}; try { done = JSON.parse(localStorage.jimsAcademy || '{}'); } catch (e) {}
  const passed = () => keys.filter(k => done[k]).length, el = (t, x, c) => { const n = document.createElement(t); if (x) n.textContent = x; if (c) n.className = c; return n; };
  const standing = n => n === keys.length ? 'Graduate' : n > 9 ? 'Nearly useful' : n > 5 ? 'Coming along' : n > 2 ? 'Shows up' : n ? 'Awake' : 'Enrolled';
  let cur = '';
  const marks = () => {
    const n = passed(); $('#apass').textContent = `${n} of ${keys.length}`; $('#astand').textContent = standing(n); keys.forEach((k, i) => $('#pips').children[i].classList.toggle('ok', !!done[k]));
    document.querySelectorAll('.syl a').forEach(a => { const k = a.dataset.k; a.toggleAttribute('aria-current', k === cur); if (k === cur) a.setAttribute('aria-current', 'true'); a.classList.toggle('ok', !!done[k]); a.setAttribute('aria-label', `${C[k].c}, ${C[k].t}${done[k] ? ', passed' : ''}`); });
    const all = n === keys.length; $('#dip button').disabled = !all; $('#dwhy').textContent = all ? 'You’ve passed everything. The Academy is as surprised as you are.' : `Pass every course and the seal goes on. ${keys.length - n === 1 ? 'One to go.' : keys.length - n + ' to go.'}`; diploma();
  };
  const after = k => keys[(keys.indexOf(k) + 1) % keys.length], unpassed = k => { for (let i = 1; i <= keys.length; i++) { const x = keys[(keys.indexOf(k) + i) % keys.length]; if (!done[x]) return x; } return ''; };
  const next = () => {
    const n = $('#exn'); n.textContent = ''; const u = unpassed(cur) || '';
    if (done[cur] && !u) { const a = el('a', 'Collect your diploma', 'btn'); a.href = '#diploma'; n.append(a); return; }
    if (done[cur]) { const a = el('a', 'Next: ' + C[u].t, 'btn'); a.href = '#' + u; n.append(a); }
  };
  const open = (k, move) => {
    if (k === cur) return; cur = k; const c = C[k]; $('#lcode').textContent = c.c; $('#lsch').textContent = c.g; $('#ltitle').textContent = c.t; $('#ldesc').textContent = c.d;
    const hold = $('#lvideo'); hold.querySelectorAll('video').forEach(v => { v.pause(); v.removeAttribute('src'); v.load(); }); hold.textContent = '';
    const v = document.createElement('video'); Object.assign(v, { className: 'jv', playsInline: true, preload: 'none', controls: true, poster: BASE + k + '.jpg', src: BASE + k + '.mp4' }); v.setAttribute('width', 1920); v.setAttribute('height', 1080); v.setAttribute('aria-label', c.t); Object.assign(v.dataset, { tag: c.c, time: c.s, end: 'Pens out. There’s an exam.', next: 'Take the exam' });
    v.addEventListener('jims-next', () => { if (document.fullscreenElement) document.exitFullscreen(); $('#exam').scrollIntoView({ block: 'center' }); $('#exa input').focus({ preventScroll: true }); });
    hold.append(v); if (window.jimsPlayer) window.jimsPlayer(v);
    $('#exq').textContent = c.q; const box = $('#exa'); box.textContent = '';
    c.a.map((t, i) => [Math.random(), t, i]).sort((a, b) => a[0] - b[0]).forEach(([, t, i]) => { const l = el('label'), r = el('input'); r.type = 'radio'; r.name = 'ex'; r.value = i; l.append(r, el('span', t)); box.append(l); });
    const say = $('#exr'); say.textContent = done[k] ? 'You’ve passed this one. You can sit it again, but nobody will be impressed.' : ''; say.className = '';
    const ol = $('#ltext'); ol.textContent = ''; c.l.forEach(t => ol.append(el('li', t))); const s = $('#lsave'); s.textContent = '';
    [['Save the film', '.mp4'], ['Save a small one for Discord', '-discord.mp4']].forEach(([t, x]) => { const a = el('a', t); a.href = BASE + k + x; a.download = 'jims-academy-' + k + x; s.append(a, ' '); });
    next(); marks(); if (move) { $('#lesson').focus({ preventScroll: true }); $('#lesson').scrollIntoView({ block: 'start' }); }
  };
  $('#exam').onchange = e => {
    const c = C[cur], ok = e.target.value === '0', say = $('#exr'); say.textContent = ok ? c.y : c.n; say.className = ok ? 'ok' : 'no';
    if (ok && !done[cur]) { done[cur] = Date.now(); try { localStorage.jimsAcademy = JSON.stringify(done); } catch (x) {} } next(); marks();
  };
  $('#exam').onsubmit = e => e.preventDefault();
  addEventListener('hashchange', () => { const k = location.hash.slice(1); if (C[k]) open(k, true); });

  // The diploma
  const cv = $('#dc'), c = cv.getContext('2d'), who = $('#dip input'), J = new Path2D('M66 -96V38L0 96L-66 38V-20H-34V23L0 53L34 23V-64H-66V-96Z'), S = new Path2D('M0 -60L5.8 -24.8L29.52 -19L5.8 -13.2L0 22L-5.8 -13.2L-29.52 -19L-5.8 -24.8Z');
  const text = (t, y, z, col, o = {}) => { const f = n => `${o.w || 500} ${n}px ${o.t ? '"IBM Plex Sans"' : 'Saira'}, Arial, sans-serif`; c.fontStretch = o.t ? 'normal' : 'expanded'; c.font = f(z); const w = c.measureText(t).width; if (w > (o.max || 1360)) c.font = f(z * (o.max || 1360) / w); c.fillStyle = col; c.textAlign = o.a || 'center'; c.fillText(t, o.x || 840, y); };
  function diploma() {
    const all = passed() === keys.length, W = 1680, H = 1180; c.fillStyle = '#D8D6CC'; c.fillRect(0, 0, W, H); c.strokeStyle = '#0F1C31'; c.lineWidth = 14; c.strokeRect(40, 40, W - 80, H - 80); c.lineWidth = 3; c.strokeRect(64, 64, W - 128, H - 128);
    ['#C0453B', '#8576BC', '#C8973A', '#4F9A7C', '#4D86C6'].forEach((k, i) => { c.fillStyle = k; c.fillRect(64 + i * 310.4, 64, 310.4, 16); });
    c.save(); c.translate(840, 218); c.scale(.98, .98); c.fillStyle = '#0F1C31'; c.fill(J); c.fillStyle = '#2a5f9c'; c.fill(S); c.restore();
    text('The Jims Academy', 420, 84, '#14181C'); text('has watched, with some concern, the progress of', 500, 34, '#474c4e', { t: 1, w: 400 }); text(who.value.trim() || 'Your name here', 624, 108, who.value.trim() ? '#0F1C31' : '#99978d');
    c.fillStyle = '#14181C'; c.fillRect(340, 658, 1000, 3); text(`who has passed ${all ? 'all ' + keys.length : passed() + ' of ' + keys.length} courses, and may now be left alone`, 732, 36, '#14181C', { t: 1, w: 400 }); text('near a mower, a kettle and one (1) penguin.', 782, 36, '#14181C', { t: 1, w: 400 });
    const d = new Date; text(`${d.getDate()} ${d.toLocaleString('en-AU', { month: 'long' })} ${d.getFullYear() + 930}`, 985, 38, '#14181C', { t: 1, w: 600, x: 380 }); text('Date', 1050, 28, '#474c4e', { t: 1, w: 400, x: 380 }); text('A. Jim', 985, 50, '#2a5f9c', { x: 1300, w: 500 }); text('Dean, and also the caretaker', 1050, 28, '#474c4e', { t: 1, w: 400, x: 1300 }); c.fillStyle = '#14181C'; c.fillRect(200, 1006, 360, 3); c.fillRect(1120, 1006, 360, 3);
    c.save(); c.translate(840, 940); c.scale(.86, .86); if (all) { c.fillStyle = '#C0453B'; c.beginPath(); for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2, r = i % 2 ? 112 : 126; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.fill(); c.strokeStyle = '#D8D6CC'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 94, 0, 7); c.stroke(); c.scale(.62, .62); c.fillStyle = '#D8D6CC'; c.fill(J); c.fill(S); } else { c.strokeStyle = '#99978d'; c.lineWidth = 4; c.setLineDash([12, 12]); c.beginPath(); c.arc(0, 0, 110, 0, 7); c.stroke(); } c.restore();
    if (!all) text('Seal pending', 950, 26, '#77756c', { t: 1, w: 600 }); text('A Star Citizen fan diploma. It qualifies you for nothing.', 1106, 24, '#5f6365', { t: 1, w: 400 });
  }
  // One name for the student card and the diploma
  const nm = $('#sid input'), rename = e => { const v = e.target.value; who.value = nm.value = v; try { localStorage.jimsStudent = v; } catch (x) {} diploma(); };
  try { who.value = nm.value = localStorage.jimsStudent || ''; localStorage.jimsStudentNo = localStorage.jimsStudentNo || String(1000 + Math.random() * 9000 | 0); $('#sno').textContent = 'No. ' + localStorage.jimsStudentNo; } catch (e) { $('#sno').textContent = 'No. unknown'; }
  who.oninput = nm.oninput = rename; $('#sid').onsubmit = e => e.preventDefault(); $('#dip').onsubmit = e => { e.preventDefault(); diploma(); cv.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'jims-academy-diploma.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9e3); }); };
  const h = location.hash.slice(1); open(C[h] ? h : keys.find(k => !done[k]) || keys[0], !!C[h]);
  Promise.all([document.fonts.load('500 80px Saira'), document.fonts.load('400 40px "IBM Plex Sans"'), document.fonts.load('600 40px "IBM Plex Sans"')]).then(diploma, () => {});
})();
