// Giao diện kính tối dùng chung cho index, home, studio
(() => {
const css = `
:root{color-scheme:dark;--g:#17171bcc;--line:#ffffff1f;--ink:#e9e9ec}
html{background:#050507!important}
body{background:transparent!important;color:var(--ink);font-family:Inter,system-ui,sans-serif!important}
/* các mảng kính ở nền */
#shards{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
#shards i{position:absolute;background:linear-gradient(155deg,#1f1f25,#0d0d11 60%,#17161f);
  box-shadow:inset 0 1px #ffffff2e,inset 1px 0 #ffffff14;transition:clip-path 1.6s,transform .5s}
#shards b{position:absolute;inset:0;background:radial-gradient(320px at var(--x,50%) var(--y,40%),#8f86b840,transparent 70%)}
/* tấm kính */
.card,header,#menu,#top,#zoom,#left,#bar{background:var(--g)!important;border:1px solid var(--line)!important;
  border-radius:20px!important;box-shadow:inset 0 1px #ffffff1f,0 18px 50px #0009;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:var(--ink)!important}
button{background:#ffffff12!important;border:1px solid var(--line)!important;color:var(--ink)!important;border-radius:8px!important;transition:background .15s,color .15s}
button:hover{background:#ffffff24!important}
:focus-visible{outline:2px solid #b9abff;outline-offset:2px}
input,select,textarea{background:#0b0b0ee6!important;color:var(--ink)!important;border-color:var(--line)!important;border-radius:10px!important}
.card form>button:not(.link),#run{background:#d9d9dd!important;color:#111114!important}
.card form>button:not(.link):hover,#run:hover{background:#36d67e!important;color:#04140a!important}

/* đăng nhập */
.stage::before{display:none!important}
.stage .card{transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .2s;padding:28px 22px}
.card button.link{background:none!important;border:0!important;color:#b9abff!important}
.card .tabs button[aria-pressed="true"]{background:#d9d9dd!important;color:#111114!important}
.logo{font-family:Inter,system-ui,sans-serif!important;font-weight:550!important;font-size:3rem!important;letter-spacing:-.045em!important;text-shadow:none!important;color:#dcdce0}
.stage .robot{filter:drop-shadow(0 0 24px #8f86b866)!important}

/* trang chủ */
#games header,#create header{margin:12px;padding:10px 14px!important;align-items:center}
#games header::before{content:"▪ HCM";margin-right:auto;font-weight:550;white-space:nowrap;padding-right:12px}
#create header button,#menu,#menuBtn{padding:11px 16px}
#menuBtn{padding:0;background:#17171b!important}
#games>main,#create>main{margin:0 12px;padding:26px 20px 100px;min-height:calc(100dvh - 104px);
  background:linear-gradient(160deg,#16161acc,#0b0b0ecc);border:1px solid var(--line);border-radius:20px}
main h1{font-size:clamp(2rem,7vw,4rem)!important;font-weight:500;letter-spacing:-.045em;margin-top:0;color:#dcdce0}
#veil,#create{--bg:#050507}#veil{background:#050507!important}

/* studio */
#left{padding:6px}
#view{border:1px solid var(--line)!important;border-radius:20px!important;box-shadow:0 18px 50px #0009!important}
/* robot không có khung */
#bot,#bot:hover{background:none!important;border:0!important;box-shadow:none!important}
/* hai nút tròn trên thanh trên */
#games header{gap:10px}
#search{flex:0 1 300px;min-width:0}
#menuBtn{display:none!important}
#games header .dock{position:static!important;inset:auto!important;margin:0!important;transform:none;display:grid!important;place-items:center;flex:none;
  width:46px!important;height:46px!important;min-width:0!important;padding:0!important;border-radius:50%!important;font-size:0!important;
  background:linear-gradient(160deg,#ffffff24,#ffffff0a)!important;box-shadow:inset 0 1px #ffffff40,0 6px 18px #0008;
  backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);transition:transform .2s,box-shadow .2s}
#games header .dock:hover{transform:translateY(-2px);box-shadow:inset 0 1px #ffffff55,0 8px 24px #8f86b880}
#games header .dock:active{transform:scale(.93)}
#games header .dock span{display:none}
#games header .dock svg,#games header .dock img{width:24px!important;height:24px!important;margin:0!important}

/* bảng Cài đặt */
#settings{background:#17171be6!important;border:1px solid var(--line)!important;box-shadow:inset 0 1px #ffffff26,0 24px 70px #000c;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}
#settings #logout{background:#d93a45!important;border:0!important;color:#fff!important}

/* lời chào kính tròn */
#hello{top:max(8px,3.5vh)!important;left:50%!important;right:auto!important;width:max-content;max-width:calc(100vw - 32px);translate:-50% 0;margin:0;padding:min(16px,1.6vh) 36px!important;
  font-family:'Baloo 2',ui-rounded,system-ui,sans-serif;font-weight:700;font-size:clamp(1.4rem,4vw,2.4rem)!important;line-height:1.35;color:#fff;text-align:center;overflow-wrap:anywhere;
  text-shadow:0 0 18px #ffffff80,0 3px 8px #000;border:1px solid #ffffff3d;border-radius:999px;
  background:linear-gradient(165deg,#ffffff30,#ffffff0a 45%,#ffffff17);
  box-shadow:inset 0 2px 1px #ffffff59,inset 0 -8px 18px #ffffff12,0 20px 45px #000c,0 0 45px #ffffff1f;
  backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);animation:chao .7s cubic-bezier(.2,.9,.3,1.5) backwards}
@keyframes chao{from{opacity:0;scale:.7}}
@media(prefers-reduced-motion:reduce){#hello{animation:none}}

/* danh sách game và quản lý */
#list{display:flex;flex-wrap:wrap;gap:16px}
#list .game,#settings .row{display:flex;align-items:center;gap:12px;text-align:left}
#list .game{flex-direction:column;width:150px;padding:16px 10px;text-align:center;border-radius:24px!important;box-shadow:inset 0 1px #ffffff33,0 14px 30px #000a;transition:transform .25s,box-shadow .25s}
#list .game:hover{transform:translateY(-6px);box-shadow:inset 0 1px #ffffff55,0 22px 40px #000c,0 0 24px #ffffff1f}
.ava{width:88px;height:88px;flex:none;border-radius:50%;object-fit:cover;display:grid;place-items:center;font-size:2rem;background:#ffffff14;border:1px solid #ffffff33}
.row .ava{width:40px;height:40px;font-size:1rem}
#mine{max-height:40vh;overflow:auto;margin-top:10px}
#settings .row{margin-top:8px}.row span:nth-child(2){flex:1;overflow-wrap:anywhere}
#settings .row button{width:auto;margin:0;padding:8px 14px}
#sure{width:min(88vw,320px);padding:22px;text-align:center;color:#f2f2f2;background:#161618f2;border:1px solid #ffffff33;border-radius:24px;box-shadow:0 30px 80px #000}
#sure::backdrop{background:#000b;backdrop-filter:blur(5px)}
#sure button{margin:6px;padding:11px 24px}
#sure .del{background:#d93a45!important}
dialog[open]{animation:mo .3s cubic-bezier(.2,.9,.3,1.3)}
@keyframes mo{from{opacity:0;scale:.9}}
`;
const style = document.createElement('style');
style.textContent = css;
document.head.append(style);
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@700&display=swap">');

const bg = document.createElement('div');
bg.id = 'shards';
bg.setAttribute('aria-hidden', 'true');
const cells = Array.from({ length: 5 }, () => bg.appendChild(document.createElement('i')));
bg.appendChild(document.createElement('b'));
document.body.prepend(bg);
cells.forEach(c => c.style.inset = '0');

// Đưa "Tạo trò chơi" và "Cài đặt" lên thanh trên
const header = document.querySelector('#games header');
if (header) {
  const dock = (b, name) => { b.classList.add('dock'); b.title = name; b.setAttribute('aria-label', name); header.append(b); };
  const create = document.getElementById('menu');
  if (create) {
    create.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 8.5v7M8.5 12h7"/></svg>';
    dock(create, 'Tạo trò chơi');
  }
  // Nút Cài đặt do hcm.js tạo, có thể xuất hiện muộn
  const find = () => {
    const b = [...document.querySelectorAll('button, a')].find(e => e.textContent.trim() === 'Cài đặt');
    if (b) dock(b, 'Cài đặt');
    return b;
  };
  if (!find()) {
    const watch = new MutationObserver(() => { if (find()) watch.disconnect(); });
    watch.observe(document.body, { childList: true, subtree: true });
  }
}

// Game đã xuất bản và mục "Trò chơi của tôi"
// Firebase Realtime Database (tự dò đúng vùng của dự án)
const HOSTS = ['https://teslasling12345-default-rtdb.asia-southeast1.firebasedatabase.app', 'https://teslasling12345-default-rtdb.firebaseio.com'];
let host;
const api = async (path, opt) => {
  for (const h of host ? [host] : HOSTS) {
    const r = await fetch(h + '/' + path + '.json', opt).catch(() => null);
    if (!r || r.status === 404) continue;
    host = h;
    if (!r.ok) throw new Error(r.status === 401 ? 'Firebase chặn quyền, hãy kiểm tra tab Rules.' : 'Firebase báo lỗi ' + r.status);
    return r.json();
  }
  throw new Error('Không kết nối được Firebase.');
};
const uid = localStorage.getItem('hcmUid') || Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
localStorage.setItem('hcmUid', uid);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const ava = g => { const ok = String(g.avt).startsWith('data:image/'); const e = el(ok ? 'img' : 'span', 'ava', ok ? '' : String(g.name)[0].toUpperCase()); if (ok) { e.src = g.avt; e.alt = ''; } return e; };
const list = document.getElementById('list');
let games = [];
const veList = async () => {
  let loi = '';
  try { games = Object.entries(await api('games') || {}).map(([id, g]) => ({ ...g, id })).filter(g => g.name && g.code).reverse(); }
  catch (e) { loi = e.message; }
  list.replaceChildren(...games.map(g => {
    const b = el('button', 'game'); b.dataset.name = String(g.name);
    b.append(ava(g), el('strong', '', g.name), el('small', '', g.owner));
    b.onclick = () => location.href = 'studio.html?play=' + encodeURIComponent(g.id);
    return b;
  }));
  document.getElementById('search').dispatchEvent(new Event('input'));
  if (loi) document.getElementById('empty').textContent = loi;
};
if (list) addEventListener('DOMContentLoaded', () => {
  veList(); addEventListener('pageshow', veList);
  const out = document.getElementById('logout'); if (!out) return;
  const open = el('button', '', 'Trò chơi của tôi'), mine = el('div'), sure = el('dialog');
  mine.id = 'mine'; mine.hidden = true; sure.id = 'sure';
  out.before(open, mine); document.body.append(sure);
  const veMine = () => {
    const ds = games.filter(g => g.uid === uid);
    mine.replaceChildren(...(ds.length ? ds.map(g => {
      const row = el('div', 'row'), x = el('button', '', 'Xóa');
      x.onclick = () => {
        const no = el('button', '', 'Hủy'), yes = el('button', 'del', 'Xóa');
        no.onclick = () => sure.close();
        yes.onclick = async () => {
          try { await api('games/' + encodeURIComponent(g.id), { method: 'DELETE' }); await veList(); sure.close(); veMine(); }
          catch (e) { sure.querySelector('p').textContent = e.message; }
        };
        sure.replaceChildren(el('p', '', `Bạn có chắc chắn muốn xóa “${g.name}” không?`), no, yes);
        sure.showModal();
      };
      row.append(ava(g), el('span', '', g.name), x);
      return row;
    }) : [el('p', '', 'Bạn chưa xuất bản game nào.')]));
  };
  open.onclick = async () => { mine.hidden = !mine.hidden; if (!mine.hidden) { await veList(); veMine(); } };
});
// Cùng kiểu cắt 5 mảng như file gốc, các điểm nối trôi chậm
const draw = t => {
  const w = (n, a) => Math.sin(t / 3 + n) * a;
  const j0 = [38 + w(0, 3), 72 + w(1, 5)], j1 = [48 + w(2, 3), 62 + w(3, 5)], j2 = [72 + w(4, 3), 49 + w(5, 5)];
  const p = [
    [[0,0],[22,0],j0,[34,100],[0,100]],
    [[22,0],[52,0],j1,j0],
    [[52,0],[84,0],j2,j1],
    [j0,j1,j2,[86,100],[34,100]],
    [[84,0],[100,0],[100,100],[86,100],j2]
  ];
  p.forEach((q, i) => {
    const cx = q.reduce((s, v) => s + v[0], 0) / q.length, cy = q.reduce((s, v) => s + v[1], 0) / q.length;
    cells[i].style.clipPath = 'polygon(' + q.map(([x, y]) => `${x + (cx - x) * .02}% ${y + (cy - y) * .02}%`).join() + ')';
  });
};
draw(0);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (still) return;
setInterval(() => { if (!document.hidden) draw(performance.now() / 1000); }, 1600);

// Ánh tím theo con trỏ, thẻ đăng nhập nghiêng nhẹ
const card = document.querySelector('.stage .card');
addEventListener('pointermove', e => {
  bg.style.setProperty('--x', e.clientX + 'px');
  bg.style.setProperty('--y', e.clientY + 'px');
  if (card && !card.contains(e.target)) {
    card.style.setProperty('--ry', (e.clientX / innerWidth - .5) * 10 + 'deg');
    card.style.setProperty('--rx', (.5 - e.clientY / innerHeight) * 8 + 'deg');
  }
}, { passive: true });
})();
