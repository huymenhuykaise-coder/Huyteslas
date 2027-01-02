// Đăng nhập Firebase + chỉ chủ game được sửa. Đặt TRƯỚC mọi script khác.
(() => {
const KEY = 'AIzaSyDM0rjjW38_rv8NgFnI8fLcdipHA4NIVJg';
const DB = 'https://hcm123-7b533-default-rtdb.asia-southeast1.firebasedatabase.app';
// Dán link /exec của Apps Script quên mật khẩu vào đây
const QUEN = 'https://script.google.com/macros/s/AKfycbx5QpYRKn6I6cFJ8J-JIFO46yyABaDEEEFHoO984S_TMYbgHS_SY0VS-Ilodjtur_FC/exec';
const docAuth = () => { try { return JSON.parse(localStorage.getItem('hcmAuth')); } catch { return null; } };
// Đã đăng xuất, hoặc còn tài khoản kiểu cũ: bắt đăng nhập lại
if (!docAuth() || !localStorage.getItem('hcmUser')) {
  localStorage.removeItem('hcmAuth'); localStorage.removeItem('hcmUser'); sessionStorage.removeItem('user');
}
const goc = window.fetch.bind(window);

async function token() {
  const a = docAuth();
  if (!a) return '';
  if (Date.now() < a.het) return a.token;
  const r = await goc('https://securetoken.googleapis.com/v1/token?key=' + KEY,
    { method: 'POST', body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: a.lamMoi }) });
  const d = await r.json();
  if (!r.ok) return '';
  localStorage.setItem('hcmAuth', JSON.stringify({ ...a, token: d.id_token, lamMoi: d.refresh_token, het: Date.now() + 3500000 }));
  return d.id_token;
}

// Chuyển mọi lệnh database sang dự án mới, lệnh ghi thì kèm chứng nhận đăng nhập
window.fetch = async (url, opt) => {
  if (typeof url === 'string' && /^https:\/\/[^/]+\.(firebaseio\.com|firebasedatabase\.app)\//.test(url)) {
    url = DB + new URL(url).pathname;
    if (opt?.method && opt.method !== 'GET') url += '?auth=' + await token();
  }
  return goc(url, opt);
};

