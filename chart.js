// Vẽ biểu đồ đường, cột (type: 'bar') và tròn (type: 'pie') từ dữ liệu trong file câu hỏi
function chartSVG(c) {
  const small = innerWidth < 600, W = small ? 460 : 860, H = small ? 330 : 350, L = small ? 50 : 58, R = small ? 92 : 130, T = 26, B = 40, n = c.x.length, col = ['#A85400', '#1C7A6F', '#1D5FBF', '#3A2A1C'], dash = ['', '9 5', '2 5', '12 4 2 4'];
  const X = i => L + (W - L - R) * i / (n - 1), Y = v => T + (H - T - B) * (1 - v / c.max), f = c.forecastFrom ? c.x.indexOf(c.forecastFrom) : n - 1;
  let s = '';
  if (c.type) return barPie(c, W, H, col);
  if (c.forecastFrom) s += `<rect x="${X(f)}" y="${T}" width="${X(n - 1) - X(f) + 28}" height="${H - T - B}" fill="#EDE6DA"/><text x="${(X(f) + X(n - 1)) / 2}" y="${T + 20}" text-anchor="middle" font-weight="700">FORECAST</text>`;
  for (let v = 0; v <= c.max; v += c.step) s += `<path d="M${L} ${Y(v)}H${X(n - 1)}" stroke="#E3D6C0"/><text x="${L - 10}" y="${Y(v) + 6}" text-anchor="end">${v}${c.unit}</text>`;
  c.x.forEach((x, i) => s += `<text x="${X(i)}" y="${H - 12}" text-anchor="middle">${x}</text>`);
  c.series.forEach((r, k) => {
    const line = (a, b) => r.v.slice(a, b + 1).map((v, i) => X(a + i) + ',' + Y(v)).join(' ');
    s += `<polyline points="${line(0, f)}" fill="none" stroke="${col[k]}" stroke-width="3.5" stroke-dasharray="${dash[k]}"/>`;
    if (f < n - 1) s += `<polyline points="${line(f, n - 1)}" fill="none" stroke="${col[k]}" stroke-width="3.5" stroke-dasharray="8 6"/>`;
    r.v.forEach((v, i) => {
      s += k % 2 ? `<rect x="${X(i) - 5}" y="${Y(v) - 5}" width="10" height="10" fill="${col[k]}"/>` : `<circle cx="${X(i)}" cy="${Y(v)}" r="5.5" fill="${i > f ? '#fff' : col[k]}" stroke="${col[k]}" stroke-width="2.5"/>`;
      if (c.series.length === 1) s += `<text x="${X(i)}" y="${Y(v) + (i && v < r.v[i - 1] ? 26 : -13)}" text-anchor="middle" font-weight="700">${v}</text>`;
    });
    if (c.series.length > 1) s += `<text x="${X(n - 1) + 14}" y="${Y(r.v[n - 1]) + 6}" fill="${col[k]}" font-weight="700">${r.name}</text>`;
  });
  return chartBox(c, W, H, s, c.title + '. ' + c.series.map(r => r.name + ': ' + r.v.join(', ')).join('. '));
}
const chartBox = (c, W, H, s, alt) => `<div class="chart"><p><b>${c.title}</b></p><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${alt}" font-size="17" fill="#3A2A1C">${s}</svg></div>`;
function barPie(c, W, H, col) {
  const alt = c.title + '. ' + c.series.map(r => (c.series.length > 1 ? r.name + ': ' : '') + c.x.map((x, i) => x + ' ' + r.v[i] + c.unit).join(', ')).join('. ');
  let s = '';
  if (c.type === 'pie') { // số liệu và tên ghi ở chú thích bên phải, trên miếng bánh chỉ ghi %
    H = 290; const fill = ['#A85400', '#1C7A6F', '#FFC857', '#1D5FBF', '#BFB3A2'], cx = W * .3, cy = H / 2, R = 130; let a = -Math.PI / 2;
    c.series[0].v.forEach((v, i) => {
      const b = a + v / 50 * Math.PI, m = (a + b) / 2, p = t => `${cx + R * Math.cos(t)} ${cy + R * Math.sin(t)}`;
      s += `<path d="M${cx} ${cy}L${p(a)}A${R} ${R} 0 ${v > 50 ? 1 : 0} 1 ${p(b)}Z" fill="${fill[i]}" stroke="#fff" stroke-width="3"/><text x="${cx + R * .74 * Math.cos(m)}" y="${cy + R * .74 * Math.sin(m) + 6}" text-anchor="middle" font-weight="700" fill="${i === 2 || i === 4 ? '#3A2A1C' : '#fff'}">${v}%</text>`;
      const y = cy - (c.x.length - 1) * 21 + i * 42, x = W * .62; s += `<rect x="${x}" y="${y - 11}" width="22" height="22" rx="4" fill="${fill[i]}"/><text x="${x + 34}" y="${y + 6}">${c.x[i]}</text>`; a = b;
    });
    return chartBox(c, W, H, s, alt);
  }
  const two = c.series.length, L = 50, T = two > 1 ? 50 : 26, B = 40, w = (W - L - 14) / c.x.length, bw = Math.min(two > 1 ? 58 : 90, w * .74 / two), Y = v => T + (H - T - B) * (1 - v / c.max);
  for (let v = 0; v <= c.max; v += c.step) s += `<path d="M${L} ${Y(v)}H${W - 14}" stroke="#E3D6C0"/><text x="${L - 9}" y="${Y(v) + 6}" text-anchor="end">${v}</text>`;
  c.x.forEach((x, i) => { const mid = L + w * (i + .5); s += `<text x="${mid}" y="${H - 14}" text-anchor="middle">${x}</text>`;
    c.series.forEach((r, k) => { const bx = mid - bw * two / 2 + k * bw; s += `<rect x="${bx + 2}" y="${Y(r.v[i])}" width="${bw - 4}" height="${Y(0) - Y(r.v[i])}" rx="3" fill="${two > 1 ? ['#A85400', '#FFC857'][k] : col[0]}"/><text x="${bx + bw / 2}" y="${Y(r.v[i]) - 7}" text-anchor="middle" font-weight="700">${r.v[i]}</text>`; }); });
  if (two > 1) c.series.forEach((r, k) => { const x = L + k * 130; s += `<rect x="${x}" y="8" width="20" height="20" rx="4" fill="${['#A85400', '#FFC857'][k]}"/><text x="${x + 29}" y="24">${r.name}</text>`; });
  return chartBox(c, W, H, s, alt);
}
