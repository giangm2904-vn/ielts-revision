// DANH SÁCH BÀI. Muốn thêm bài mới: tạo file câu hỏi như lesson-ielts-format.js, thêm vào index.html + teacher.html, rồi thêm tên vào LESSONS.
// id: chữ thường và số, không đổi sau khi đã có học sinh làm. Mỗi bài tối đa 5 round.
// level: folder của bài (pre, cd, cb, ms, pl; 'all' = có trong mọi folder).
const FOLDERS = [['pre', 'PRE-IELTS', /^pre/i], ['cd', 'CONDO', /^(cd|condo)/i], ['cb', 'CABIN', /^(cb|cabin)/i], ['ms', 'MANSION', /^(ms|mansion)/i], ['pl', 'PALACE', /^(pl|palace)/i]];
const folderOf = className => (FOLDERS.find(f => f[2].test(className.trim())) || [''])[0]; // lớp vào folder theo chữ đầu của tên lớp
const LESSONS = [
  Object.assign(QUIZ, { id: 'mid', level: 'cb', title: 'CB Writing Midterm Revision', icon: '✍️', about: 'Trends, cause and effect, problems and solutions, processes.', minAttempts: 2, passScore: 42, lands: [
    { spot: 0, land: 'Golden Peaks', badge: '🏔️', item: 'Peak Badge', go: 'Climb the mountain. Watch the numbers go up and down!' },
    { spot: 1, land: 'Twin Bridges', badge: '🌉', item: 'Bridge Badge', go: 'Cross the valley. Build strong sentences like strong bridges!' },
    { spot: 2, land: 'Storm Forest', badge: '💎', item: 'Crystal Badge', go: 'Find out what causes the storm, and what happens next!' },
    { spot: 3, land: 'Lantern Bay', badge: '⛵', item: 'Harbour Badge', go: 'Too many tourists! Help the town find solutions.' },
    { spot: 4, land: 'Ice Cream Factory', badge: '🍦', item: 'Ice Cream Badge', go: 'Follow every step of the process to the finish!' }] }),
  CD_LESSON,
  FORMAT_LESSON
];
LESSONS.forEach(L => { // thêm số câu, vị trí của từng câu trong round
  L.qs = []; L.starts = [];
  L.parts.forEach((p, k) => { L.starts.push(L.qs.length); p.qs.forEach((q, j) => L.qs.push(Object.assign({}, q, { n: L.qs.length + 1, part: p.title, k2: k, j, size: p.qs.length }))); });
  L.total = L.qs.length;
});
const lessonOf = id => LESSONS.find(L => L.id === id);
const lessonOfAttempt = id => (String(id).match(/^l-([a-z0-9]+)-/) || [0, 'mid'])[1]; // mã cũ không ghi tên bài = bài midterm
const place = (L, n) => { const q = L.qs[n - 1]; return `Round ${q.k2 + 1} câu ${q.j + 1}`; };
