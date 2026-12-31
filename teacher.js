const app = $('#app'); $('#demo').hidden = !DEMO;
let pw = sessionStorage.getItem('wmr-pw') || '', data = null, tab = 'give', cid = '', lid = '', fol = '', sheet = null, open = {};
const MSG = { BAD_PASSWORD: 'Sai mật khẩu.', SET_PASSWORD: 'Mật khẩu trong Google Apps Script chưa đổi hoặc ngắn hơn 8 ký tự.', TOO_MANY: 'Nhập sai quá nhiều lần. Đợi 5 phút rồi thử lại.', NETWORK: 'Không kết nối được. Kiểm tra mạng hoặc link Apps Script.', DUPLICATE: 'Tên lớp này đã có.', EMPTY: 'Chưa nhập tên.' };
const call = (a, d) => api(a, Object.assign({ password: pw }, d));
const when = t => new Date(t).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' });
const say = e => MSG[e.code] || 'Có lỗi, thử lại nhé.';
function login(msg) {
  app.innerHTML = `<form class="card" style="max-width:440px;margin:auto"><h2>Đăng nhập</h2><label for="p">Mật khẩu giáo viên</label><input id="p" type="password" autocomplete="current-password"><p class="err" role="alert">${msg || ''}</p><button class="go">Vào</button></form>`;
  $('form').onsubmit = e => { e.preventDefault(); pw = $('#p').value; refresh(); }; $('#p').focus();
}
async function refresh() {
  try { data = await call('results'); sessionStorage.setItem('wmr-pw', pw); if (!data.classes.some(c => c.id === cid)) cid = (data.classes[0] || {}).id || ''; draw(); }
  catch (e) { if (data && !/PASSWORD|TOO_MANY/.test(e.code)) alertBox(say(e)); else { sessionStorage.removeItem('wmr-pw'); login(say(e)); } }
}
const alertBox = m => { const b = $('#msg'); if (b) { b.classList.remove('good'); b.textContent = m; } };
async function act(a, d) { try { const r = await call(a, d); await refresh(); return r; } catch (e) { alertBox(say(e)); } }
// Bấm 2 lần mới xoá
const twice = (b, f) => { const label = b.textContent; let armed = false; b.onclick = () => { if (armed) return f(); armed = true; b.textContent = label.startsWith('Bỏ') ? 'Bấm lần nữa để bỏ' : 'Bấm lần nữa để xoá'; setTimeout(() => { armed = false; if (!b.disabled) b.textContent = label; }, 4000); }; };
// Xoá kết quả một bài: ghi một mốc giờ, các lần làm trước mốc đó không được tính nữa. Nhân vật và các bài khác giữ nguyên.
async function clearResults(s, lesson, b) {
  if (b.disabled) return; b.disabled = true; b.textContent = 'Đang xoá…';
  const list = s.attempts.filter(a => lessonOfAttempt(a.id) === lesson), old = resets[s.id + '|' + lesson];
  const d = { name: ['»xoa', s.id, lesson, Math.max(...list.map(secOf)).toString(36)].join('|') }; if (old) d.id = old.row;
  if (!await act('saveClass', d)) draw();
}
// Giao bài, hoặc sửa bài đã giao
const saveJob = async (c, j) => { const old = jobOf(c, j.lesson); await call('saveClass', Object.assign({ name: jobName(c.id, j) }, old && old.row ? { id: old.row } : {})); if (j.lesson === 'mid' && c.tag) { await call('saveClass', { id: c.id, name: c.name }); c.tag = ''; } };
const dropJob = async (c, j) => { if (j.row) await call('remove', { kind: 'class', id: j.row }); if (j.lesson === 'mid' && c.tag) await call('saveClass', { id: c.id, name: c.name }); };
// Chạy nhiều lệnh lưu rồi tải lại
async function many(f, done) { let m = done || ''; try { await f(); } catch (e) { m = say(e); } await refresh(); const b = $('#msg'); if (b && m) { b.textContent = m; b.classList.toggle('good', m === done); } }
function draw() {
  const c = data.classes.find(c => c.id === cid), T = [['give', 'Giao bài'], ['results', 'Kết quả'], ['classes', 'Lớp và học sinh']];
  app.innerHTML = `<div class="row tabs" style="margin-bottom:16px">${T.map(([k, n]) => `<button data-t="${k}" aria-pressed="${tab === k}">${n}</button>`).join('')}<span style="flex:1"></span><button class="small" id="re">↻ Tải lại</button><button class="small" id="outb">Thoát</button></div><p id="msg" class="err" role="alert"></p>
  ${tab !== 'give' && data.classes.length ? `<label for="c">Lớp</label><select id="c" style="max-width:360px;margin-bottom:16px">${[...FOLDERS, ['', 'LỚP KHÁC']].map(([f, n]) => { const o = data.classes.filter(x => folderOf(x.name) === f); return o.length ? `<optgroup label="${n}">${o.map(x => `<option value="${esc(x.id)}" ${x.id === cid ? 'selected' : ''}>${esc(x.name)} (${x.students.length})</option>`).join('')}</optgroup>` : ''; }).join('')}</select>` : ''}<div id="v"></div>`;
  app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
  $('#re').onclick = refresh; $('#outb').onclick = () => { pw = ''; data = null; sessionStorage.removeItem('wmr-pw'); login(); };
  if ($('#c')) $('#c').onchange = e => { cid = e.target.value; draw(); };
  ({ give: vGive, results: vResults, classes: vClasses })[tab](c);
}
const stat = p => p.complete ? ['ok', '✓ Hoàn thành'] : p.done.length ? ['', 'Cần làm lại'] : p.attempts.length ? ['', 'Đang làm dở'] : ['no', 'Chưa làm'];
const tagOf = p => { const [k, t] = stat(p), late = p.job.due && !p.complete && Date.now() > p.job.due; return `<span class="tag ${k}">${t}</span>${late ? ' <span class="tag no">Quá hạn</span>' : ''}`; };
const needText = j => `làm ít nhất <b>${j.minAttempts}</b> lần, ${j.mode === 'each' ? `có ${j.minAttempts} lần` : 'có ít nhất 1 lần'} đạt từ <b>${j.passScore}/${lessonOf(j.lesson).total}</b>`;
function vResults(c) {
  if (!c) { $('#v').innerHTML = '<div class="card">Chưa có lớp nào. Vào tab “Lớp và học sinh” để tạo lớp.</div>'; return; }
  const has = L => c.students.some(x => progress(x.id, x.attempts, needOf(L.id)).attempts.length), mine = LESSONS.filter(L => jobOf(c, L.id) || has(L)), job = L => jobOf(c, L.id) || needOf(L.id);
  if (!mine.length) { $('#v').innerHTML = '<div class="card">Lớp này chưa được giao bài nào. Vào tab “Giao bài” để giao bài.</div>'; return; }
  if (!mine.some(L => L.id === lid)) lid = mine.length > 1 ? '' : mine[0].id;
  const pick = `<div class="row tabs" style="margin-bottom:14px">${mine.length > 1 ? `<button data-l="" aria-pressed="${!lid}">Tất cả bài</button>` : ''}${mine.map(L => `<button data-l="${L.id}" aria-pressed="${lid === L.id}">${L.icon} ${esc(L.title)}</button>`).join('')}</div>`;
  const wire = () => app.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { lid = b.dataset.l; draw(); });
  if (!lid) {
    $('#v').innerHTML = `${pick}<div class="card"><div class="scroll"><table class="all"><thead><tr><th>Học sinh</th>${mine.map(L => `<th>${esc(L.title)}</th>`).join('')}</tr></thead><tbody>${c.students.map(x => `<tr><td>${heroImg(x.hero, 'mini')}<b>${esc(x.name)}</b></td>${mine.map(L => { const p = progress(x.id, x.attempts, job(L)); return `<td>${tagOf(p)}${p.done.length ? `<br>${p.done.length} lần, cao nhất <b>${p.best}</b>` : ''}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div></div>`;
    wire(); return;
  }
  const L = lessonOf(lid), J = job(L), P = c.students.map(x => ({ x, p: progress(x.id, x.attempts, J) })), miss = {}; let n = 0;
  P.forEach(({ p }) => p.done.forEach(a => { n++; a.wrong.forEach(w => miss[w] = (miss[w] || 0) + 1); }));
  const top = Object.entries(miss).filter(m => m[0] <= L.total).sort((a, b) => b[1] - a[1]).slice(0, 5);
  $('#v').innerHTML = `${pick}<div class="card"><p>Yêu cầu: ${needText(J)}. Đã hoàn thành: <b>${P.filter(o => o.p.complete).length}/${P.length}</b> học sinh.</p>${jobOf(c, lid) ? J.due ? dueBox(J.due) : '<p class="muted">Bài này không có deadline.</p>' : '<p class="muted">Bài này hiện không giao cho lớp.</p>'}<p class="muted">Số câu: ${L.parts.map((p, k) => `Round ${k + 1} là câu ${L.starts[k] + 1}–${L.starts[k] + p.qs.length}`).join(', ')}.</p>
  <div class="scroll"><table><thead><tr><th>Học sinh</th><th>Trạng thái</th><th>Số lần làm</th><th>Lần đạt</th><th>Cao nhất</th><th>Tổng thời gian</th><th></th></tr></thead><tbody>${P.map(({ x, p }) => { const d = p.done;
    return `<tr><td>${heroImg(x.hero, 'mini')}<b>${esc(x.name)}</b></td><td>${tagOf(p)}</td><td>${d.length}</td><td>${p.passed}</td><td>${p.best || '–'}</td><td>${d.length ? mmss(d.reduce((t, a) => t + a.seconds, 0)) : '–'}</td><td>${p.attempts.length ? `<button class="small" data-s="${esc(x.id)}" aria-expanded="${!!open[x.id]}">${open[x.id] ? 'Ẩn' : 'Xem từng lần'}</button> <button class="small" data-x="${esc(x.id)}">Xoá kết quả</button>` : ''}</td></tr>` +
    (open[x.id] && p.attempts.length ? `<tr><td colspan="7"><table><tr><th>Lần</th><th>Bắt đầu</th><th>Số câu đúng</th><th>Thời gian làm</th><th>Câu sai</th><th></th></tr>${p.attempts.map((a, i) => `<tr><td>${i + 1}</td><td>${when(a.startedAt)}</td>${a.status === 'done' ? `<td><b>${a.score}/${a.total}</b>${J.due && Date.parse(a.finishedAt) > J.due ? ' <span class="tag no">Nộp muộn</span>' : ''}</td><td>${mmss(a.seconds)}</td><td>${a.wrong.join(', ') || 'Không có'}</td><td>${a.wrong.length ? `<button class="small" data-a="${esc(a.id)}" data-w="${a.wrong.join(' ')}">Bài làm</button>` : ''}</td>` : '<td colspan="4" class="muted">Chưa làm xong</td>'}</tr>`).join('')}</table><div id="ans-${esc(x.id)}"></div></td></tr>` : ''); }).join('')}</tbody></table></div></div>
  ${top.length ? `<div class="card"><h3>Câu lớp hay sai nhất</h3><ul>${top.map(([q, k]) => `<li><b>Câu ${q}</b> (sai ${k}/${n} lượt): ${esc(L.qs[q - 1].q.split('\n').slice(-1)[0])}</li>`).join('')}</ul></div>` : ''}`;
  wire();
  app.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { open[b.dataset.s] = !open[b.dataset.s]; draw(); });
  app.querySelectorAll('[data-x]').forEach(b => twice(b, () => clearResults(c.students.find(x => x.id === b.dataset.x), L.id, b)));
  app.querySelectorAll('[data-a]').forEach(b => b.onclick = async () => {
    const box = b.closest('td[colspan]').querySelector('[id^=ans-]');
    try { const r = await call('answers', { attemptId: b.dataset.a }); box.innerHTML = '<ul>' + b.dataset.w.split(' ').map(w => { const q = L.qs[w - 1]; return q ? `<li><b>Câu ${w}</b>: trả lời “${esc(r.answers[w - 1] || '')}” → đáp án “${esc(right(q))}”</li>` : ''; }).join('') + '</ul>'; } catch (e) { alertBox(say(e)); }
  });
}
const right = q => q.k === 'M' ? q.o[q.a] : q.acc[0];
const taken = (n, id) => data.classes.some(c => c.id !== id && c.name.toLowerCase() === n.trim().toLowerCase());
function vClasses(c) {
  $('#v').innerHTML = `<form class="card" id="nc"><h3>Tạo lớp mới</h3><label for="cn">Tên lớp</label><div class="row"><input id="cn" maxlength="35" style="max-width:360px"><button class="go">Tạo lớp</button></div><p class="muted">Tên lớp bắt đầu bằng PRE, CD, CB, MS hoặc PL thì web tự xếp vào đúng folder.</p></form>
  <div class="card" id="xl"></div>
  ${c ? `<div class="card"><div class="row"><h3 style="margin:0">${esc(c.name)}</h3><span style="flex:1"></span><button class="small" id="rc">Đổi tên lớp</button><button class="small" id="dc">Xoá lớp</button></div><div id="edit"></div>
  <form id="as"><label for="sn">Thêm học sinh (mỗi dòng một tên)</label><textarea id="sn" rows="5"></textarea><button class="go" style="margin-top:10px">Thêm vào lớp</button></form>
  <table style="margin-top:16px">${c.students.map((s, i) => `<tr><td>${i + 1}</td><td><input aria-label="Tên học sinh ${i + 1}" data-n="${esc(s.id)}" value="${esc(s.name)}" maxlength="60"></td><td><button class="small" data-d="${esc(s.id)}">Xoá</button></td></tr>`).join('')}</table><p class="muted">Sửa tên trong ô rồi bấm ra ngoài để lưu. Lớp hoặc học sinh đã xoá vẫn còn kết quả cũ trong nơi lưu.</p></div>` : ''}`;
  $('#nc').onsubmit = async e => { e.preventDefault(); if (taken($('#cn').value)) return alertBox('Đã có lớp tên này.'); const r = await act('saveClass', { name: $('#cn').value }); if (r) { cid = r.id; draw(); } };
  vImport(c); if (!c) return;
  $('#as').onsubmit = e => { e.preventDefault(); act('addStudents', { classId: c.id, names: $('#sn').value.split('\n') }); };
  $('#rc').onclick = () => { $('#edit').innerHTML = `<form class="row" style="margin-top:12px"><input aria-label="Tên mới" value="${esc(c.name)}" maxlength="35" style="max-width:300px"><button class="go">Lưu</button></form>`; $('#edit form').onsubmit = e => { e.preventDefault(); const n = $('#edit input').value; if (!n.trim()) return; if (taken(n, c.id)) return alertBox('Đã có lớp tên này.'); act('saveClass', { id: c.id, name: n.trim() + c.tag }); }; };
  twice($('#dc'), () => many(async () => { await call('remove', { kind: 'class', id: c.id }); for (const j of c.jobs) if (j.row) await call('remove', { kind: 'class', id: j.row }); }));
  app.querySelectorAll('[data-d]').forEach(b => twice(b, () => act('remove', { kind: 'student', id: b.dataset.d })));
  app.querySelectorAll('[data-n]').forEach(i => i.onchange = () => act('renameStudent', { id: i.dataset.n, name: i.value }));
}
// ---- Nhập lớp và học sinh từ Excel ----
function vImport(c) {
  const box = $('#xl');
  if (!sheet) {
    box.innerHTML = `<h3>Nhập từ file Excel</h3><p>File cần có cột <b>Họ và tên</b> và cột <b>Lớp</b>. Một file có thể có nhiều lớp. <a href="mau-danh-sach.xlsx" download>Tải file mẫu</a></p><label class="drop" for="xf">📄 Chọn file .xlsx hoặc .csv<input type="file" id="xf" accept=".xlsx,.csv,.xlsm"></label><p id="xe" class="err" role="alert"></p>`;
    $('#xf').onchange = async e => {
      const f = e.target.files[0]; if (!f) return; $('#xe').textContent = '';
      try { const g = await RosterFile.open(f); if (!g.length) throw Error('NONE'); sheet = { file: f.name, groups: g.map(x => ({ ...x, cls: x.cls || (g.length === 1 && c ? c.name : '') })) }; vImport(c); }
      catch (x) { e.target.value = ''; $('#xe').textContent = x.message === 'XLS' ? 'Đây là file Excel đời cũ (.xls) hoặc file có mật khẩu. Mở file, chọn Save As, lưu thành .xlsx rồi chọn lại.' : x.message === 'NONE' ? 'Không tìm thấy tên học sinh nào trong file. Đặt tiêu đề cột là “Họ và tên” rồi thử lại.' : 'Không đọc được file này. Lưu lại thành .xlsx rồi thử lại.'; }
    };
    return;
  }
  box.innerHTML = `<h3>Kiểm tra trước khi nhập</h3><p class="muted">${esc(sheet.file)}. Sửa tên lớp hoặc tên học sinh ngay trong ô nếu cần. Chưa có gì được lưu.</p><form><div class="grps">${sheet.groups.map((g, i) => `<fieldset data-g="${i}"><label>Lớp <input data-gc value="${esc(g.cls)}" maxlength="35" required></label><small></small><textarea rows="${Math.min(14, g.names.length + 1)}" aria-label="Học sinh">${esc(g.names.join('\n'))}</textarea>${g.dup.length ? `<p class="err">Trùng tên trong lớp: ${esc(g.dup.join(', '))}. Nếu là hai bạn khác nhau, thêm chữ để phân biệt, ví dụ “${esc(g.dup[0])} (B)”.</p>` : ''}<button type="button" class="small" data-gx>Bỏ lớp này</button></fieldset>`).join('')}</div><div class="row" style="margin-top:14px"><button class="go" id="xo"></button><button type="button" id="xc">Huỷ</button></div></form>`;
  const read = () => [...box.querySelectorAll('[data-g]')].map(e => ({ e, cls: e.querySelector('[data-gc]').value.trim(), names: e.querySelector('textarea').value.split('\n').map(x => x.trim()).filter(Boolean) }));
  const count = () => { const all = read(); all.forEach(g => { const old = data.classes.find(c => c.name.toLowerCase() === g.cls.toLowerCase()), f = FOLDERS.find(f => f[0] === folderOf(g.cls)), have = old ? old.students.map(s => s.name.toLowerCase()) : [], n = g.names.filter(x => !have.includes(x.toLowerCase())).length; g.e.querySelector('small').textContent = !g.cls ? 'Điền tên lớp' : `${old ? `Lớp đã có, thêm ${n} học sinh mới` : `Lớp mới, ${g.names.length} học sinh`}. Folder: ${f ? f[1] : 'Lớp khác'}`; }); $('#xo').textContent = `Nhập ${all.reduce((n, g) => n + g.names.length, 0)} học sinh vào ${all.length} lớp`; $('#xo').disabled = !all.length; };
  box.oninput = count; count();
  box.querySelectorAll('[data-gx]').forEach(b => b.onclick = () => { b.closest('fieldset').remove(); count(); });
  $('#xc').onclick = () => { sheet = null; vImport(c); };
  box.querySelector('form').onsubmit = async e => {
    e.preventDefault(); const all = read(), b = $('#xo'), total = all.reduce((n, g) => n + g.names.length, 0); let done = 0, added = 0; sheet.groups = all.map(g => ({ cls: g.cls, names: g.names, dup: [] }));
    box.querySelectorAll('input,textarea,button').forEach(x => x.disabled = true);
    let bad = ''; const ids = {}; data.classes.forEach(c => ids[c.name.toLowerCase()] = c.id);
    try {
      for (const g of all) {
        const k = g.cls.toLowerCase(); if (!ids[k]) ids[k] = (await call('saveClass', { name: g.cls })).id; cid = ids[k];
        for (let i = 0; i < g.names.length; i += 10) { // từng nhóm nhỏ để không bị quá giờ; thêm lại tên đã có thì không bị trùng
          const d = { classId: ids[k], names: g.names.slice(i, i + 10) }; b.textContent = `Đang nhập ${done}/${total}…`;
          let r; try { r = await call('addStudents', d); } catch (x) { if (x.code !== 'NETWORK') throw x; r = await call('addStudents', d); }
          added += r.added; done += d.names.length;
        }
      }
      sheet = null;
    } catch (x) { bad = `${say(x)} Mới nhập được ${done}/${total} học sinh. Bấm Nhập lần nữa để làm tiếp, tên đã có sẽ không bị trùng.`; }
    await refresh(); alertBox(bad || `✓ Đã thêm ${added} học sinh vào ${all.length} lớp.${added < total ? ` ${total - added} tên đã có sẵn nên được bỏ qua.` : ''}`); if (!bad) $('#msg').classList.add('good');
  };
}
// ---- Giao bài ----
const dueInputs = j => `<div class="row"><label>Hạn <input type="date" value="${j.day || ''}"></label><label>lúc <input type="time" value="${j.time || '23:59'}"></label></div>`;
const needInputs = (j, L) => `<div class="row" style="margin-top:9px"><label>Làm ít nhất <input type="number" data-k="min" min="1" max="20" value="${j.minAttempts}" required> lần</label><label>đúng từ <input type="number" data-k="pass" min="1" max="${L.total}" value="${j.passScore}" required>/${L.total} câu</label><select aria-label="Cách tính đạt" data-k="mode"><option value="each">lần nào cũng phải đạt</option><option value="best" ${j.mode === 'best' ? 'selected' : ''}>chỉ cần 1 lần đạt</option></select></div>`;
const readJob = (f, lesson) => { const v = s => f.querySelector(s).value, day = v('[type=date]'); return { lesson, day, time: day ? v('[type=time]') || '23:59' : '', minAttempts: +v('[data-k=min]'), passScore: +v('[data-k=pass]'), mode: v('[data-k=mode]') }; };
const inFolder = f => LESSONS.filter(L => L.level === f || L.level === 'all');
function vGive() {
  const cur = fol || data.classes.map(c => folderOf(c.name)).filter(Boolean)[0] || 'cd';
  const F = FOLDERS.find(f => f[0] === cur), list = inFolder(cur), mine = data.classes.filter(c => folderOf(c.name) === cur), other = data.classes.filter(c => folderOf(c.name) !== cur), shown = mine.concat(data.classes.filter(c => !folderOf(c.name)));
  const tick1 = c => `<label class="ck"><input type="checkbox" name="gc" value="${esc(c.id)}"> <span>${esc(c.name)} <small>(${c.students.length})</small><small data-had></small></span></label>`;
  $('#v').innerHTML = `<div class="folders" role="group" aria-label="Folder">${FOLDERS.map(([f, n]) => `<button type="button" data-f="${f}" aria-pressed="${f === cur}"><span aria-hidden="true">${f === cur ? '📂' : '📁'}</span><b>${n}</b><small>${inFolder(f).length} bài, ${data.classes.filter(c => folderOf(c.name) === f).length} lớp</small></button>`).join('')}</div>
  <form class="card" id="gv"><h3>1. Chọn bài trong folder ${F[1]}</h3><div class="ls">${list.map(L => `<div class="lc"><label class="ck"><input type="radio" name="gl" value="${L.id}"> <span><b>${L.icon} ${esc(L.title)}</b><br><small>${L.total} câu, ${L.parts.length} round${L.level === 'all' ? ', dùng cho mọi lớp' : ''}</small></span></label><details><summary>Xem câu hỏi và đáp án</summary>${L.parts.map((p, k) => `<h4>Round ${k + 1}: ${esc(p.title)}</h4><ol start="${L.starts[k] + 1}">${p.qs.map(q => `<li><span style="white-space:pre-line">${esc(q.q)}</span><br><b>→ ${esc(right(q))}</b></li>`).join('')}</ol>`).join('')}</details></div>`).join('')}</div>
  <h3>2. Chọn lớp</h3>${data.classes.length ? '' : '<p>Chưa có lớp nào. Vào tab “Lớp và học sinh” để tạo lớp hoặc nhập từ Excel.</p>'}<div class="cks">${mine.length > 1 ? `<label class="ck"><input type="checkbox" id="ga"> <span><b>Tất cả lớp ${F[1]}</b></span></label>` : ''}${mine.map(tick1).join('')}</div>${data.classes.length && !mine.length ? `<p class="muted">Folder này chưa có lớp nào.</p>` : ''}${other.length ? `<details id="go"><summary>Lớp ở folder khác (${other.length})</summary><div class="cks">${other.map(tick1).join('')}</div></details>` : ''}
  <h3>3. Chọn deadline</h3><div class="job first" id="gj">${dueInputs({})}<details id="gd" hidden><summary></summary><div id="gr"></div></details></div><button class="go" id="gb" disabled>Giao bài</button></form>
  <div class="card"><h3>Bài đang giao ở folder ${F[1]}</h3><p class="muted">Giờ Việt Nam. Quá hạn học sinh vẫn làm được, nhưng bài sẽ có nhãn “Nộp muộn”.</p>${shown.map(c => `<h4 class="cn">${esc(c.name)}</h4>${c.jobs.map(j => { const L = lessonOf(j.lesson); return `<details class="jd"><summary><b>${L.icon} ${esc(L.title)}</b> <span class="${dueCls(j.due || 9e15)} sm">${j.due ? `${leftText(j.due)}, hạn ${dueText(j.due)}` : 'Không có deadline'}</span> <u>Sửa</u></summary><form class="job first" data-c="${esc(c.id)}" data-j="${j.lesson}">${dueInputs(j)}<p class="muted" style="margin:6px 0 0">Để trống ngày nếu không cần deadline.</p>${needInputs(j, L)}<div class="row" style="margin-top:10px"><button class="go">Lưu</button><button type="button" class="small" data-off>Bỏ giao bài</button></div></form></details>`; }).join('') || '<p class="muted">Chưa giao bài nào.</p>'}`).join('') || '<p>Folder này chưa có lớp nào.</p>'}</div>`;
  app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { fol = b.dataset.f; draw(); });
  const gv = $('#gv'), date = $('#gj [type=date]'), sel = () => (gv.querySelector('[name=gl]:checked') || {}).value, on = () => data.classes.filter(c => [...gv.querySelectorAll('[name=gc]:checked')].some(x => x.value === c.id)); date.required = true;
  const sum = () => { const L = lessonOf(sel()), v = k => gv.querySelector(`[data-k=${k}]`).value; if (L) $('#gd summary').textContent = `Yêu cầu: làm ít nhất ${v('min')} lần, đúng từ ${v('pass')}/${L.total} câu, ${v('mode') === 'best' ? 'chỉ cần 1 lần đạt' : 'lần nào cũng phải đạt'}. Bấm để sửa.`; };
  gv.onchange = e => {
    if (e.target.name === 'gl') { const L = lessonOf(sel()); $('#gr').innerHTML = needInputs(needOf(L.id), L); $('#gd').hidden = false; gv.querySelectorAll('[name=gc]').forEach(x => x.closest('label').querySelector('[data-had]').textContent = jobOf(data.classes.find(c => c.id === x.value), L.id) ? ' đã giao, chọn để đổi hạn' : ''); }
    if (e.target.id === 'ga') mine.forEach(c => gv.querySelector(`[name=gc][value="${c.id}"]`).checked = e.target.checked);
    else if ($('#ga')) $('#ga').checked = mine.every(c => on().includes(c));
    sum(); const n = on().length; $('#gb').disabled = !sel() || !n; $('#gb').textContent = n > 1 ? `Giao bài cho ${n} lớp` : 'Giao bài';
  };
  gv.onsubmit = e => {
    e.preventDefault(); const j = readJob(gv, sel()), to = on(), b = $('#gb'); b.disabled = true; b.textContent = 'Đang giao…';
    many(async () => { for (const c of to) await saveJob(c, j); }, `✓ Đã giao “${lessonOf(j.lesson).title}” cho ${to.map(c => c.name).join(', ')}.`).then(() => scrollTo(0, 0));
  };
  app.querySelectorAll('.job[data-c]').forEach(f => {
    const c = data.classes.find(c => c.id === f.dataset.c), old = jobOf(c, f.dataset.j);
    f.onsubmit = e => { e.preventDefault(); f.querySelector('.go').disabled = true; many(() => saveJob(c, readJob(f, old.lesson)), '✓ Đã lưu.'); };
    const off = f.querySelector('[data-off]'); twice(off, () => { off.disabled = true; many(() => dropJob(c, old), '✓ Đã bỏ giao bài. Kết quả cũ vẫn còn ở tab “Kết quả”.'); });
  });
}
pw ? refresh() : login();
