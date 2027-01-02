// Nút điều khiển cho studio.html (đặt sau sangtao.js)
(() => {
const $ = id => document.getElementById(id), view = $('view'), box = $('box');
if (!view || !box || typeof chay !== 'function') return;
const tao = (tag, attr = {}, ...con) => { const e = document.createElement(tag); Object.assign(e, attr); e.append(...con); return e; };
const nut = (chu, viec) => tao('button', { type: 'button', textContent: chu, onclick: viec });
document.head.append(tao('style', { textContent: `
.dk{position:absolute;z-index:3;translate:-50% -50%;aspect-ratio:1;border-radius:50%;touch-action:none;user-select:none;-webkit-user-select:none;
  background:radial-gradient(circle,#181818cc,#101010cc);border:2px solid #3a3a3a;box-shadow:inset 0 4px 12px #000c,0 10px 25px #0008}
.dk *{pointer-events:none}
.dk.p{border-radius:18%;display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);gap:3%;padding:7%;background:#161616cc}
.dk.p i{display:grid;place-items:center;font-style:normal;color:#e0e0e0;background:#1e1e1e;border:1px solid #3a3a3a;border-radius:22%;box-shadow:0 3px 0 #0a0a0a,inset 0 1px #ffffff14;transition:transform .08s,background .08s}
.dk.p i.on{background:#3a3a3a;border-color:#888;translate:0 2px;box-shadow:0 1px 0 #0a0a0a}
.dk.j b{position:absolute;left:29%;top:29%;width:42%;height:42%;border-radius:50%;background:radial-gradient(circle at 35% 35%,#444,#1f1f1f);border:1px solid #666;box-shadow:0 6px 14px #000a,inset 0 1px 2px #fff3}
.sua-nut .dk{cursor:move}.sua-nut .dk.chon{outline:2px dashed #fff;outline-offset:4px}
#nb{grid-area:code;display:flex;flex-direction:column;gap:8px;min-height:0;overflow:auto;padding:10px;border-radius:22px;border:1px solid #ffffff2b;background:linear-gradient(160deg,#ffffff1c,#ffffff08);box-shadow:inset 0 1px #ffffff40,0 16px 40px #000a;animation:nbvao .2s ease-out}
#nb[hidden],body.nb #left{display:none!important}#nb button{flex:none;font-size:13px}#nb button:disabled{opacity:.35}#nb input{width:100%;accent-color:#ddd}#nb label{font-size:12px}
@keyframes nbvao{from{opacity:0;translate:-14px 0}}
` }));

let khung = $('khung');
if (!khung) {
  khung = tao('div', { id: 'khung' });
  khung.style.cssText = 'grid-area:view;position:relative;overflow:hidden;min-width:0;min-height:0';
  view.before(khung); khung.append(view);
}
const KHO = 'hcmNut:' + localStorage.getItem('hcmUser');
const macDinh = () => [{ loai: 'p', x: .16, y: .72, co: 34 }, { loai: 'j', x: .84, y: .72, co: 30 }];
let ds; try { ds = JSON.parse(localStorage.getItem(KHO)) || macDinh(); } catch { ds = macDinh(); }
const luu = () => { try { localStorage.setItem(KHO, JSON.stringify(ds)); } catch {} };
let chon = null, sua = false;

// Gửi phím mũi tên vào game
const giu = new Map();
const gui = () => {
  const p = new Set([...giu.values()].flat());
  view.contentWindow?.postMessage({ nutBam: [...p] }, '*');
};
const NGHE = `<script>{let cu=[];addEventListener('message',e=>{const m=e.data&&e.data.nutBam;if(!m)return;
const ban=(t,k)=>document.body.dispatchEvent(new KeyboardEvent(t,{key:k,code:k,bubbles:true}));
cu.filter(k=>!m.includes(k)).forEach(k=>ban('keyup',k));m.filter(k=>!cu.includes(k)).forEach(k=>ban('keydown',k));cu=m});
const s=document.createElement('style');s.textContent='#d{display:none!important}';document.head.append(s)}<\/script>`;
const chayGoc = chay;
chay = () => { chayGoc(); view.srcdoc += NGHE; };

// Toạ độ chạm so với tâm, đúng cả khi giao diện tự xoay ngang
function lech(e, o) {
  const r = o.getBoundingClientRect();
  const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
  return matchMedia('(orientation:portrait) and (pointer:coarse)').matches ? [y, -x] : [x, y];
}
function ve() {
  khung.querySelectorAll('.dk').forEach(e => e.remove());
  giu.clear(); gui();
  const canh = Math.min(khung.offsetWidth, khung.offsetHeight);
  ds.forEach((n, i) => {
    const o = tao('div', { className: 'dk ' + n.loai + (sua && n === chon ? ' chon' : '') });
    const w = canh * n.co / 100;
    Object.assign(o.style, { left: n.x * 100 + '%', top: n.y * 100 + '%', width: w + 'px', height: w + 'px', fontSize: w / 8 + 'px' });
    if (n.loai === 'p') [['▲', '1/2', 'ArrowUp'], ['◀', '2/1', 'ArrowLeft'], ['▶', '2/3', 'ArrowRight'], ['▼', '3/2', 'ArrowDown']].forEach(([c, cho, k]) => {
      const m = tao('i', { textContent: c }); m.style.gridArea = cho; m.dataset.k = k; o.append(m);
    });
    else o.append(tao('b'));
    let keo = null;
    const bam = e => {
      const [x, y] = lech(e, o), ban = o.offsetWidth / 2, k = [];
      if (x < -ban * .25) k.push('ArrowLeft'); if (x > ban * .25) k.push('ArrowRight');
      if (y < -ban * .25) k.push('ArrowUp'); if (y > ban * .25) k.push('ArrowDown');
      giu.set(i, k); gui();
      o.querySelectorAll('i').forEach(m => m.classList.toggle('on', k.includes(m.dataset.k)));
      if (n.loai === 'j') {
        const ti = Math.min(1, ban * .6 / (Math.hypot(x, y) || 1));
        o.firstChild.style.translate = `${x * ti}px ${y * ti}px`;
      }
    };
    o.onpointerdown = e => {
      e.preventDefault(); o.setPointerCapture(e.pointerId);
      if (!sua) { keo = true; return bam(e); }
      chon = n; capNhat();
      khung.querySelectorAll('.dk').forEach(x => x.classList.toggle('chon', x === o));
      if (!n.gim) keo = { e: lech(e, khung), x: n.x, y: n.y };
    };
    o.onpointermove = e => {
      if (!keo) return;
      if (!sua) return bam(e);
      const p = lech(e, khung);
      n.x = Math.max(0, Math.min(1, keo.x + (p[0] - keo.e[0]) / khung.offsetWidth));
      n.y = Math.max(0, Math.min(1, keo.y + (p[1] - keo.e[1]) / khung.offsetHeight));
      o.style.left = n.x * 100 + '%'; o.style.top = n.y * 100 + '%';
    };
    o.onpointerup = o.onpointercancel = () => {
      keo = null; luu(); giu.delete(i); gui();
      o.querySelectorAll('i').forEach(m => m.classList.remove('on'));
      if (n.loai === 'j') o.firstChild.style.translate = '';
    };
    khung.append(o);
  });
}

const so = tao('b'), co = tao('input', { type: 'range', min: 5, max: 50 });
co.oninput = () => { if (!chon || chon.gim) return; chon.co = +co.value; luu(); capNhat(); ve(); };
const them = (chu, loai) => nut(chu, () => {
  if (ds.length >= 2) return;
  ds.push(chon = { loai, x: .5, y: .6, co: 30 }); luu(); capNhat(); ve();
});
const themP = them('Thêm D-pad', 'p'), themJ = them('Thêm cần xoay', 'j');
const gim = nut('Gim nút', () => { chon.gim = !chon.gim; luu(); capNhat(); });
const xoa = nut('Xóa nút', () => { ds = ds.filter(n => n !== chon); chon = null; luu(); capNhat(); ve(); });
const capNhat = () => {
  themP.disabled = themJ.disabled = ds.length >= 2;
  xoa.disabled = gim.disabled = !chon;
  co.disabled = !chon || !!chon.gim;
  gim.textContent = chon?.gim ? 'Bỏ gim' : 'Gim nút';
  if (chon) co.value = chon.co;
  so.textContent = chon ? ' ' + chon.co + '%' : ' (chạm vào một nút)';
};
const dong = v => { sua = v; $('nb').hidden = !v; document.body.classList.toggle('nb', v); khung.classList.toggle('sua-nut', v); chon = null; capNhat(); ve(); };
document.body.append(tao('div', { id: 'nb', hidden: true },
  themP, themJ, tao('label', {}, 'Kích thước', so), co, gim, xoa,
  nut('Dùng nút mặc định', () => { ds = macDinh(); chon = null; luu(); capNhat(); ve(); }),
  nut('Bỏ hết nút', () => { ds = []; chon = null; luu(); capNhat(); ve(); }),
  nut('Xong', () => dong(false))));
$('done').before(nut('Nút điều khiển', () => {
  box.close();
  if (document.body.classList.contains('st')) [...document.querySelectorAll('#bar button')].find(b => b.textContent === 'Quay lại code')?.click();
  dong(true);
}));
new ResizeObserver(ve).observe(khung);
if ($('code').value) chay();
})();
