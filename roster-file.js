// Đọc danh sách lớp và học sinh từ file Excel (.xlsx) hoặc .csv ngay trên máy giáo viên. File không được gửi đi đâu.
const RosterFile = (() => {
  // .xlsx là file zip chứa các file xml
  async function unzip(buf) {
    const d = new DataView(buf), u8 = new Uint8Array(buf), out = {}; let e = buf.byteLength - 22;
    while (e >= 0 && d.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw Error('ZIP');
    let p = d.getUint32(e + 16, true);
    for (let i = d.getUint16(e + 10, true); i > 0; i--) {
      const how = d.getUint16(p + 10, true), size = d.getUint32(p + 20, true), nl = d.getUint16(p + 28, true), at = d.getUint32(p + 42, true), name = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl));
      if (/\.(xml|rels)$/.test(name)) out[name] = async () => {
        const s = at + 30 + d.getUint16(at + 26, true) + d.getUint16(at + 28, true), raw = u8.subarray(s, s + size);
        const txt = how ? await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text() : new TextDecoder().decode(raw);
        return new DOMParser().parseFromString(txt, 'application/xml');
      };
      p += 46 + nl + d.getUint16(p + 30, true) + d.getUint16(p + 32, true);
    }
    return out;
  }
  const tags = (x, n) => [...x.getElementsByTagNameNS('*', n)];
  const texts = x => tags(x, 't').filter(t => t.parentNode.localName !== 'rPh').map(t => t.textContent).join('');
  async function xlsx(buf) {
    const z = await unzip(buf); if (!z['xl/workbook.xml']) throw Error('ZIP');
    const str = z['xl/sharedStrings.xml'] ? tags(await z['xl/sharedStrings.xml'](), 'si').map(texts) : [], rel = {};
    tags(await z['xl/_rels/workbook.xml.rels'](), 'Relationship').forEach(r => rel[r.getAttribute('Id')] = r.getAttribute('Target').replace(/^\/?(xl\/)?/, 'xl/'));
    const sheets = [];
    for (const s of tags(await z['xl/workbook.xml'](), 'sheet')) {
      const f = z[rel[[...s.attributes].find(a => a.localName === 'id' && a.name !== 'id').value]]; if (!f || /hidden/i.test(s.getAttribute('state') || '')) continue;
      const rows = []; tags(await f(), 'row').forEach((r, i) => {
        const row = rows[(+r.getAttribute('r') || i + 1) - 1] = [];
        tags(r, 'c').forEach((c, j) => {
          const ref = (c.getAttribute('r') || '').match(/^[A-Z]+/), k = ref ? [...ref[0]].reduce((n, x) => n * 26 + x.charCodeAt(0) - 64, 0) - 1 : j, t = c.getAttribute('t'), v = tags(c, 'v')[0];
          row[k] = t === 's' ? str[+v.textContent] : t === 'inlineStr' ? texts(c) : v ? v.textContent : '';
        });
      });
      sheets.push({ name: s.getAttribute('name'), rows: Array.from(rows, r => Array.from(r || [], x => x || '')) });
    }
    return sheets;
  }
  function csv(buf) {
    const u = new Uint8Array(buf), t = new TextDecoder(u[0] === 0xff && u[1] === 0xfe ? 'utf-16le' : 'utf-8').decode(buf).replace(/^\ufeff/, ''), first = t.split('\n')[0];
    const sep = ['\t', ';', ','].sort((a, b) => first.split(b).length - first.split(a).length)[0], rows = [[]]; let cell = '', q = false;
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (q) { if (c === '"') { if (t[i + 1] === '"') { cell += c; i++; } else q = false; } else cell += c; }
      else if (c === '"' && !cell) q = true; else if (c === sep) { rows[rows.length - 1].push(cell); cell = ''; } else if (c === '\n') { rows[rows.length - 1].push(cell); cell = ''; rows.push([]); } else if (c !== '\r') cell += c;
    }
    rows[rows.length - 1].push(cell); return [{ name: '', rows }];
  }
  // Tìm cột tên và cột lớp
  const clean = s => String(s == null ? '' : s).normalize('NFC').replace(/\s+/g, ' ').trim();
  const flat = s => clean(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\(.*?\)/g, '').replace(/[^a-z& ]/g, ' ').replace(/\s+/g, ' ').trim();
  const H = {
    cls: /^((ten|ma) )?lop( hoc)?$|^class( name| code)?$/, last: /^(ho|ho dem|ho lot|ho (va |& )?(ten )?(dem|lot)|last ?name|surname|family name)$/, first: /^(ten|first ?name|given name)$/,
    name: /^(ho (va |& )?)?ten( day du)?( (cua )?(hoc sinh|hoc vien|hs|hv))?$|^(hoc sinh|hoc vien)$|^(full ?name|name|students?|students? (full )?names?|names? of students?)$/
  };
  const isName = s => { s = clean(s); return /\p{L}{2,}/u.test(s) && !/[@\d]/.test(s) && s.length <= 60 && !/^(tong|si so|ghi chu|danh sach|giao vien)/.test(flat(s)); };
  const plainSheet = n => !n || /^(sheet|trang tinh|trang)\s*\d*$/i.test(flat(n) || 'sheet');
  function read(sheets) {
    const groups = [], add = (cls, name) => { let g = groups.find(g => g.cls.toLowerCase() === cls.toLowerCase()); if (!g) groups.push(g = { cls, names: [], dup: [] }); (g.names.some(n => n.toLowerCase() === name.toLowerCase()) ? g.dup : g.names).push(name); };
    for (const { name: sheet, rows } of sheets) {
      let head = -1, col = {};
      for (let i = 0; i < Math.min(rows.length, 20) && head < 0; i++) {
        const c = {}; rows[i].forEach((x, k) => { const f = flat(x), key = H.cls.test(f) ? 'cls' : H.last.test(f) ? 'last' : H.first.test(f) ? 'first' : H.name.test(f) ? 'name' : ''; if (key && c[key] === undefined) c[key] = k; });
        if (c.name !== undefined || c.first !== undefined) { head = i; col = c; }
      }
      if (head < 0) { // không có dòng tiêu đề: cột có nhiều tên nhất
        const n = []; rows.forEach(r => r.forEach((x, k) => { if (isName(x)) n[k] = (n[k] || 0) + 1 + (clean(x).includes(' ') ? 1 : 0); }));
        const best = Math.max(0, ...n.filter(Boolean)); if (!best) continue; col = { name: n.indexOf(best) };
      }
      const above = rows.slice(0, Math.max(0, head)).flat().map(clean).map(x => x.match(/(?:lớp|class)\s*:?\s*([\p{L}\d][\p{L}\d ._-]{0,30})$/iu)).find(Boolean);
      const base = above ? above[1].trim() : plainSheet(sheet) ? '' : clean(sheet); let cls = base;
      rows.slice(head + 1).forEach(r => {
        if (col.cls !== undefined && clean(r[col.cls])) cls = clean(r[col.cls]).slice(0, 35);
        const n = col.name !== undefined ? clean(r[col.name]) : clean([r[col.last], r[col.first]].map(clean).join(' '));
        if (isName(n)) add(cls, n);
      });
    }
    return groups;
  }
  return { async open(file) { const b = await file.arrayBuffer(), u = new Uint8Array(b); return read(u[0] === 0x50 && u[1] === 0x4b ? await xlsx(b) : u[0] === 0xd0 && u[1] === 0xcf ? (() => { throw Error('XLS'); })() : csv(b)); } };
})();
