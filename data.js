// Sumber data utama untuk Home, Direktori AI, Galeri, Admin, dan Kontak
// n = nama, k = kategori, d = deskripsi, u = tautan resmi, l = file logo lokal

const DEFAULT_TOOLS = [
  { n: "ChatGPT",        k: "Chatbot", d: "Asisten percakapan untuk bertanya, menulis, dan belajar.",       u: "https://chatgpt.com",                 l: "logo/chatgpt.png" },
  { n: "Claude",         k: "Chatbot", d: "Asisten AI untuk menulis, menganalisis dokumen, dan coding.",    u: "https://claude.ai",                   l: "logo/claude.svg" },
  { n: "Gemini",         k: "Chatbot", d: "Asisten AI dari Google yang terhubung ke layanan Google.",       u: "https://gemini.google.com",           l: "logo/gemini.svg" },
  { n: "Perplexity",     k: "Riset",   d: "Mesin pencari AI yang menjawab disertai sumber.",                u: "https://www.perplexity.ai",           l: "logo/perplexity.svg" },
  { n: "Midjourney",     k: "Gambar",  d: "Membuat gambar dan ilustrasi dari deskripsi teks.",              u: "https://www.midjourney.com",          l: "logo/midjourney.png" },
  { n: "Canva",          k: "Gambar",  d: "Desain poster dan presentasi dengan bantuan fitur AI.",          u: "https://www.canva.com",               l: "logo/canva.jpg" },
  { n: "GitHub Copilot", k: "Coding",  d: "Saran kode otomatis langsung di editor.",                        u: "https://github.com/features/copilot", l: "logo/copilot.svg" },
  { n: "Cursor",         k: "Coding",  d: "Editor kode dengan asisten AI yang memahami proyek.",            u: "https://cursor.com",                  l: "logo/cursor.svg" },
  { n: "ElevenLabs",     k: "Suara",   d: "Mengubah teks menjadi suara yang natural.",                      u: "https://elevenlabs.io",               l: "logo/elevenlabs.svg" },
  { n: "Runway",         k: "Video",   d: "Membuat dan menyunting video dengan AI.",                        u: "https://runwayml.com",                l: "logo/runway.png" }
];

const KEY_TOOLS = "ai_tools_data";
const KEY_MSG   = "ai_tools_messages";

// Ambil daftar tools (dari localStorage jika ada perubahan admin, atau default)
function getTools() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY_TOOLS));
    if (Array.isArray(saved)) return saved;
  } catch {}
  return DEFAULT_TOOLS.map(t => ({ ...t }));
}

// Simpan perubahan daftar tools dari halaman Admin
function saveTools(list) {
  localStorage.setItem(KEY_TOOLS, JSON.stringify(list));
}

// Kembalikan daftar tools ke 10 data bawaan
function resetTools() {
  localStorage.removeItem(KEY_TOOLS);
  return getTools();
}

// Ambil dan simpan pesan masuk dari halaman Kontak
function getMessages() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY_MSG));
    return Array.isArray(saved) ? saved : [];
  } catch { return []; }
}

function addMessage(nama, email, pesan) {
  const list = getMessages();
  list.unshift({
    id: Date.now(),
    nama,
    email,
    pesan,
    waktu: new Date().toLocaleString("id-ID")
  });
  localStorage.setItem(KEY_MSG, JSON.stringify(list));
}

function saveMessages(list) {
  localStorage.setItem(KEY_MSG, JSON.stringify(list));
}

// Escape HTML agar teks input aman ditampilkan di halaman
function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Validasi URL aman (hanya http/https)
function safeUrl(u) {
  const s = String(u ?? "").trim();
  if (/^https?:\/\//i.test(s)) return s;
  if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(s)) return "https://" + s;
  return "#";
}

// Tetap sediakan variabel TOOLS untuk kompatibilitas langsung
const TOOLS = getTools();
