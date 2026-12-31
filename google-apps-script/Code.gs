/**
 * NƠI LƯU KẾT QUẢ – Writing Midterm Revision
 * 1) Đổi mật khẩu ở dòng dưới (ít nhất 8 ký tự).
 * 2) Bấm Deploy > New deployment > Web app.
 *    Execute as: Me.  Who has access: Anyone.
 * 3) Copy link kết thúc bằng /exec.
 * Google Sheet "Writing Midterm Revision – Kết quả" tự được tạo trong Drive của chị.
 */
const TEACHER_PASSWORD = 'DOI-MAT-KHAU';

// ===== CORE: logic dùng chung cho Google Apps Script và chế độ DEMO =====
// store: all(table) -> [{id,...}], put(table, obj), get(key), set(key, value)
const MAXQ = 200;
const DEFAULTS = { minAttempts: 2, passScore: 42, mode: 'each', v: 2 };
function newId_() { return 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
function clean_(s, n) { return String(s == null ? '' : s).replace(/[\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n); }
function int_(v, lo, hi) { v = Math.round(Number(v)); return isFinite(v) ? Math.min(hi, Math.max(lo, v)) : lo; }
function fail_(code) { const e = new Error(code); e.code = code; throw e; }
function settings_(store) {
  const s = JSON.parse(store.get('settings') || '{}');
  if (s.passScore && s.v !== 2) s.passScore += 7; // bản cũ lưu 35/40, nay là 42/50
  return Object.assign({}, DEFAULTS, s, { v: 2 });
}
function live_(store, table) { return store.all(table).filter(function (x) { return String(x.active) === '1'; }); }
function done_(a) { return a.status === 'done'; }
function summary_(list, st) {
  const d = list.filter(done_), passed = d.filter(function (a) { return Number(a.score) >= st.passScore; }).length;
  const best = d.reduce(function (m, a) { return Math.max(m, Number(a.score)); }, 0);
  const complete = d.length >= st.minAttempts && (st.mode === 'each' ? passed >= st.minAttempts : passed >= 1);
  return { attempts: d.length, passed: passed, best: best, complete: complete };
}
function publicAttempt_(a) {
  return { id: a.id, status: a.status, startedAt: a.startedAt, finishedAt: a.finishedAt, seconds: Number(a.seconds) || 0,
    score: Number(a.score) || 0, total: Number(a.total) || 40, wrong: String(a.wrong || '').split(' ').filter(String).map(Number) };
}
function student_(store, id) {
  const s = live_(store, 'Students').filter(function (x) { return x.id === id; })[0];
  const c = s && live_(store, 'Classes').filter(function (x) { return x.id === s.classId; })[0];
  if (!c) fail_('NO_STUDENT');
  return { s: s, c: c };
}
function handle(req, store, checkPassword) {
  const act = req.action, now = new Date().toISOString();
  if (act === 'roster') {
    const st = live_(store, 'Students');
    return { settings: settings_(store), classes: live_(store, 'Classes').map(function (c) {
      return { id: c.id, name: String(c.name), students: st.filter(function (s) { return s.classId === c.id; }).map(function (s) { return { id: s.id, name: String(s.name), hero: s.hero || '' }; }) };
    }) };
  }
  if (act === 'me') {
    student_(store, req.studentId);
    const st = settings_(store);
    const mine = store.all('Attempts').filter(function (a) { return a.studentId === req.studentId; });
    return { settings: st, summary: summary_(mine, st), attempts: mine.filter(done_).map(publicAttempt_) };
  }
  if (act === 'hero') { // mỗi nhân vật chỉ một bạn trong lớp được chọn; share = 1 khi lớp đông hơn số nhân vật
    const hero = String(req.hero), me = student_(store, req.studentId).s;
    if (!/^[a-z-]{1,20}$/.test(hero)) fail_('BAD_REQUEST');
    if (!req.share && live_(store, 'Students').some(function (s) { return s.classId === me.classId && s.id !== me.id && s.hero === hero; })) fail_('HERO_TAKEN');
    if (me.hero !== hero) { me.hero = hero; store.put('Students', me); }
    return { hero: hero };
  }
  if (act === 'start' || act === 'submit') {
    const total = req.total ? int_(req.total, 1, MAXQ) : 40;
    if (!/^[a-z0-9-]{8,60}$/.test(String(req.attemptId))) fail_('BAD_REQUEST');
    const who = student_(store, req.studentId);
    const old = store.all('Attempts').filter(function (a) { return a.id === req.attemptId; })[0];
    if (old && old.studentId !== req.studentId) fail_('BAD_REQUEST');
    if (old && (done_(old) || act === 'start')) return { ok: true };
    const row = old || { id: req.attemptId, studentId: who.s.id, className: String(who.c.name), studentName: String(who.s.name),
      startedAt: now, finishedAt: '', seconds: '', score: '', total: total, wrong: '', answers: '', status: 'doing' };
    if (act === 'submit') {
      const seen = {};
      const wrong = (Array.isArray(req.wrong) ? req.wrong : fail_('BAD_REQUEST')).map(Number).filter(function (n) {
        return n >= 1 && n <= total && n % 1 === 0 && !seen[n] && (seen[n] = 1); });
      const ans = (Array.isArray(req.answers) ? req.answers : []).slice(0, total).map(function (x) { return clean_(x, 300); });
      row.finishedAt = now; row.seconds = int_(req.seconds, 0, 86400); row.wrong = wrong.join(' ');
      row.total = total; row.score = total - wrong.length; row.answers = JSON.stringify(ans); row.status = 'done';
    }
    store.put('Attempts', row);
    return { ok: true };
  }
  // ---- Từ đây trở xuống cần mật khẩu giáo viên ----
  checkPassword(req.password);
  if (act === 'results') {
    const st = settings_(store), at = store.all('Attempts'), cl = live_(store, 'Classes'), byStudent = {};
    at.forEach(function (a) { (byStudent[a.studentId] = byStudent[a.studentId] || []).push(a); });
    return { settings: st, classes: cl.map(function (c) {
      return { id: c.id, name: String(c.name), students: live_(store, 'Students').filter(function (s) { return s.classId === c.id; }).map(function (s) {
        const mine = byStudent[s.id] || [];
        return { id: s.id, name: String(s.name), hero: s.hero || '', summary: summary_(mine, st), attempts: mine.map(publicAttempt_) };
      }) };
    }) };
  }
  if (act === 'answers') {
    const a = store.all('Attempts').filter(function (x) { return x.id === req.attemptId; })[0] || fail_('BAD_REQUEST');
    return { answers: JSON.parse(a.answers || '[]') };
  }
  if (act === 'saveClass') {
    const name = clean_(req.name, 60) || fail_('EMPTY');
    if (live_(store, 'Classes').some(function (c) { return c.id !== req.id && String(c.name).toLowerCase() === name.toLowerCase(); })) fail_('DUPLICATE');
    const c = req.id ? live_(store, 'Classes').filter(function (x) { return x.id === req.id; })[0] || fail_('BAD_REQUEST') : { id: newId_(), active: 1 };
    c.name = name; store.put('Classes', c);
    return { id: c.id };
  }
  if (act === 'addStudents') {
    if (!live_(store, 'Classes').some(function (c) { return c.id === req.classId; })) fail_('BAD_REQUEST');
    const have = {}; let added = 0;
    live_(store, 'Students').forEach(function (s) { if (s.classId === req.classId) have[String(s.name).toLowerCase()] = 1; });
    (req.names || []).slice(0, 100).forEach(function (n) {
      n = clean_(n, 60); if (!n || have[n.toLowerCase()]) return;
      have[n.toLowerCase()] = 1; added++;
      store.put('Students', { id: newId_(), classId: req.classId, name: n, active: 1 });
    });
    return { added: added };
  }
  if (act === 'renameStudent') {
    const s = live_(store, 'Students').filter(function (x) { return x.id === req.id; })[0] || fail_('BAD_REQUEST');
    s.name = clean_(req.name, 60) || fail_('EMPTY'); store.put('Students', s);
    return { ok: true };
  }
  if (act === 'remove') { // chỉ ẩn đi, kết quả cũ vẫn còn trong Google Sheet
    const table = req.kind === 'class' ? 'Classes' : 'Students';
    const x = live_(store, table).filter(function (y) { return y.id === req.id; })[0] || fail_('BAD_REQUEST');
    x.active = 0; store.put(table, x);
    return { ok: true };
  }
  if (act === 'saveSettings') {
    store.set('settings', JSON.stringify({ minAttempts: int_(req.minAttempts, 1, 20), passScore: int_(req.passScore, 1, MAXQ), mode: req.mode === 'best' ? 'best' : 'each', v: 2 }));
    return { settings: settings_(store) };
  }
  fail_('BAD_REQUEST');
}

// ===== Phần nối với Google Sheet =====
const COLS = {
  Classes: ['id', 'name', 'active'],
  Students: ['id', 'classId', 'name', 'active', 'hero'],
  Attempts: ['id', 'studentId', 'className', 'studentName', 'startedAt', 'finishedAt', 'seconds', 'score', 'total', 'wrong', 'answers', 'status'],
};
function book_() {
  const p = PropertiesService.getScriptProperties(), id = p.getProperty('SHEET_ID');
  if (id) return SpreadsheetApp.openById(id);
  const ss = SpreadsheetApp.create('Writing Midterm Revision – Kết quả');
  p.setProperty('SHEET_ID', ss.getId());
  return ss;
}
function sheetStore_() {
  const ss = book_(), cache = {}, props = PropertiesService.getScriptProperties();
  function sheet(t) {
    let sh = ss.getSheetByName(t);
    if (!sh) {
      sh = ss.insertSheet(t);
      sh.getRange(1, 1, sh.getMaxRows(), COLS[t].length).setNumberFormat('@'); // lưu dạng chữ, không chạy công thức
      sh.getRange(1, 1, 1, COLS[t].length).setValues([COLS[t]]);
      sh.setFrozenRows(1);
    }
    return sh;
  }
  function all(t) {
    if (!cache[t]) {
      const v = sheet(t).getDataRange().getValues();
      if (v[0].length < COLS[t].length) sheet(t).getRange(1, 1, 1, COLS[t].length).setValues([COLS[t]]); // Sheet cũ chưa có cột mới
      cache[t] = v.slice(1).map(function (r) { const o = {}; COLS[t].forEach(function (k, i) { o[k] = r[i] == null ? '' : String(r[i]); }); return o; });
    }
    return cache[t].map(function (o) { return Object.assign({}, o); });
  }
  return {
    all: all,
    put: function (t, o) {
      const rows = all(t), i = rows.findIndex(function (r) { return r.id === o.id; }), n = (i < 0 ? rows.length : i) + 2, sh = sheet(t);
      if (n > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 200);
      sh.getRange(n, 1, 1, COLS[t].length).setNumberFormat('@').setValues([COLS[t].map(function (k) { return String(o[k] == null ? '' : o[k]); })]);
      delete cache[t];
    },
    get: function (k) { return props.getProperty(k); },
    set: function (k, v) { props.setProperty(k, v); },
  };
}
function checkPassword_(pw) {
  if (TEACHER_PASSWORD === 'DOI-MAT-KHAU' || TEACHER_PASSWORD.length < 8) fail_('SET_PASSWORD');
  const c = CacheService.getScriptCache(), n = Number(c.get('bad') || 0);
  if (n >= 20) fail_('TOO_MANY');
  if (String(pw || '') !== TEACHER_PASSWORD) { c.put('bad', String(n + 1), 300); fail_('BAD_PASSWORD'); }
}
function doGet() { return out_({ ok: true, data: 'Đang chạy tốt. Copy link này gửi vào website.' }); }
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
    return out_({ ok: true, data: handle(JSON.parse(e.postData.contents), sheetStore_(), checkPassword_) });
  } catch (err) {
    return out_({ ok: false, error: err.code || 'SERVER', detail: err.code ? '' : String(err) });
  } finally { SpreadsheetApp.flush(); lock.releaseLock(); }
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
