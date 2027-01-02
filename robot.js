// Thay robot lời chào (home.html) bằng robot mũ giáp của trang đăng nhập
(() => {
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -30 720 740" width="720" height="740">
<style>
@media (prefers-reduced-motion:no-preference){
.p{transform-box:fill-box;transform-origin:center;animation-duration:.9s;animation-timing-function:cubic-bezier(.16,1,.3,1);animation-fill-mode:backwards}
.rl{animation-name:rl;animation-delay:.24s}.rr{animation-name:rr;animation-delay:.24s}
.el{animation-name:el;animation-delay:.34s}.er{animation-name:er;animation-delay:.34s}
.jl{animation-name:jl;animation-delay:.43s}.jr{animation-name:jr;animation-delay:.43s}.jc{animation-name:jc;animation-delay:.5s}
.v{animation-name:v;animation-delay:.56s}.f{animation-name:f;animation-delay:.62s}
.s{animation-name:d;animation-delay:.92s}.e{animation-name:d;animation-delay:1.02s}
@keyframes rl{from{opacity:0;transform:translate(-20px,-9px) rotate(-1.2deg) scale(.985)}}
@keyframes rr{from{opacity:0;transform:translate(20px,-9px) rotate(1.2deg) scale(.985)}}
@keyframes el{from{opacity:0;transform:translateX(-25px) scale(.98)}}
@keyframes er{from{opacity:0;transform:translateX(25px) scale(.98)}}
@keyframes jl{from{opacity:0;transform:translate(-15px,15px) rotate(-.8deg)}}
@keyframes jr{from{opacity:0;transform:translate(15px,15px) rotate(.8deg)}}
@keyframes jc{from{opacity:0;transform:translateY(18px) scale(.985)}}
@keyframes v{from{opacity:0;transform:translateY(7px) scale(.955,.98)}}
@keyframes f{from{opacity:0;transform:translateY(-24px) scaleY(.96)}}
@keyframes d{from{opacity:0}}
}
</style>
<defs>
<linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".56" stop-color="#fbfbfb"/><stop offset="1" stop-color="#f0f1f2"/></linearGradient>
<linearGradient id="b" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#0c2b4e"/><stop offset="1" stop-color="#071d35"/></linearGradient>
</defs>
<path class="p rl" fill="url(#a)" d="M72 256c-9-36-5-55 10-76l47-63c15-14 35-20 59-12l49-15 31 152-4 46-177 12z"/>
<path class="p rr" fill="url(#a)" d="M588 256c9-36 5-55-10-76l-47-63c-15-14-35-20-59-12l-49-15-31 152 4 46 177 12z"/>
<g class="p el"><path fill="url(#a)" d="M63 251c-19 6-40 20-51 37C4 300 0 314 0 330v108c0 26 13 47 36 60l25 14 10-50 7-87z"/><path fill="#0864d9" d="M14 322c0-8 5-14 10-14s10 6 10 14v101c0 8-5 14-10 14s-10-6-10-14z"/></g>
<g class="p er"><path fill="url(#a)" d="M597 251c19 6 40 20 51 37 8 12 12 26 12 42v108c0 26-13 47-36 60l-25 14-10-50-7-87z"/><path fill="#0864d9" d="M626 322c0-8 5-14 10-14s10 6 10 14v101c0 8-5 14-10 14s-10-6-10-14z"/></g>
<path class="p jl" fill="url(#a)" d="M69 385l82 61 48 178-101-65c-22-14-33-35-35-63z"/>
<path class="p jr" fill="url(#a)" d="M591 385l-82 61-48 178 101-65c22-14 33-35 35-63z"/>
<path class="p jc" fill="url(#a)" d="M151 437l45 27 24 170 30 28q7 11 20 11h120q13 0 20-11l30-28 24-170 45-27-6-34-88 38H265l-108-38z"/>
<g class="p s" fill="#0763d9"><path d="M70 407l91 61 54 166-10-7-53-153-82-55z"/><path d="M590 407l-91 61-54 166 10-7 53-153 82-55z"/></g>
<path class="p v" fill="url(#b)" d="M91 227c-18-4-30 8-28 28l15 111c2 14 8 24 20 32l73 45c5 4 12 6 19 6h280c7 0 14-2 19-6l73-45c12-8 18-18 20-32l15-111c2-20-10-32-28-28l-145 31c-35 7-60 11-94 11s-59-4-94-11z"/>
<g class="p f"><g transform="translate(26.4 0) scale(.92 1)"><path fill="url(#a)" stroke="#0763d9" stroke-width="7" stroke-linejoin="round" d="M309 0h42c14 0 23 7 29 20l34 70c5 10 6 18 4 30l-28 141c-3 15-10 20-24 20h-72c-14 0-21-5-24-20l-28-141c-2-12-1-20 4-30l34-70c6-13 15-20 29-20z"/><path fill="#0763d9" d="M309 0h42v201c0 14-9 23-21 23s-21-9-21-23z"/></g></g>
<g class="p e"><path fill="#fff" d="M151 354h109v20H151zM399 360l105-28 5 20-105 28z"/><rect x="276" y="522" width="108" height="18" rx="9" fill="url(#b)"/><rect x="276" y="549" width="108" height="18" rx="9" fill="url(#b)"/></g>
</svg>`;
const bot = document.getElementById('bot');
const img = bot.querySelector('img');
bot.querySelector('svg')?.remove();          // bỏ lớp mặt cười của robot cũ
// Ảnh rỗng chỉ để giữ kích thước, robot được vẽ thẳng vào trang như trang đăng nhập
img.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 740" width="720" height="740"/>');
img.insertAdjacentHTML('afterend', svg);
// style trực tiếp để thắng CSS cũ đang ẩn svg (#bot svg{opacity:0})
img.nextElementSibling.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;opacity:1;overflow:visible;filter:drop-shadow(0 0 24px #8f86b866)';
})();

// Đổi "Xin chào ..." thành "Welcome" kiểu chữ góc cạnh, hiện từng chữ
(() => {
const hello = document.getElementById('hello');
if (!hello) return;
document.head.insertAdjacentHTML('beforeend', `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@700&display=swap">
<style>
html body #hello{background:none!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
  animation:none!important;text-shadow:none!important;font-family:'Chakra Petch',sans-serif!important;line-height:1.25;padding:8px 0!important;width:calc(100vw - 24px)!important;max-width:none!important}
#hello div{white-space:pre-wrap}
#hello .to{font-size:clamp(2.4rem,11vw,4.5rem);letter-spacing:.08em}
#hello .ten{font-size:clamp(1.4rem,6vw,2.4rem);letter-spacing:.16em;color:#b9f8ff}
#hello span{display:inline-block;animation:chu .45s cubic-bezier(.2,.9,.3,1.4) backwards,sang 1.4s ease-in-out infinite alternate}
@keyframes chu{from{opacity:0;transform:translateY(-24px) skewX(-30deg) scale(1.6);filter:blur(6px)}}
@keyframes sang{from{text-shadow:0 0 4px #4ff3ff,0 0 12px #00d4ff}to{text-shadow:0 0 8px #fff,0 0 22px #8f7bff,0 0 40px #8f7bff}}
@media(prefers-reduced-motion:reduce){#hello span{animation:none;text-shadow:0 0 10px #4ff3ff}}
</style>`);
const watch = new MutationObserver(() => {
  watch.disconnect();
  const name = sessionStorage.getItem('user') || '';
  let i = 0;
  const line = (cls, text) => {
    const d = document.createElement('div');
    d.className = cls;
    d.setAttribute('aria-label', text);
    for (const c of text) {
      const s = document.createElement('span');
      s.textContent = c;
      s.setAttribute('aria-hidden', 'true');
      const t = i++ * .05;
      s.style.animationDelay = `${t}s, ${t + .45}s`;
      d.append(s);
    }
    return d;
  };
  hello.replaceChildren(line('to', 'WELCOME'), line('ten', name));
});
watch.observe(hello, { childList: true });
})();
