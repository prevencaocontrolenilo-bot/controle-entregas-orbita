import { approvedItems, shouldRun, flakeCount } from './config.js';
const KEY = 'orbita.natal';
let root, raf, canvas, flakes = [], mouse = { x: 0, y: 0 };
const reducedQ = matchMedia('(prefers-reduced-motion: reduce)');

export function mount({ base = './assets/', force } = {}) {
  if (root) return;
  root = document.createElement('div'); root.className = 'nt-layer'; root.setAttribute('aria-hidden', 'true');
  canvas = document.createElement('canvas'); canvas.className = 'nt-snow'; root.append(canvas);
  for (const it of approvedItems()) {
    const el = document.createElement('img');
    el.src = base + it.file; el.alt = ''; el.decoding = 'async'; el.loading = 'lazy'; el.draggable = false;
    el.className = `nt-item nt-${it.place} nt-in-${it.anim} nt-h-${it.hover}`; el.style.width = it.w; el.dataset.depth = it.place === 'top' ? 0.4 : 1;
    el.addEventListener('click', () => burst(el));
    root.append(el);
  }
  const corner = document.createElement('div'); corner.className = 'nt-ground'; root.append(corner);
  document.body.append(root);
  resize(); addEventListener('resize', resize); addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('visibilitychange', onVis);
  if (!reducedQ.matches) loop();
}
export function unmount() {
  if (!root) return; cancelAnimationFrame(raf); root.remove(); root = null; flakes = [];
  removeEventListener('resize', resize); removeEventListener('pointermove', onMove); document.removeEventListener('visibilitychange', onVis);
}
export function setPref(v) { localStorage.setItem(KEY, v); v === 'off' ? unmount() : mount(); }
export const getPref = () => localStorage.getItem(KEY);

function resize() {
  canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio;
  const n = flakeCount(innerWidth, reducedQ.matches);
  flakes = Array.from({ length: n }, () => ({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: (Math.random() * 2.2 + 0.8) * devicePixelRatio, v: Math.random() * 0.6 + 0.3, d: Math.random() * 6 }));
}
function onMove(e) {
  mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5;
  if (reducedQ.matches || !root) return;
  root.querySelectorAll('.nt-item').forEach((el) => { const k = 10 * el.dataset.depth; el.style.translate = `${-mouse.x * k}px ${-mouse.y * k * 0.5}px`; });
}
function onVis() { if (document.hidden) cancelAnimationFrame(raf); else if (!reducedQ.matches) loop(); }
function loop() {
  const c = canvas.getContext('2d'); c.clearRect(0, 0, canvas.width, canvas.height); c.fillStyle = 'rgba(255,255,255,.85)';
  const t = performance.now() / 1000;
  for (const f of flakes) {
    f.y += f.v * devicePixelRatio; f.x += Math.sin(t + f.d) * 0.3 + mouse.x * 0.8;
    if (f.y > canvas.height) { f.y = -5; f.x = Math.random() * canvas.width; }
    c.beginPath(); c.arc(f.x, f.y, f.r, 0, 7); c.fill();
  }
  raf = requestAnimationFrame(loop);
}
function burst(el) {
  if (reducedQ.matches) return;
  el.classList.remove('nt-hit'); void el.offsetWidth; el.classList.add('nt-hit');
  const r = el.getBoundingClientRect();
  for (let i = 0; i < 14; i++) {
    const s = document.createElement('i'); s.className = 'nt-spark';
    s.style.left = r.left + r.width / 2 + 'px'; s.style.top = r.top + r.height / 3 + 'px';
    s.style.setProperty('--dx', (Math.random() - 0.5) * 160 + 'px'); s.style.setProperty('--dy', -Math.random() * 140 + 'px');
    root.append(s); setTimeout(() => s.remove(), 900);
  }
}
export function autoStart(opts) {
  if (shouldRun({ pref: getPref(), saveData: navigator.connection?.saveData })) mount(opts);
}
