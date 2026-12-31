// CỔNG NHIỀU BÀI. Việc giao bài được lưu ngay trong bảng Classes của Google Sheet, nên không phải cài lại Apps Script:
//   "»bai|<mã lớp>|<mã bài>|202701032100|2|12|e" = giao bài cho lớp: hạn nộp (giờ Việt Nam, 0 = không có hạn), số lần làm, số câu cần đạt, e = lần nào cũng phải đạt / b = chỉ cần 1 lần
//   "»xoa|<mã học sinh>|<mã bài>|<mốc giờ>"      = giáo viên đã xoá kết quả bài này: bỏ qua các lần làm trước mốc đó
// Không sửa tay các dòng này. Đuôi "[hạn …]" trong tên lớp là cách lưu cũ của bài midterm, vẫn được hiểu.
const DUE_RE = /\s*\[hạn (\d{4}-\d{2}-\d{2}) (\d{2}:\d{2})\]\s*$/;
const dueAt = (day, time) => { const t = day ? Date.parse(`${day}T${time}:00+07:00`) : NaN; return isNaN(t) ? 0 : t; };
let resets = {};
function decode(r) {
  const real = [], rows = []; resets = {};
  r.classes.forEach(c => { c.name = String(c.name).normalize('NFC'); (c.name[0] === '»' ? rows : real).push(c); });
  real.forEach(c => {
    const m = c.name.match(DUE_RE); c.tag = m ? m[0] : ''; c.name = c.name.replace(DUE_RE, ''); c.jobs = [];
    if (m) c.jobs.push({ lesson: 'mid', day: m[1], time: m[2], due: dueAt(m[1], m[2]), minAttempts: r.settings.minAttempts, passScore: Math.min(lessonOf('mid').total, r.settings.passScore), mode: r.settings.mode });
  });
  rows.forEach(x => {
    const [kind, who, lesson, a, min, pass, mode] = x.name.slice(1).split('|');
    if (kind === 'xoa') { const o = resets[who + '|' + lesson], s = parseInt(a, 36); if (!o || s > o.sec) resets[who + '|' + lesson] = { sec: s, row: x.id }; return; }
    const c = real.find(c => c.id === who), L = lessonOf(lesson); if (kind !== 'bai' || !c || !L) return;
    const m = a.match(/^(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)$/), day = m ? `${m[1]}-${m[2]}-${m[3]}` : '', time = m ? `${m[4]}:${m[5]}` : '';
    const old = c.jobs.find(j => j.lesson === lesson), job = { lesson, row: x.id, day, time, due: dueAt(day, time), minAttempts: +min || L.minAttempts, passScore: Math.min(L.total, +pass || L.passScore), mode: mode === 'b' ? 'best' : 'each' };
    if (old) c.jobs[c.jobs.indexOf(old)] = job; else c.jobs.push(job);
  });
  r.classes = real; return r;
}
const jobName = (cid, j) => ['»bai', cid, j.lesson, j.day ? (j.day + j.time).replace(/\D/g, '') : '0', j.minAttempts, j.passScore, j.mode === 'best' ? 'b' : 'e'].join('|');
const jobOf = (c, lesson) => c && c.jobs.find(j => j.lesson === lesson);
const needOf = lesson => { const L = lessonOf(lesson); return { lesson, minAttempts: L.minAttempts, passScore: L.passScore, mode: 'each', due: 0 }; };
const secOf = a => Math.floor(Date.parse(a.finishedAt || a.startedAt) / 1000);
// Các lần làm một bài của một học sinh, và học sinh đã hoàn thành chưa
function progress(sid, attempts, job) {
  const L = lessonOf(job.lesson), r = resets[sid + '|' + job.lesson];
  const list = attempts.filter(a => lessonOfAttempt(a.id) === job.lesson && !(r && secOf(a) <= r.sec)).map(a => Object.assign({}, a, { passed: a.status === 'done' && a.score >= Math.ceil(job.passScore * a.total / L.total) }));
  const d = list.filter(a => a.status === 'done'), passed = d.filter(a => a.passed).length, top = d.slice().sort((p, q) => q.score / q.total - p.score / p.total)[0];
  return { job, attempts: list, done: d, passed, best: top ? `${top.score}/${top.total}` : '', complete: d.length >= job.minAttempts && passed >= (job.mode === 'each' ? job.minAttempts : 1) };
}
const rawApi = window.api;
window.api = async (action, data) => {
  if (action === 'submit' && !data.total) data = Object.assign({}, data, { total: data.answers.length });
  const r = await rawApi(action, data);
  return action === 'roster' || action === 'results' ? decode(r) : r;
};
