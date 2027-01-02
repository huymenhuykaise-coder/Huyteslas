// Kho lưu trữ dự án: dùng cho home.html và studio.html
(() => {
const user = localStorage.getItem('hcmUser') || sessionStorage.getItem('user');
if (!user) return;
const KHO = 'hcmKho:' + user;
const doc = () => { try { return JSON.parse(localStorage.getItem(KHO)) || {}; } catch { return {}; } };
const ghi = k => localStorage.setItem(KHO, JSON.stringify(k));
const nut = (chu, viec) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = chu; b.onclick = viec; return b; };

// ---- Trang tạo trò chơi: bấm Lưu là vào kho ----
const code = document.getElementById('code');
if (code) {
  const q = new URLSearchParams(location.search);
  if (q.get('play')) return;
  const $ = id => document.getElementById(id);
  $('save').addEventListener('click', () => {
    ghiMeta();
    try {
      const k = doc();
      k[meta.id] = { lang, code: code.value, anh, meta, time: Date.now() };
      ghi(k);
      $('msg').textContent = 'Đã lưu vào kho.';
      $('pub').hidden = false;
    } catch { $('msg').textContent = 'Kho đầy, hãy xóa bớt dự án.'; }
  });
  const p = doc()[q.get('kho')];
  if (p) {
    lang = p.lang; anh = p.anh || {}; meta = p.meta;
    $('lang').value = lang; code.value = p.code; $('pub').hidden = false;
    ghiMeta(); luuAnh(); veTep(); chay();
    $('msg').textContent = 'Đã mở ' + (meta.name || 'dự án');
    // Bỏ ?kho để tải lại trang không ghi đè bài đang sửa
    $('save').click();
    history.replaceState(null, '', 'studio.html');
  }
  return;
}

// ---- Trang chủ: mục Kho lưu trữ trong Cài đặt ----
addEventListener('DOMContentLoaded', () => {
  const out = document.getElementById('logout');
  if (!out) return;
  const ds = document.createElement('div');
  ds.hidden = true;
  ds.style.cssText = 'max-height:40vh;overflow:auto';
  const ve = () => {
    const k = doc();
    const muc = Object.entries(k).sort((a, b) => b[1].time - a[1].time).map(([id, p]) => {
      const row = document.createElement('div'), ten = document.createElement('span');
      row.className = 'row';
      const name = p.meta.name || 'Chưa đặt tên';
      const duoi = /^\s*</.test(p.code) ? 'html' : p.lang;
      ten.textContent = name + ' (.' + duoi + ')';
      row.append(ten,
        nut('Mở', () => location.href = 'studio.html?kho=' + encodeURIComponent(id)),
        nut('Tải', () => {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([p.code], { type: 'text/plain' }));
          a.download = name + '.' + duoi;
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        }),
        nut('Xóa', () => {
          if (!confirm('Xóa "' + name + '" khỏi kho?')) return;
          delete k[id]; ghi(k); ve();
        }));
      return row;
    });
    ds.replaceChildren(...(muc.length ? muc : ['Kho đang trống.']));
  };
  out.before(nut('Kho lưu trữ', () => { ds.hidden = !ds.hidden; ve(); }), ds);
});
})();
