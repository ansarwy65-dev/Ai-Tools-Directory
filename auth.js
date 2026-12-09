// Sistem autentikasi sederhana (Client-side Session via localStorage)
// Digunakan oleh login.html, logout.html, admin.html, header.html, dan menu.html

const KEY_SESSION = "ai_tools_session";

// Daftar akun demo (bisa dijelaskan ke dosen sebagai simulasi tabel user)
const USERS = [
  { username: "admin", password: "admin123", nama: "Administrator", role: "admin" },
  { username: "ansar", password: "user123",  nama: "Ansar Welay",   role: "user"  }
];

// Ambil sesi pengguna yang sedang login (null jika belum login)
function getSession() {
  try {
    const raw = localStorage.getItem(KEY_SESSION);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

// Proses login: cocokkan username & password, lalu simpan sesi
function loginUser(username, password) {
  const u = USERS.find(
    x => x.username.toLowerCase() === username.trim().toLowerCase() && x.password === password
  );
  if (!u) return null;

  const session = {
    username: u.username,
    nama: u.nama,
    role: u.role,
    loginAt: new Date().toLocaleString("id-ID")
  };
  localStorage.setItem(KEY_SESSION, JSON.stringify(session));
  return session;
}

// Login simulasi akun Google (untuk website statis tanpa backend)
function loginGoogle(nama, email) {
  const cleanEmail = email.trim().toLowerCase();
  const cleanName = (nama || cleanEmail.split("@")[0]).trim();
  const session = {
    username: cleanEmail,
    nama: cleanName,
    role: "user",
    provider: "Google",
    loginAt: new Date().toLocaleString("id-ID")
  };
  localStorage.setItem(KEY_SESSION, JSON.stringify(session));
  return session;
}

// Hapus sesi saat logout
function logoutUser() {
  localStorage.removeItem(KEY_SESSION);
}

// Sinkronkan tampilan header & menu sidebar setelah login/logout/edit data
function syncFrames(activePage) {
  try { parent.frames.atas?.refreshHeader?.(); } catch {}
  try {
    parent.frames.kiri?.refreshMenu?.();
    if (activePage) parent.frames.kiri?.setActive?.(activePage);
  } catch {}
}
