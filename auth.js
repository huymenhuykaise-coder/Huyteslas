// Đăng nhập Firebase + chỉ chủ game được sửa. Đặt TRƯỚC mọi script khác.
(() => {
const KEY = 'AIzaSyDM0rjjW38_rv8NgFnI8fLcdipHA4NIVJg';
const DB = 'https://hcm123-7b533-default-rtdb.asia-southeast1.firebasedatabase.app';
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
    document.querySelectorAll('.send, input[name=code], #reset input[name=pass]').forEach(x => { x.required = false; x.hidden = true; });
    $('reset').querySelector('button:not(.send)').textContent = 'Gửi link đổi mật khẩu';
    noi('login', async f => {
      const d = await goi('signInWithPassword', { email: f.user.value.trim(), password: f.pass.value, returnSecureToken: true });
      vao(d, d.displayName || d.email.split('@')[0]);
    });
    noi('reg', async f => {
      const ten = f.user.value.trim();
      const d = await goi('signUp', { email: f.email.value.trim(), password: f.pass.value, returnSecureToken: true });
      await goi('update', { idToken: d.idToken, displayName: ten });
      vao(d, ten);
    });
    noi('reset', async f => {
      await goi('sendOobCode', { requestType: 'PASSWORD_RESET', email: f.email.value.trim() });
      $('msg').textContent = 'Đã gửi, hãy xem Gmail (cả mục Spam).';
    });
    return;
  }

  const a = docAuth();
  if (!a) return;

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
