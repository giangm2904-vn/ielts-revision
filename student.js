let shownAt = 0;
$('#demo').hidden = !DEMO;

// ---- Chấm câu tự luận ----
function norm(s, keepComma) {
  s = String(s).normalize('NFC').toLowerCase().replace(/[‘’ʼ`´]/g, "'").replace(/[\u200b\ufeff]/g, '').replace(/\s+/g, ' ').replace(/\s+([%,.!?])/g, '$1').trim().replace(/[.!?\s]+$/, '');
  return keepComma ? s.replace(/,\s*/g, ', ') : s.replace(/,/g, ' ').replace(/\s+/g, ' ');
}
const isRight = (q, a) => q.k === 'M' ? a === q.a : q.acc.some(x => norm(x, q.comma) === norm(a, q.comma));
const ansText = (q, a) => q.k === 'M' ? q.o[a] : a;

// ---- Đồng hồ: chỉ tính lúc trang đang mở ----
function tick() {
  if (run && playing && !run.over && !document.hidden) { const now = Date.now(); if (shownAt) run.ms += Math.min(now - shownAt, 5000); shownAt = now; saveRun(); const c = $('#clock'); if (c) c.textContent = '⏱ ' + mmss(run.ms / 1000); }
  else shownAt = 0;
}
setInterval(tick, 1000); document.addEventListener('visibilitychange', () => { shownAt = 0; });

// ---- Gửi kết quả, tự gửi lại khi mất mạng ----
let sending = false;
async function flush() {
  if (sending) return !(load('queue') || []).length; sending = true;
  try {
    let q; while ((q = load('queue') || []).length) {
      try { await api('submit', q[0]); }
      catch (e) { if (e.code === 'NETWORK' || e.code === 'SERVER') return false; }
      save('queue', (load('queue') || []).slice(1));
    }
    return true;
  } finally { sending = false; }
}
window.addEventListener('online', flush); setInterval(() => { if ((load('queue') || []).length) flush(); }, 20000);

const rule = (j, L) => `Do it at least ${j.minAttempts} time${j.minAttempts > 1 ? 's' : ''}. Get ${j.passScore}/${L.total} or more ${j.mode === 'each' && j.minAttempts > 1 ? `in ${j.minAttempts} of your attempts` : 'at least once'}.`;
const runKey = id => id === 'mid' ? 'run' : 'run-' + id; // mỗi bài giữ riêng một lần làm dở
const saveRun = () => save(runKey(L.id), run);

async function home() {
  tick(); playing = false; run = null; $('#who').textContent = ''; app.innerHTML = '<p>Loading…</p>';
  try { roster = await api('roster'); } catch (e) { app.innerHTML = `<div class="card"><p class="err">Cannot connect. Check your internet.</p><button class="go" onclick="home()">Try again</button></div>`; return; }
  flush();
  const last = load('last') || {};
  app.innerHTML = `<div class="banner"><h1>Ready for an adventure?</h1></div><div class="card"><div class="two"><div><label for="cls">Your class</label><select id="cls"><option value="">Choose your class</option>${roster.classes.map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}</select></div>
  <div><label for="stu">Your name</label><select id="stu" disabled></select></div></div></div><div id="info" aria-live="polite"></div>`;
  const cls = $('#cls'), stu = $('#stu');
  const fill = () => { const c = roster.classes.find(c => c.id === cls.value); stu.disabled = !c; stu.innerHTML = '<option value="">Choose your name</option>' + (c ? c.students.map(s => `<option value="${esc(s.id)}">${esc(s.name)}</option>`).join('') : ''); info(); };
  cls.onchange = fill; stu.onchange = info;
  if (roster.classes.some(c => c.id === last.c)) cls.value = last.c;
  fill();
  if ([...stu.options].some(o => o.value === last.s) && last.s) { stu.value = last.s; info(); }
}
const openRun = (id, L) => { const r = load(runKey(L.id)); return r && r.studentId === id && !r.over && r.order.length === L.total && r.v === 5 ? r : null; };
async function info() {
  const box = $('#info'), id = $('#stu').value, c = roster.classes.find(c => c.id === $('#cls').value);
  if (!id) { box.innerHTML = c ? '<p class="mid muted">Choose your name to see your lessons.</p>' : ''; return; }
  save('last', { c: c.id, s: id }); box.innerHTML = '<p>Loading…</p>';
  let me; try { await flush(); me = await api('me', { studentId: id }); } catch (e) { box.innerHTML = '<p class="err">Cannot load your results. Choose your name again.</p>'; return; }
  if (!$('#stu') || $('#stu').value !== id) return;
  const h = heroOf(id), P = c.jobs.map(j => progress(id, me.attempts, j)).sort((a, b) => a.complete - b.complete || (a.job.due || 9e15) - (b.job.due || 9e15));
  box.innerHTML = `${h ? `<div class="myhero">${heroImg(h)}<span>Your hero: <b>${heroName(h)}</b></span><button class="small" id="ch">Change hero</button></div>` : ''}
  <h2 class="lh">Your lessons <span class="tag ${P.length && P.every(p => p.complete) ? 'ok' : ''}">${P.filter(p => p.complete).length}/${P.length} completed</span></h2>${P.map(p => {
    const L = lessonOf(p.job.lesson), o = openRun(id, L);
    return `<section class="card lesson${p.complete ? ' fin' : ''}" data-l="${L.id}"><div class="lt"><span class="li" aria-hidden="true">${L.icon}</span><div><h3>${esc(L.title)}</h3><p>${esc(L.about)}</p></div></div><p class="muted">${L.total} questions in ${L.parts.length} short rounds. ${rule(p.job, L)}</p>${p.complete ? '' : dueBox(p.job.due)}<p>${status(p)}</p>${redo(p)}
    <div class="row">${o ? `<button class="go" data-cont>Continue (Round ${L.qs[o.i].k2 + 1})</button><button data-new>Start again</button>` : `<button class="go" data-new>${p.complete ? 'Practise again' : p.done.length ? 'Làm lại bài' : 'Start ▶'}</button>`}</div>${p.done.length ? `<details><summary>My attempts (${p.done.length})</summary>${history(p.done)}</details>` : ''}</section>`;
  }).join('') || '<div class="card mid" lang="vi"><p>Lớp em chưa có bài nào. Em quay lại khi cô giao bài nhé.</p></div>'}`;
  if (h) $('#ch').onclick = () => pickHero(id, home);
  box.querySelectorAll('.lesson').forEach(e => {
    const X = lessonOf(e.dataset.l), o = openRun(id, X), go = f => { const g = () => { L = X; f(); }; h ? g() : pickHero(id, g); };
    if (o) e.querySelector('[data-cont]').onclick = () => go(() => { run = o; mapView(); });
    e.querySelector('[data-new]').onclick = () => go(() => begin(id));
  });
}
const status = p => p.complete ? `<span class="tag ok">✓ Completed</span> Best: <b>${p.best}</b>. Well done!` : `<span class="tag">Attempts: ${p.done.length}/${p.job.minAttempts}</span> <span class="tag">${p.job.passScore}+ scores: ${p.passed}/${p.job.mode === 'each' ? p.job.minAttempts : 1}</span>${p.best ? ` <span class="tag">Best: ${p.best}</span>` : ''}`;
// Số lần còn phải làm để hoàn thành
const redo = (p, score) => {
  if (p.complete || !p.done.length) return '';
  const j = p.job, of = lessonOf(j.lesson).total, low = score !== undefined && score < j.passScore, left = Math.max(1, j.minAttempts - p.done.length, j.mode === 'each' ? j.minAttempts - p.passed : 0);
  const need = j.mode === 'each' ? `Em cần thêm ${left} lần đạt từ ${j.passScore}/${of} câu.` : `Em cần làm thêm ít nhất ${left} lần${p.passed ? '' : ` và đạt từ ${j.passScore}/${of} câu`}.`;
  return `<div class="must" lang="vi"><b>${low ? `Lần này em được ${score}/${of}, chưa đạt ${j.passScore}/${of}. Em phải làm lại bài.` : 'Em chưa hoàn thành. Em phải làm lại bài.'}</b><br>${need}</div>`;
};
const history = a => a.length ? `<div class="scroll"><table><tr><th>Attempt</th><th>Date</th><th>Score</th><th>Time</th></tr>${a.map((x, i) => `<tr><td>${i + 1}</td><td>${new Date(x.finishedAt).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}</td><td><b>${x.score}/${x.total}</b></td><td>${mmss(x.seconds)}</td></tr>`).join('')}</table></div>` : '';
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function begin(sid) {
  const s = findStu(sid).s, id = Date.now().toString(36) + '-r' + Math.random().toString(36).slice(2, 9);
  run = { v: 5, lesson: L.id, attemptId: (L.id === 'mid' ? 'a' : `l-${L.id}-`) + id, studentId: s.id, name: s.name, i: 0, ms: 0, ans: [], ok: [], order: L.qs.map(q => q.k === 'M' ? (q.fix ? [0, 1, 2, 3] : shuffle([0, 1, 2, 3])) : 0) };
  saveRun(); api('start', { attemptId: run.attemptId, studentId: s.id, total: L.total }).catch(() => {});
  mapView();
}
function quiz(moved) {
  const i = run.i, q = L.qs[i], checked = run.ok.length > i; tick(); playing = true; $('#who').textContent = run.name;
  const [first, ...rest] = q.q.split('\n');
  const text = esc(q.q).replace(/\b([a-z])((?: _)+)/g, m => m.replace(/ /g, '\u00a0'));
  app.innerHTML = `<div class="row"><span class="part">Round ${q.k2 + 1}: ${esc(q.part)}</span><span style="flex:1"></span><span id="clock">⏱ ${mmss(run.ms / 1000)}</span><b>${q.j + 1}/${q.size}</b></div>${trail(i)}
  <div class="card">${q.chart ? chartSVG(L.charts[q.chart]) : ''}<p class="q" id="q">${text}</p><form id="f">${q.k === 'M'
    ? `<div class="opts" role="group" aria-labelledby="q">${run.order[i].map((o, k) => `<button type="button" class="opt" data-o="${o}" aria-pressed="false"><b>${'ABCD'[k]}</b><span>${esc(q.o[o])}</span></button>`).join('')}</div>`
    : `<${q.k === 'S' ? 'textarea rows="2"' : 'input'} id="a" aria-labelledby="q" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="300" placeholder="Type your answer">${q.k === 'S' ? '</textarea>' : ''}`}
  <div id="note" aria-live="polite"></div><div class="row" style="margin-top:16px"><button class="go" id="btn" disabled>Check</button></div></form></div>`;
  if (moved) { const w = app.querySelector('.road .walker'), to = w.style.left; w.style.left = parseFloat(to) - 100 / q.size + '%'; runTo(w, { left: to }, 900); }
  let pick = null; const btn = $('#btn'), a = $('#a');
  app.querySelectorAll('.opt').forEach(b => b.onclick = () => { pick = +b.dataset.o; app.querySelectorAll('.opt').forEach(x => x.setAttribute('aria-pressed', x === b)); btn.disabled = false; });
  if (a) { a.oninput = () => { btn.disabled = !a.value.trim(); }; a.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); if (!btn.disabled) btn.click(); } }; if (!checked) a.focus({ preventScroll: true }); }
  $('#f').onsubmit = e => {
    e.preventDefault();
    if (run.ok.length > i) { next(); return; }
    const v = a ? a.value.trim() : pick; if (v === null || v === '') return;
    run.ans[i] = v; run.ok[i] = isRight(q, v); saveRun(); reveal(q, v, run.ok[i]); trailMark(i, run.ok[i], true);
  };
  if (checked) { if (a) a.value = run.ans[i]; reveal(q, run.ans[i], run.ok[i]); }
  scrollTo(0, 0);
}
function explain(q, v, ok) {
  let h = `<p><b>${ok ? '✓ Đúng rồi!' : '✗ Chưa đúng.'}</b></p>`;
  if (!ok) h += `<p>Đáp án: <b>${esc(q.k === 'M' ? q.o[q.a] : q.acc[0])}</b></p>`;
  h += `<p><b>Vì sao?</b> ${esc(q.why)}</p>`;
  if (q.k === 'M') { const no = Object.entries(q.no); if (no.length) h += `<p><b>Vì sao các đáp án khác sai?</b></p><ul>${no.map(([k, t]) => `<li>${+k === v ? '<b>(Em đã chọn)</b> ' : ''}<i>${esc(q.o[k])}</i><br>→ ${esc(t)}</li>`).join('')}</ul>`; }
  else { if (q.tip) h += `<p><b>Lưu ý:</b> ${esc(q.tip)}</p>`; if (q.k === 'S' && q.acc.length > 1) h += `<p><b>Cách viết khác cũng đúng:</b></p><ul>${q.acc.filter(x => norm(x, 1) !== norm(ok ? v : q.acc[0], 1)).map(x => `<li>${esc(x)}</li>`).join('')}</ul>`; }
  if (!ok) h += `<p class="redo">📖 Em cần xem lại ${esc(L.review[q.src])}.</p>`;
  return `<div lang="vi">${h}</div>`;
}
function reveal(q, v, ok) {
  app.querySelectorAll('.opt').forEach(b => { const o = +b.dataset.o; b.disabled = true; if (o === q.a) b.classList.add('right'); else if (o === v) b.classList.add('wrong'); });
  if ($('#a')) $('#a').readOnly = true;
  $('#note').innerHTML = `<div class="note ${ok ? 'ok' : 'no'}">${explain(q, v, ok)}</div>`;
  const b = $('#btn'); b.disabled = false; b.textContent = run.i === L.total - 1 ? 'See my result' : q.j === q.size - 1 ? 'Finish the round' : 'Next'; b.focus({ preventScroll: true });
  $('#note').scrollIntoView({ block: 'nearest' });
}
function next() { if (run.i < L.total - 1) { run.i++; saveRun(); const q = L.qs[run.i]; q.j ? quiz(true) : roundEnd(q.k2 - 1); } else finish(); }
async function finish() {
  tick(); playing = false; run.over = true; const r = run, hh = heroOf(r.studentId), job = jobOf((findStu(r.studentId) || {}).c, L.id) || needOf(L.id); save(runKey(L.id), null); SFX.win();
  const wrong = L.qs.filter((q, i) => !r.ok[i]).map(q => q.n), score = L.total - wrong.length;
  save('queue', (load('queue') || []).concat({ attemptId: r.attemptId, studentId: r.studentId, seconds: Math.round(r.ms / 1000), wrong, answers: L.qs.map((q, i) => ansText(q, r.ans[i])), total: L.total }));
  const by = {}; L.qs.forEach((q, i) => { if (!r.ok[i]) (by[q.src] = by[q.src] || []).push(q.n); });
  const todo = Object.entries(by).map(([k, n]) => `<li><b>Em cần xem lại ${esc(L.review[k])}</b><br>Sai: ${n.map(x => place(L, x)).join(', ')}</li>`).join('');
  const parts = L.parts.map((p, k) => `<tr><td>${L.lands[k].badge} Round ${k + 1}: ${esc(p.title)}</td><td><b>${got(r, k)}/${size(k)}</b></td><td>${starText(gotStars(r, k))}</td></tr>`).join('');
  app.innerHTML = `<div class="card res">${heroImg(hh, 'xl', 'win')}<div><p class="part">${esc(L.title)} complete!</p><h2>${esc(r.name)}</h2><div class="big">${score}/${L.total}</div><p>Time: <b>${mmss(r.ms / 1000)}</b></p><div id="sent" aria-live="polite"><p>Saving your result…</p></div>${dueBox(job.due)}<div class="row"><button class="go" id="back" onclick="home()">Back to my lessons</button></div></div></div>
  ${todo ? `<div class="card" lang="vi"><h2>📖 Cần ôn lại trước khi làm lần sau</h2><ul>${todo}</ul></div>` : ''}<div class="card"><h2>Your ${L.parts.length} rounds</h2><table>${parts}</table></div>
  ${wrong.length ? `<div class="card"><h2>Review your mistakes</h2>${L.qs.map((q, i) => r.ok[i] ? '' : `<details><summary><b>Round ${q.k2 + 1}, question ${q.j + 1}</b></summary>${q.chart ? chartSVG(L.charts[q.chart]) : ''}<p class="q">${esc(q.q)}</p><p>Your answer: <b>${esc(ansText(q, r.ans[i]))}</b></p><div class="note no">${explain(q, r.ans[i], false)}</div></details>`).join('')}</div>` : ''}`;
  scrollTo(0, 0);
  const show = async () => {
    const box = $('#sent'); if (!box) return;
    if (!(await flush())) { box.innerHTML = '<p class="err">Not saved yet. Keep this page open and check your internet.</p><button id="again">Save again</button>'; $('#again').onclick = show; return; }
    try { const m = await api('me', { studentId: r.studentId }), p = progress(r.studentId, m.attempts, job); box.innerHTML = `<p>✓ Saved. ${status(p)}</p>${redo(p, score)}`; }
    catch (e) { box.innerHTML = e.code === 'NO_STUDENT' ? '<p class="err">Your name is not on the list now. Tell your teacher.</p>' : '<p>✓ Saved.</p>'; }
  };
  show();
}
home();
