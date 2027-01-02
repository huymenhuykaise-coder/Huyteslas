// Công cụ sáng tạo cho studio.html
(() => {
if (new URLSearchParams(location.search).get('play')) return;
const $ = id => document.getElementById(id), view = $('view'), tune = $('tune');
if (!view || !tune) return;
const tao = (tag, attr = {}, ...con) => { const e = document.createElement(tag); Object.assign(e, attr); e.append(...con); return e; };
const nut = (chu, viec) => tao('button', { type: 'button', textContent: chu, onclick: viec });
const truot = (ten, min, max, val, viec) => {
  const so = tao('b', { textContent: val }), i = tao('input', { type: 'range', min, max, value: val });
  i.oninput = () => { so.textContent = i.value; viec(+i.value); };
  const o = tao('label', {}, tao('span', {}, ten, so), i);
  o.dat = v => { i.value = v; so.textContent = v; };
  return o;
};
document.head.append(tao('style', { textContent: `
#zoom #out,#zoom #z,#zoom #in{display:none}#msg{max-width:none;margin-left:auto}
#pub{grid-column:1/-1}
#khung{grid-area:view;position:relative;overflow:hidden;min-width:0;min-height:0;border-radius:22px;background:#000}
#san{position:absolute;inset:0}#khung #view{position:absolute;inset:0}
#lop,#net{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
#lop.sua{pointer-events:auto;touch-action:none}
.khoi{position:absolute;translate:-50% -50%}.khoi svg{width:100%;height:100%;overflow:visible}
.sua .khoi.chon{outline:2px dashed #fff;outline-offset:5px}
#st{grid-area:code;display:flex;flex-direction:column;gap:8px;min-height:0;padding:8px;border-radius:22px;border:1px solid #ffffff2b;
  background:linear-gradient(160deg,#ffffff1c,#ffffff08);box-shadow:inset 0 1px #ffffff40,0 16px 40px #000a;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);animation:vao .22s ease-out}
#st[hidden],#st [hidden],body.st #left{display:none!important}
#st .tab{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;flex:none}
#st button{padding:8px 6px;font-size:12px;transition:.15s}#st button.bat{background:#ededef!important;color:#111!important}
#st .than{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:8px;animation:vao .18s ease-out}
#st label span{display:flex;justify-content:space-between;font-size:12px}#st input{width:100%;accent-color:#fff}
.luoi{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;flex:none}.luoi button{aspect-ratio:1}.luoi svg{width:100%;height:100%;display:block}
.mau{grid-template-columns:repeat(6,1fr)}#st .mau button{padding:0;border-radius:50%!important;border:2px solid #fff3!important}#st .mau button.bat{border-color:#fff!important;transform:scale(1.18)}
.hang{display:grid;grid-template-columns:1fr 1fr;gap:5px;flex:none}
@keyframes vao{from{opacity:0;translate:-14px 0}}
@media(prefers-reduced-motion:reduce){#st,#st *{animation:none!important;transition:none!important}}
` }));

// 20 khối hình
const da = (n, r2 = 48) => 'M' + Array.from({ length: n }, (_, i) => {
  const a = i / n * 6.283 - 1.571, r = i % 2 ? r2 : 48;
  return (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1);
}).join('L') + 'Z';
const tron = r => `M${-r} 0a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
const HINH = [tron(48), 'M-44-44H44V44H-44Z', 'M-28-44H28Q44-44 44-28V28Q44 44 28 44H-28Q-44 44-44 28V-28Q-44-44-28-44Z',
  'M0-46L48 40H-48Z', 'M0-48L36 0 0 48-36 0Z', da(5), da(6), da(8), da(10, 20), da(8, 16), da(12, 28),
  'M0 44C-70 0-30-60 0-22C30-60 70 0 0 44Z', 'M-16-48H16V-16H48V16H16V48H-16V16H-48V-16H-16Z',
  'M-46-16H4V-40L48 0 4 40V16H-46Z', 'M14-46A48 48 0 1 0 46 24A38 38 0 0 1 14-46Z', 'M0-48Q36-6 36 14A36 34 0 1 1-36 14Q-36-6 0-48Z',
  'M-28-36H28L48 36H-48Z', 'M-24-34H48L24 34H-48Z', 'M-48 22A48 48 0 0 1 48 22Z', tron(48) + tron(24)];
const MAU = [...Array.from({ length: 24 }, (_, i) => `hsl(${i * 15} 90% 58%)`), '#ffffff', '#cccccc', '#999999', '#666666', '#333333', '#000000'];

const KHO = 'hcmSang:' + localStorage.getItem('hcmUser');
const moi = () => ({ khoi: [], net: [] });
let d; try { d = JSON.parse(localStorage.getItem(KHO)) || moi(); } catch { d = moi(); }
d.khoi.forEach(b => { if (b.pin === true) b.pin = 'dat'; });
let cam = [0, 0];
const lx = b => b.pin === 'dat' ? cam[0] : 0, ly = b => b.pin === 'dat' ? cam[1] : 0;
const luu = () => { try { localStorage.setItem(KHO, JSON.stringify(d)); } catch { $('msg').textContent = 'Bộ nhớ đầy.'; } };
let chon = null, tab = 0, to = false, mau = MAU[0], day = 4, zoom = 200, xoay = 0, keo = null;

const san = tao('div', { id: 'san' }), lop = tao('div', { id: 'lop' }), khung = tao('div', { id: 'khung' }, san);
const man = tao('div', { id: 'man' });
view.before(khung); san.append(view, lop); khung.append(man);
document.head.append(tao('style', { textContent: '#man{position:absolute;inset:0;z-index:2;pointer-events:none}.sua-man .khoi{pointer-events:auto}.sua-man .khoi.chon{outline:2px dashed #fff;outline-offset:5px}' }));
// Vị trí mới nhất của camera trong game
addEventListener('message', e => { if (e.source === view.contentWindow && e.data?.cam) { cam = e.data.cam; ve(); } });
const NGHE = `<script>{if(document.getElementById('d')){const P=CanvasRenderingContext2D.prototype,g=P.setTransform;let n=0,cu='';
P.setTransform=function(...a){if(!(n++%2)&&String([a[4],a[5]])!==cu){cu=String([a[4],a[5]]);parent.postMessage({cam:[a[4],a[5]]},'*')}return g.apply(this,a)}}}<\/script>`;
// Khối chắn: nhân vật (vật được tạo đầu tiên) không đi xuyên qua
const CHAN = `<script>{let tuong=[],f,dau=true;
addEventListener('message',e=>{if(e.data&&e.data.chan)tuong=e.data.chan});
const de=(x,y,c)=>tuong.some(t=>x<t[0]+t[2]&&x+c>t[0]&&y<t[1]+t[2]&&y+c>t[1]);
Object.defineProperty(window,'taoVat',{configurable:true,get:()=>f,set:g=>{f=(...a)=>{const v=g(...a);if(dau){dau=false;let x=v.x,y=v.y;
Object.defineProperties(v,{x:{get:()=>x,set:n=>{if(!de(n,y,v.co)||de(x,y,v.co))x=n}},y:{get:()=>y,set:n=>{if(!de(x,n,v.co)||de(x,y,v.co))y=n}}})}return v}}})}<\/script>`;
const guiChan = () => view.contentWindow?.postMessage({ chan: d.khoi.filter(b => b.chan && b.pin === 'dat').map(b => [b.x - b.s * .48, b.y - b.s * .48, b.s * .96]) }, '*');
view.addEventListener('load', guiChan);
const chayGoc = chay;
chay = () => { chayGoc(); cam = [0, 0]; if (view.srcdoc.includes('id="d"')) view.srcdoc = CHAN + view.srcdoc + NGHE; };
// Đổi toạ độ bản đồ <-> màn hình khi đổi kiểu gim
function doiGim(b, kieu) {
  const W = khung.offsetWidth / 2, H = khung.offsetHeight / 2, s = zoom / 200, a = xoay * Math.PI / 180;
  const quay = (x, y, g) => [x * Math.cos(g) - y * Math.sin(g), x * Math.sin(g) + y * Math.cos(g)];
  if (b.pin === 'man') { const [x, y] = quay(b.x - W, b.y - H, -a); b.x = x / s + W; b.y = y / s + H; b.s /= s; }
  else { b.x += lx(b); b.y += ly(b); }
  b.pin = kieu;
  if (kieu !== 'dat') b.chan = false;
  if (kieu === 'man') { const [x, y] = quay(b.x - W, b.y - H, a); b.x = x * s + W; b.y = y * s + H; b.s *= s; }
  else if (kieu === 'dat') { b.x -= cam[0]; b.y -= cam[1]; }
}
const NS = 'http://www.w3.org/2000/svg';
const svg = (tag, a) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); return e; };
const duong = n => svg('path', { d: n.d, stroke: n.c, 'stroke-width': n.w, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
const hinh = (k, c) => { const s = svg('svg', { viewBox: '-50 -50 100 100' }); s.append(svg('path', { d: HINH[k], fill: c, 'fill-rule': 'evenodd' })); return s; };
function ve() {
  guiChan();
  const net = svg('svg', { id: 'net' }); net.append(...d.net.map(duong));
  const ds = d.khoi.map((b, i) => {
    const o = tao('div', { className: 'khoi' + (b === chon ? ' chon' : '') }), s = hinh(b.k, b.c);
    o.dataset.i = i; if (b.chan) s.style.filter = 'drop-shadow(0 0 5px #fff)'; Object.assign(o.style, { left: b.x + lx(b) + 'px', top: b.y + ly(b) + 'px', width: b.s + 'px', height: b.s + 'px' });
    s.append(...b.net.map(duong)); o.append(s); return o;
  });
  lop.replaceChildren(...ds.filter((_, i) => d.khoi[i].pin !== 'man'), net);
  man.replaceChildren(...ds.filter((_, i) => d.khoi[i].pin === 'man'));
}
const bienDoi = () => san.style.transform = `rotate(${xoay}deg) scale(${zoom / 200})`;
// Đổi điểm chạm sang toạ độ trong ô kết quả (kể cả khi giao diện đang xoay ngang)
function diem(e) {
  const r = khung.getBoundingClientRect();
  let x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
  if (matchMedia('(orientation:portrait) and (pointer:coarse)').matches) [x, y] = [y, -x];
  const a = -xoay * Math.PI / 180, s = zoom / 200;
  return [(x * Math.cos(a) - y * Math.sin(a)) / s + khung.offsetWidth / 2, (x * Math.sin(a) + y * Math.cos(a)) / s + khung.offsetHeight / 2];
}
const trong = (b, x, y) => ((x - b.x - lx(b)) / b.s * 100).toFixed(1) + ' ' + ((y - b.y - ly(b)) / b.s * 100).toFixed(1);
lop.onpointerdown = e => {
  const [x, y] = diem(e), o = e.target.closest('.khoi'), b = o ? d.khoi[o.dataset.i] : null;
  lop.setPointerCapture(e.pointerId);
  if (tab === 2 && !to) {
    const p = b ? trong(b, x, y) : x.toFixed(1) + ' ' + y.toFixed(1);
    const n = { d: `M${p}l.1 0`, c: mau, w: b ? day * 100 / b.s : day, t: Date.now() };
    (b || d).net.push(n); keo = { n, b };
  } else {
    chon = b;
    if (b && tab === 2) b.c = mau;
    else if (b && !b.pin) keo = { b, dx: b.x - x, dy: b.y - y, di: true };
    capNhat();
  }
  ve();
};
lop.onpointermove = e => {
  if (!keo) return;
  const [x, y] = diem(e);
  if (keo.di) { keo.b.x = x + keo.dx; keo.b.y = y + keo.dy; }
  else keo.n.d += 'L' + (keo.b ? trong(keo.b, x, y) : x.toFixed(1) + ' ' + y.toFixed(1));
  ve();
};
lop.onpointerup = lop.onpointercancel = () => { keo = null; luu(); };

man.onpointerdown = e => {
  const o = e.target.closest('.khoi'); if (!o) return;
  chon = d.khoi[o.dataset.i]; if (tab === 2 && to) { chon.c = mau; luu(); }
  capNhat(); ve();
};
// Bảng điều khiển
const coKhoi = truot('Kích thước khối', 20, 400, 70, v => { if (chon && !chon.pin) { chon.s = v; ve(); luu(); } });
const nutGim = (chu, kieu) => nut(chu, () => {
  if (!chon) return;
  doiGim(chon, chon.pin === kieu ? false : kieu); capNhat(); ve(); luu();
});
const gimDat = nutGim('Gim xuống đất', 'dat'), gimMan = nutGim('Gim vào màn', 'man');
const chan = nut('Khối chắn', () => {
  if (!chon) return;
  if (chon.chan) chon.chan = false;
  else { if (chon.pin !== 'dat') doiGim(chon, 'dat'); chon.chan = true; }
  capNhat(); ve(); luu();
});
const capNhat = () => {
  chan.className = chon?.chan ? 'bat' : '';
  gimDat.className = chon?.pin === 'dat' ? 'bat' : '';
  gimMan.className = chon?.pin === 'man' ? 'bat' : '';
  if (chon) coKhoi.dat(Math.round(chon.s));
};
const phan = [
  [truot('Zoom (200 là cỡ gốc)', 1, 1000, 200, v => { zoom = v; bienDoi(); }),
   truot('Xoay màn hình (độ)', 0, 360, 0, v => { xoay = v; bienDoi(); }),
   nut('Đặt lại', () => { zoom = 200; xoay = 0; phan[0][0].dat(200); phan[0][1].dat(0); bienDoi(); })],
  [tao('div', { className: 'luoi' }, ...HINH.map((_, k) => {
     const b = nut('', () => {
       chon = { k, x: khung.offsetWidth / 2, y: khung.offsetHeight / 2, s: 70, c: MAU[k], net: [] };
       d.khoi.push(chon); capNhat(); ve(); luu();
     });
     b.append(hinh(k, '#fff')); b.setAttribute('aria-label', 'Thêm khối ' + (k + 1)); return b;
   })), coKhoi, tao('div', { className: 'hang' }, gimDat, gimMan), chan, tao('div', { className: 'hang' }, nut('Xóa khối', () => { d.khoi = d.khoi.filter(b => b !== chon); chon = null; capNhat(); ve(); luu(); }))]
];
const but = nut('Bút mực', () => kieu(false)), thung = nut('Tô khối', () => kieu(true));
const kieu = v => { to = v; but.className = v ? '' : 'bat'; thung.className = v ? 'bat' : ''; };
const bang = tao('div', { className: 'luoi mau' }, ...MAU.map((c, i) => {
  const b = nut('', () => { mau = c; [...bang.children].forEach(x => x.className = x === b ? 'bat' : ''); });
  b.style.setProperty('background', c, 'important'); b.setAttribute('aria-label', 'Màu ' + (i + 1)); if (!i) b.className = 'bat'; return b;
}));
phan.push([tao('div', { className: 'hang' }, but, thung), truot('Độ dày mực', 1, 10, 4, v => day = v), bang,
  tao('div', { className: 'hang' },
    nut('Gim nét vẽ', () => {
      d.khoi.forEach(b => { if (b.net.length && !b.pin) doiGim(b, 'dat'); }); ve(); capNhat(); luu();
      $('msg').textContent = 'Đã gim hình vẽ tại chỗ.';
    }),
    nut('Hoàn tác', () => {
      const ds = [d, ...d.khoi].filter(o => o.net.length).sort((a, b) => b.net.at(-1).t - a.net.at(-1).t);
      if (ds[0]) { ds[0].net.pop(); ve(); luu(); }
    }))]);
kieu(false);
const than = tao('div', { className: 'than' });
const tabs = ['Góc nhìn', 'Thêm khối', 'Tô và vẽ'].map((t, i) => nut(t, () => mo(i)));
const st = tao('div', { id: 'st', hidden: true }, tao('div', { className: 'tab' }, ...tabs), than);
document.body.append(st);
function mo(i) {
  tab = i; tabs.forEach((b, j) => b.className = i === j ? 'bat' : '');
  than.replaceChildren(...phan[i]); lop.classList.toggle('sua', i > 0); man.classList.toggle('sua-man', i > 0);
}
const moNut = nut('Công cụ sáng tạo', () => {
  st.hidden = !st.hidden;
  document.body.classList.toggle('st', !st.hidden);
  moNut.textContent = st.hidden ? 'Công cụ sáng tạo' : 'Quay lại code';
  if (st.hidden) { lop.classList.remove('sua'); man.classList.remove('sua-man'); chon = null; } else mo(tab);
  ve();
});
tune.after(moNut);
$('fresh').addEventListener('click', () => { d = moi(); chon = null; ve(); luu(); });
ve();
if ($('code').value) chay();
})();
