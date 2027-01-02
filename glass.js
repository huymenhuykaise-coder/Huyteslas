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
`;
const style = document.createElement('style');
style.textContent = css;
document.head.append(style);

const bg = document.createElement('div');
bg.id = 'shards';
bg.setAttribute('aria-hidden', 'true');
const cells = Array.from({ length: 5 }, () => bg.appendChild(document.createElement('i')));
bg.appendChild(document.createElement('b'));
document.body.prepend(bg);
cells.forEach(c => c.style.inset = '0');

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
