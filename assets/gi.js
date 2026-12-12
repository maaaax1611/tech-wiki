'use strict';
/* Hilfsfunktionen der Seite physik/gitter-interferometrie. */
const $ = s => document.querySelector(s);
const root = document.documentElement;
const tok = n => getComputedStyle(root).getPropertyValue(n).trim();
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MONO = '"JetBrains Mono", ui-monospace, Menlo, Consolas, monospace';
const DISP = '"IBM Plex Sans Condensed", "Arial Narrow", system-ui, sans-serif';
const nf = (v, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
function rgb(c) { c = c.replace('#', ''); if (c.length === 3) c = c.split('').map(x => x + x).join(''); const v = parseInt(c, 16); return [v >> 16 & 255, v >> 8 & 255, v & 255]; }
function rgba(c, a) { const [r, g, b] = rgb(c); return `rgba(${r},${g},${b},${a})`; }
function gauss() { let u = 0; while (u === 0) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); }
function fit(c) {
  const r = c.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.max(1, r.width), h = Math.max(1, r.height), W = Math.round(w * dpr), H = Math.round(h * dpr);
  if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
  const ctx = c.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
  return { ctx, w, h };
}
function frame(ctx, x0px, y0px, w, h, o) {
  const L = o.l ?? 48, R = o.r ?? 12, T = o.t ?? 12, B = o.b ?? 36;
  const bx = x0px + L, by = y0px + T, bw = Math.max(10, w - L - R), bh = Math.max(10, h - T - B);
  const tx = v => o.xlog ? Math.log10(v) : v;
  const X = v => bx + (tx(v) - tx(o.x0)) / (tx(o.x1) - tx(o.x0)) * bw, Y = v => by + bh - (v - o.y0) / (o.y1 - o.y0) * bh;
  ctx.font = `11px ${MONO}`; ctx.lineWidth = 1;
  const grid = tok('--grid'), muted = tok('--muted');
  for (const v of (o.xt || [])) { const x = X(v); ctx.strokeStyle = grid; ctx.beginPath(); ctx.moveTo(x, by); ctx.lineTo(x, by + bh); ctx.stroke(); ctx.fillStyle = muted; ctx.textAlign = 'center'; ctx.fillText(o.xf ? o.xf(v) : String(v), x, by + bh + 15); }
  for (const v of (o.yt || [])) { const y = Y(v); ctx.strokeStyle = grid; ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(bx + bw, y); ctx.stroke(); ctx.fillStyle = muted; ctx.textAlign = 'right'; ctx.fillText(o.yf ? o.yf(v) : String(v), bx - 6, y + 4); }
  ctx.strokeStyle = tok('--rule'); ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.stroke();
  ctx.fillStyle = muted; ctx.font = `12px ${DISP}`;
  if (o.xl) { ctx.textAlign = 'center'; ctx.fillText(o.xl, bx + bw / 2, by + bh + 31); }
  if (o.yl) { ctx.save(); ctx.translate(x0px + 12, by + bh / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText(o.yl, 0, 0); ctx.restore(); }
  return { X, Y, bx, by, bw, bh };
}
function clipBox(ctx, f) { ctx.save(); ctx.beginPath(); ctx.rect(f.bx, f.by, f.bw, f.bh); ctx.clip(); }
function niceStep(r) { const raw = r / 4, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p; return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p; }
function ticks(lo, hi) { const st = niceStep(hi - lo), a = []; for (let v = Math.ceil(lo / st) * st; v <= hi + st * 1e-6; v += st) a.push(+v.toFixed(10)); return { a, d: Math.max(0, -Math.floor(Math.log10(st) + 1e-9)) }; }
const mods = [];
const io = new IntersectionObserver(es => es.forEach(e => { if (e.target._mod) e.target._mod.visible = e.isIntersecting; }), { rootMargin: '100px' });
function reg(m) { m.visible = true; m.el._mod = m; io.observe(m.el); mods.push(m); new ResizeObserver(() => m.draw()).observe(m.el); return m; }
const redrawAll = () => mods.forEach(m => m.draw());
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', redrawAll);
new MutationObserver(redrawAll).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
let last = performance.now();
function loop(now) { const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now; for (const m of mods) if (m.anim && m.playing && m.visible) { m.step(dt); m.draw(); } requestAnimationFrame(loop); }
requestAnimationFrame(loop);
function playBtn(btn, m) { btn.addEventListener('click', () => { m.playing = !m.playing; btn.textContent = m.playing ? 'Pause' : 'Abspielen'; }); if (!m.playing) btn.textContent = 'Abspielen'; }
function rafDebounce(fn) { let p = false; return () => { if (p) return; p = true; requestAnimationFrame(() => { p = false; fn(); }); }; }
const SI = (v, unit, d = 2) => { const P = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p'], [1e-15, 'f']]; const a = Math.abs(v); if (a === 0) return `0 ${unit}`; for (const [f, p] of P) if (a >= f * 0.9995) { const x = v / f; return `${nf(x, Math.abs(x) < 10 ? d : Math.abs(x) < 100 ? Math.max(0, d - 1) : 0)} ${p}${unit}`; } return `${nf(v / 1e-15, d)} f${unit}`; };
/* Besselfunktion J1 über die Integraldarstellung J1(x) = 1/π ∫₀^π cos(τ − x sin τ) dτ (genau genug für x < 40) */
function J1(x) { const N = 96; let s = 0; for (let i = 0; i <= N; i++) { const t = Math.PI * i / N, w = (i === 0 || i === N) ? 0.5 : 1; s += w * Math.cos(t - x * Math.sin(t)); } return s / N; }
const airy = v => { if (Math.abs(v) < 1e-6) return 1; const a = 2 * J1(v) / v; return a * a; };
const sinc = v => Math.abs(v) < 1e-9 ? 1 : Math.sin(v) / v;
/* Fresnel-Integrale C(w), S(w) mit Hilfsfunktionen f, g (Fehler < 2·10⁻³) */
function fresnelCS(w) {
  const a = Math.abs(w), f = (1 + 0.926 * a) / (2 + 1.792 * a + 3.104 * a * a), g = 1 / (2 + 4.142 * a + 3.492 * a * a + 6.67 * a * a * a), p = Math.PI * a * a / 2;
  const C = 0.5 + f * Math.sin(p) - g * Math.cos(p), S = 0.5 - f * Math.cos(p) - g * Math.sin(p);
  return w < 0 ? [-C, -S] : [C, S];
}
/* Intensität als Farbe zwischen Fläche und Akzent */
function heat(img, o, q, s0, s1) { img.data[o] = s0[0] + (s1[0] - s0[0]) * q; img.data[o + 1] = s0[1] + (s1[1] - s0[1]) * q; img.data[o + 2] = s0[2] + (s1[2] - s0[2]) * q; img.data[o + 3] = 255; }
/* Wellenlänge (nm) → RGB 0…1, Näherung nach Bruton */
function wl2rgb(l) {
  let r = 0, g = 0, b = 0;
  if (l >= 380 && l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = (510 - l) / 20; }
  else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = (645 - l) / 65; } else if (l <= 780) { r = 1; }
  const f = l < 420 ? 0.3 + 0.7 * (l - 380) / 40 : l > 700 ? 0.3 + 0.7 * (780 - l) / 80 : 1;
  return [r * f, g * f, b * f].map(v => Math.max(0, v));
}
const wlcss = (l, a = 1) => { const [r, g, b] = wl2rgb(l); return `rgba(${Math.round(255 * r)},${Math.round(255 * g)},${Math.round(255 * b)},${a})`; };
/* Mehrfachspalt: Gitterfaktor [sin(Nπu)/(N sin πu)]², u = a·sinθ/λ */
function gfac(u, N) { const s = Math.sin(Math.PI * u); if (Math.abs(s) < 1e-9) return 1; const v = Math.sin(N * Math.PI * u) / (N * s); return v * v; }
