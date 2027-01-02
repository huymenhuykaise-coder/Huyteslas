(() => {
  const KEY = 'hcmUser';
  const laHome = document.currentScript.dataset.trang === 'home';

  // Trang đăng nhập
  if (!laHome) {
    if (localStorage.getItem(KEY)) location.replace('home.html');
    // Vừa đăng nhập xong (sắp chuyển sang home) thì lưu lại
    addEventListener('pagehide', () => {
      const u = sessionStorage.getItem('user');
      if (u) localStorage.setItem(KEY, u);
    });
    return;
  }

  // Trang home: lấy tài khoản đã lưu
  const user = localStorage.getItem(KEY);
  if (user) sessionStorage.setItem('user', user);
  else sessionStorage.removeItem('user');

  addEventListener('pageshow', () => {
    if (!localStorage.getItem(KEY)) location.replace('index.html');
  });

  // Icon riêng: đầu robot lục giác, hai mắt là hai núm gạt
  const icon = `<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M16 2v4M9 6h14l6 10-6 13H9L3 16z"/>
    <path d="M9 14h14M11 22h10"/>
    <circle cx="13" cy="14" r="2.8" fill="#52e0ee" stroke="#52e0ee"/>
    <circle cx="18" cy="22" r="2.8" fill="#52e0ee" stroke="#52e0ee"/>
  </svg>`;

  addEventListener('DOMContentLoaded', () => {
    const menu = document.getElementById('menu');
    if (!menu) return;

    document.head.insertAdjacentHTML('beforeend', `<style>
      #bot.happy .body{animation:float 3s ease-in-out infinite}
      #menu{bottom:calc(134px + env(safe-area-inset-bottom))}
      #gear{position:fixed;left:14px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:5;display:flex;align-items:center;gap:8px;padding:10px 18px}
      #menu[hidden] ~ #gear{display:none}
      #settings{width:min(88vw,320px);padding:20px;border:1px solid #52e0ee;border-radius:20px;background:#282b31;color:#f1f3f5;text-align:center}
      #settings::backdrop{background:rgba(0,0,0,.6)}
      #settings button{width:100%;padding:13px;margin-top:10px;background:#3a3e46}
      #settings #logout{background:#d93a45;color:#fff;font-weight:700}
    </style>`);

    menu.insertAdjacentHTML('afterend', `<button id="gear">${icon}<span>Cài đặt</span></button>`);
    document.body.insertAdjacentHTML('beforeend', `<dialog id="settings" aria-label="Cài đặt">
      <h2>Cài đặt</h2>
      <p id="who"></p>
      <button id="logout">Đăng xuất</button>
      <button id="closeSet">Đóng</button>
    </dialog>`);

    const $ = id => document.getElementById(id);
    $('who').textContent = 'Tài khoản: ' + (user || '');
    $('gear').onclick = () => {
      menu.hidden = true;
      $('menuBtn').setAttribute('aria-expanded', 'false');
      $('settings').showModal();
    };
    $('closeSet').onclick = () => $('settings').close();
    $('logout').onclick = () => {
      localStorage.removeItem(KEY);
      sessionStorage.removeItem('user');
      location.replace('index.html');
    };
  });
})();

// Nút Tạo trò chơi mở Studio
(() => {
  if (document.currentScript.dataset.trang !== 'home') return;
  addEventListener('DOMContentLoaded', () => {
    const m = document.getElementById('menu');
    if (m) m.onclick = () => location.href = 'studio.html?v=5';
  });
})();
