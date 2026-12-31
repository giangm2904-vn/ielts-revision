// Đồng hồ đếm ngược tới hạn nộp (giờ Việt Nam)
const dueText = t => { const f = o => new Intl.DateTimeFormat('vi-VN', Object.assign({ timeZone: 'Asia/Ho_Chi_Minh' }, o)).format(t); return `${f({ hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })}, ${f({ weekday: 'long' })} ${f({ day: '2-digit', month: '2-digit', year: 'numeric' })}`; };
function leftText(t) {
  const m = Math.ceil((t - Date.now()) / 60000); if (m <= 0) return 'Đã hết hạn';
  const d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60);
  return 'Còn ' + (d ? `${d} ngày${h ? ` ${h} giờ` : ''}` : h ? `${h} giờ ${m % 60} phút` : `${m} phút`);
}
const dueInner = t => { const over = t <= Date.now(); return `<b class="cd">⏳ ${leftText(t)}</b><span>Hạn nộp: <b>${dueText(t)}</b></span>${over ? '<span>Bài làm từ bây giờ sẽ được ghi là nộp muộn.</span>' : ''}`; };
const dueCls = t => 'due' + (t - Date.now() < 864e5 ? ' hot' : '');
const dueBox = t => t ? `<div class="${dueCls(t)}" lang="vi" data-due="${t}">${dueInner(t)}</div>` : '';
setInterval(() => document.querySelectorAll('[data-due]').forEach(e => { const t = +e.dataset.due; e.className = dueCls(t); e.innerHTML = dueInner(t); }), 20000);