const LOI = { EMAIL_EXISTS: 'Gmail này đã đăng ký.', INVALID_LOGIN_CREDENTIALS: 'Sai Gmail hoặc mật khẩu.', TOO_MANY_ATTEMPTS_TRY_LATER: 'Thử quá nhiều lần, đợi một lúc.' };
async function goi(viec, data) {
  const r = await goc('https://identitytoolkit.googleapis.com/v1/accounts:' + viec + '?key=' + KEY,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  const d = await r.json();
  if (!r.ok) throw new Error(LOI[d.error.message] || d.error.message);
  return d;
}
const urlTen = ten => DB + '/names/' + encodeURIComponent(ten.toLowerCase()) + '.json';
const giuTen = async (ten, uid, tk) => (await goc(urlTen(ten) + '?auth=' + tk, { method: 'PUT', body: JSON.stringify(uid) })).ok;
function vao(d, ten) {
  localStorage.setItem('hcmAuth', JSON.stringify({ uid: d.localId, token: d.idToken, lamMoi: d.refreshToken, het: Date.now() + 3500000 }));
  localStorage.setItem('hcmUid', d.localId);
  localStorage.setItem('hcmUser', ten);
  sessionStorage.setItem('user', ten);
  location.href = 'home.html';
}

addEventListener('load', async () => {
  const $ = id => document.getElementById(id);

  // ---- Trang đăng nhập ----
  if ($('reg')) {
    const noi = (form, viec) => $(form).onsubmit = async e => {
      e.preventDefault();
      try { await viec(e.target.elements); } catch (loi) { $('msg').textContent = loi.message; }
    };
    const o = $('login').elements.user;
    o.type = 'email'; o.placeholder = 'Gmail';
    noi('login', async f => {
      const d = await goi('signInWithPassword', { email: f.user.value.trim(), password: f.pass.value, returnSecureToken: true });
      vao(d, d.displayName || d.email.split('@')[0]);
    });
    noi('reg', async f => {
      const ten = f.user.value.trim(), email = f.email.value.trim().toLowerCase();
      if (!/^[\p{L}\p{N}_]{3,20}$/u.test(ten)) throw new Error('Tên gồm 3–20 chữ, số hoặc dấu _, không có khoảng trắng.');
      if (await (await goc(urlTen(ten))).json()) throw new Error('Tên tài khoản đã có người dùng.');
      if (!await codeOk(email, f.code.value)) throw new Error('Mã xác thực không đúng.');
      const d = await goi('signUp', { email, password: f.pass.value, returnSecureToken: true });
      // Giữ tên; nếu người khác vừa lấy mất thì hủy tài khoản mới tạo
      if (!await giuTen(ten, d.localId, d.idToken)) {
        await goi('delete', { idToken: d.idToken });
        throw new Error('Không giữ được tên này, hãy chọn tên khác.');
      }
      await goi('update', { idToken: d.idToken, displayName: ten });
      vao(d, ten);
    });
    const quen = async data => {
      const t = await (await goc(QUEN, { method: 'POST', body: new URLSearchParams(data) })).text();
      if (t !== 'ok') throw new Error(t.startsWith('<') ? 'Apps Script bị lỗi, xem mục Số lần thực thi.' : t);
    };
    const gui = $('reset').querySelector('.send');
    gui.onclick = async () => {
      const o = $('reset').elements.email;
      if (!o.value || !o.reportValidity()) return;
      gui.disabled = true; $('msg').textContent = 'Đang gửi...';
      try {
        await quen({ action: 'send', email: o.value });
        $('msg').textContent = 'Đã gửi mã, hãy xem Gmail (cả mục Spam).';
      } catch (loi) { $('msg').textContent = loi.message; }
      gui.disabled = false;
    };
    noi('reset', async f => {
      await quen({ action: 'reset', email: f.email.value, code: f.code.value, pass: f.pass.value });
      $('reset').reset(); $('tabLogin').click();
      $('msg').textContent = 'Đã đổi mật khẩu, mời đăng nhập.';
    });
    return;
  }

  const a = docAuth();
  if (!a) return;

  // ---- Trang chủ: avatar thay chữ HCM ----
  const header = document.querySelector('#games header');
  if (header) {
    giuTen(localStorage.getItem('hcmUser'), a.uid, await token()); // giữ tên cho tài khoản cũ
    const url = DB + '/avatars/' + a.uid + '.json';
    document.head.insertAdjacentHTML('beforeend', '<style>#games header::before{display:none}#avaTk{margin-right:auto;flex:none;width:46px;height:46px;padding:0;overflow:hidden;border-radius:50%!important;font-weight:700}#avaTk img{display:block;width:100%;height:100%;object-fit:cover}</style>');
    const b = document.createElement('button'), chon = document.createElement('input');
    b.id = 'avaTk'; b.title = 'Đổi ảnh đại diện'; b.setAttribute('aria-label', b.title);
    chon.type = 'file'; chon.accept = 'image/*'; chon.hidden = true;
    const ve = src => {
      if (!String(src).startsWith('data:image/')) return b.replaceChildren(localStorage.getItem('hcmUser')[0].toUpperCase());
      const i = new Image(); i.src = src; i.alt = ''; b.replaceChildren(i);
    };
    ve('');
    header.prepend(b, chon);
    fetch(url).then(r => r.json()).then(ve).catch(() => {});
    b.onclick = () => chon.click();
    chon.onchange = async () => {
      try {
        const img = await createImageBitmap(chon.files[0]), c = document.createElement('canvas'), n = Math.min(img.width, img.height);
        c.width = c.height = 128;
        c.getContext('2d').drawImage(img, (img.width - n) / 2, (img.height - n) / 2, n, n, 0, 0, 128, 128);
        const src = c.toDataURL('image/jpeg', .85);
        if (!(await fetch(url, { method: 'PUT', body: JSON.stringify(src) })).ok) throw 0;
        ve(src);
      } catch { alert('Không đổi được ảnh, hãy thử lại.'); }
      chon.value = '';
    };
  }

  // ---- Studio: mở game của mình để sửa ----
  const id = new URLSearchParams(location.search).get('sua');
  if ($('code') && id) {
    const g = await (await fetch(DB + '/games/' + encodeURIComponent(id) + '.json')).json();
    if (!g || g.uid !== a.uid) { $('msg').textContent = 'Bạn không được sửa game này.'; return; }
    lang = g.lang; anh = JSON.parse(g.anh || '{}'); meta = { id, name: g.name, avt: g.avt };
    $('lang').value = lang; $('code').value = g.code; $('pub').hidden = false;
    ghiMeta(); luuAnh(); veTep(); chay();
    $('msg').textContent = 'Đang sửa ' + g.name;
  }

  // ---- Trang chủ: Cài đặt > Sửa trò chơi ----
  const out = $('logout');
  if (!out) return;
  const nut = (chu, viec) => { const b = document.createElement('button'); b.textContent = chu; b.onclick = viec; return b; };
  const ds = document.createElement('div');
  ds.style.cssText = 'max-height:30vh;overflow:auto';
  out.before(nut('Sửa trò chơi', async () => {
    const all = await (await fetch(DB + '/games.json')).json() || {};
    const cua = Object.entries(all).filter(([, g]) => g.uid === a.uid);
    ds.replaceChildren(...(cua.length ? cua.map(([i, g]) => nut(g.name, () => location.href = 'studio.html?sua=' + encodeURIComponent(i))) : ['Bạn chưa xuất bản game nào.']));
  }), ds);
});
})();
