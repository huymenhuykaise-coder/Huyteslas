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

// ===== Robot 3D =====
(() => {
  if (document.currentScript.dataset.trang !== 'home') return;

  addEventListener('DOMContentLoaded', () => {
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    s.onload = dungRobot; // Nếu không tải được thì vẫn giữ robot ảnh cũ
    document.head.append(s);
  });

  function dungRobot() {
    const T = THREE, bot = document.getElementById('bot');
    let renderer;
    try { renderer = new T.WebGLRenderer({ alpha: true, antialias: true }); } catch { return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(420, 509, false);
    renderer.outputEncoding = T.sRGBEncoding;
    const cv = renderer.domElement;
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';

    const scene = new T.Scene();
    const cam = new T.PerspectiveCamera(30, 420 / 509, .1, 100);
    cam.position.set(0, 0, 9);

    scene.add(new T.HemisphereLight(0xffffff, 0x223355, .65));
    const den = (color, power, x, y, z) => {
      const l = new T.DirectionalLight(color, power);
      l.position.set(x, y, z); scene.add(l);
    };
    den(0xffffff, .7, 3, 5, 6);
    den(0x00d4ff, .9, -6, 1, -2);
    den(0x8a5cff, .6, 6, -2, -3);

    const mat = (color, metalness, roughness) =>
      new T.MeshPhysicalMaterial({ color, metalness, roughness, clearcoat: 1, clearcoatRoughness: .08 });
    const trang = mat(0xe8eef5, .15, .25), den2 = mat(0x07182b, .6, .12), kim = mat(0x4a6072, .9, .3);
    const sang = new T.MeshBasicMaterial({ color: 0x52e0ee });

    const add = (parent, geo, m, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => {
      const o = new T.Mesh(geo, m);
      o.position.set(x, y, z); o.scale.set(sx, sy, sz);
      parent.add(o); return o;
    };
    const cau = r => new T.SphereGeometry(r, 48, 32);

    const robot = new T.Group(), dau = new T.Group();
    scene.add(robot); robot.add(dau);
    dau.position.y = .65;

    // Đầu, kính, tai, ăng-ten
    add(dau, cau(1.4), trang, 0, 0, 0, 1.12, .95, 1);
    add(dau, cau(1.2), den2, 0, -.05, .42, 1.08, .78, .9);
    [-1, 1].forEach(k => {
      add(dau, new T.CylinderGeometry(.42, .42, .3, 40), kim, k * 1.57).rotation.z = Math.PI / 2;
      add(dau, new T.TorusGeometry(.27, .05, 16, 40), sang, k * 1.74).rotation.y = Math.PI / 2;
    });
    add(dau, new T.CylinderGeometry(.04, .07, .5, 16), kim, 0, 1.52);
    add(dau, cau(.14), sang, 0, 1.83);

    // Mặt: mắt thường và mắt cười
    const mat1 = new T.Group(), cuoi = new T.Group();
    dau.add(mat1, cuoi);
    [-.45, .45].forEach(x => {
      add(mat1, cau(.2), sang, x, .02, 1.5, 1, 1.25, .35);
      add(cuoi, new T.TorusGeometry(.22, .065, 16, 32, Math.PI), sang, x, -.03, 1.53);
    });
    add(cuoi, new T.TorusGeometry(.17, .05, 16, 32, Math.PI), sang, 0, -.38, 1.48).rotation.z = Math.PI;

    // Thân, lõi năng lượng, tay, vòng bay
    add(robot, cau(.85), trang, 0, -1.3, 0, 1, .95, .85);
    add(robot, new T.CylinderGeometry(.45, .55, .25, 40), kim, 0, -.55);
    const loi = add(robot, cau(.2), sang, 0, -1.2, .72, 1, 1, .4);
    add(robot, new T.TorusGeometry(.3, .045, 16, 40), kim, 0, -1.2, .73);
    const tay = [-1, 1].map(k => add(robot, cau(.3), trang, k * 1.18, -1.25, 0, .85, 1.5, .85));
    const vong = add(robot, new T.TorusGeometry(.6, .06, 16, 60), sang, 0, -2.35);
    vong.rotation.x = Math.PI / 2;

    const body = bot.querySelector('.body');
    body.querySelector('img').style.visibility = 'hidden';
    body.querySelector('svg').style.display = 'none';
    body.append(cv);

    // Đầu quay theo ngón tay / chuột
    let nx = 0, ny = 0;
    const nhin = e => {
      const r = bot.getBoundingClientRect();
      nx = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (innerWidth / 2)));
      ny = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / (innerHeight / 2)));
    };
    addEventListener('pointermove', nhin);
    addEventListener('pointerdown', nhin);

    const yen = matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setAnimationLoop(ms => {
      const t = yen ? 0 : ms / 1000;
      const vui = bot.classList.contains('happy');
      mat1.visible = !vui; cuoi.visible = vui;
      mat1.scale.y = t % 4 > 3.85 ? .1 : 1; // chớp mắt
      mat1.position.y = t % 4 > 3.85 ? .02 : 0;
      dau.rotation.y += (nx * .6 - dau.rotation.y) * .1;
      dau.rotation.x += (ny * .35 - dau.rotation.x) * .1;
      robot.rotation.y = Math.sin(t * .8) * .18;
      tay.forEach((a, i) => a.rotation.z = (i ? 1 : -1) * (.25 + Math.sin(t * (vui ? 12 : 2)) * (vui ? .6 : .1)));
      loi.scale.x = loi.scale.y = 1 + Math.sin(t * 3) * .12;
      vong.scale.setScalar(1 + Math.sin(t * 2) * .08);
      renderer.render(scene, cam);
    });
  }
})();
// Nút Tạo trò chơi mở Studio
(() => {
  if (document.currentScript.dataset.trang !== 'home') return;
  addEventListener('DOMContentLoaded', () => {
    const m = document.getElementById('menu');
    if (m) m.onclick = () => location.href = 'studio.html?v=5';
  });
})();
