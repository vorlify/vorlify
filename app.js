const SUPABASE_URL = "https://qwwlygypjwzqlhpjftam.supabase.co";
const SUPABASE_KEY = "sb_publishable_Zn_BhDdvtDketAbcjeDwCQ_OepUWfHx";
const WA_ADMIN = "19515691979";
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const $ = (id) => document.getElementById(id);
const rupiah = (n) => "Rp " + Number(n).toLocaleString("id-ID");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const kode = (id) => String(id).slice(0, 8).toUpperCase();

const DAFTAR = {
  "Free Fire": {
    label: "ID Free Fire",
    placeholder: "Masukkan ID Free Fire",
    opsi: [
      { nama: "100 Diamond", harga: 13000 },
      { nama: "150 Diamond", harga: 19000 },
      { nama: "200 Diamond", harga: 25000 },
      { nama: "250 Diamond", harga: 30500 },
      { nama: "300 Diamond", harga: 36000 },
      { nama: "350 Diamond", harga: 42000 },
      { nama: "400 Diamond", harga: 47000 },
      { nama: "450 Diamond", harga: 53000 },
      { nama: "500 Diamond", harga: 59000 },
      { nama: "1.000 Diamond", harga: 116000 },
      { nama: "Membership MM 1ID 1X", harga: 22000 }
    ]
  },
  "Roblox": {
    label: "Username Roblox",
    placeholder: "Masukkan username Roblox",
    opsi: [
      { nama: "50 Robux", harga: 8000 },
      { nama: "100 Robux", harga: 16000 },
      { nama: "200 Robux", harga: 31000 },
      { nama: "300 Robux", harga: 48000 },
      { nama: "400 Robux", harga: 64000 },
      { nama: "500 Robux", harga: 80000 },
      { nama: "1.000 Robux", harga: 160000 },
      { nama: "2.000 Robux", harga: 320000 },
      { nama: "3.000 Robux", harga: 480000 },
      { nama: "4.000 Robux", harga: 640000 },
      { nama: "5.000 Robux", harga: 800000 }
    ]
  }
};

const PEMBAYARAN = {
  "QRIS": "Hubungi CS untuk QRIS terbaru.",
  "DANA": "085143882627 a.n. Felix",
  "GoPay": "085143882627 a.n. Felix",
  "ShopeePay": "085143882627 a.n. Quickdream",
  "SeaBank": "901601157092 a.n. Felix",
  "PayPal (QR/Scan)": "Scan QR PayPal a.n. Felix",
  "RIA": "Khusus pembayaran dari luar negeri. Hubungi CS untuk detail."
};

const LABEL_STATUS = {
  pending: "Menunggu bukti",
  bukti_masuk: "Bukti terkirim, menunggu admin",
  approved: "Sedang diproses",
  selesai: "Selesai",
  declined: "Ditolak"
};

let profil = null;
let userAktif = null;

function tampilHasil(id, teks, gagal = false) {
  const el = $(id);
  el.hidden = false;
  el.textContent = teks;
  el.classList.toggle("gagal", gagal);
}

// ===== LOGIN & PROFIL =====
async function cekLogin() {
  const { data } = await sb.auth.getSession();
  if (!data.session) {
    $("layar-auth").hidden = false;
    $("layar-app").hidden = true;
    return;
  }
  const ok = await muatProfil();
  if (!ok) {
    await sb.auth.signOut();
    $("layar-auth").hidden = false;
    $("layar-app").hidden = true;
    return;
  }
  $("layar-auth").hidden = true;
  $("layar-app").hidden = false;
  pindahHalaman("beranda");
}

async function muatProfil() {
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return false;
  userAktif = user;

  const { data, error } = await sb.from("profiles").select("*").eq("id", user.id).single();
  if (error || !data) {
    alert("Gagal memuat akun: " + (error ? error.message : "data tidak ditemukan"));
    return false;
  }
  profil = data;
  $("info-user").textContent = data.username;
  $("akun-username").textContent = data.username;
  $("akun-email").textContent = user.email;
  $("saldo-rupiah").textContent = rupiah(data.saldo_rupiah);
  $("saldo-koin").textContent = Number(data.saldo_koin).toLocaleString("id-ID");
  return true;
}

function gantiTab(tab) {
  const login = tab === "login";
  $("form-login").hidden = !login;
  $("form-daftar").hidden = login;
  $("tab-login").classList.toggle("aktif", login);
  $("tab-daftar").classList.toggle("aktif", !login);
  $("auth-pesan").hidden = true;
}
$("tab-login").addEventListener("click", () => gantiTab("login"));
$("tab-daftar").addEventListener("click", () => gantiTab("daftar"));

$("form-login").addEventListener("submit", async (e) => {
  e.preventDefault();
  const { error } = await sb.auth.signInWithPassword({
    email: $("login-email").value.trim(),
    password: $("login-password").value,
  });
  if (error) return tampilHasil("auth-pesan", "Login gagal: " + error.message, true);
  cekLogin();
});

$("form-daftar").addEventListener("submit", async (e) => {
  e.preventDefault();
  const { data, error } = await sb.auth.signUp({
    email: $("daftar-email").value.trim(),
    password: $("daftar-password").value,
    options: { data: { username: $("daftar-username").value.trim() } },
  });
  if (error) return tampilHasil("auth-pesan", "Daftar gagal: " + error.message, true);
  if (data.session) cekLogin();
  else tampilHasil("auth-pesan", "Akun dibuat. Silakan masuk.");
});

$("tombol-keluar").addEventListener("click", async () => {
  await sb.auth.signOut();
  location.reload();
});

// ===== MENU & NAVIGASI =====
$("tombol-menu").addEventListener("click", () => {
  $("drawer").hidden = !$("drawer").hidden;
});

document.addEventListener("click", (e) => {
  const drawer = $("drawer");
  if (drawer.hidden) return;
  if (!drawer.contains(e.target) && e.target !== $("tombol-menu")) drawer.hidden = true;
});

function pindahHalaman(nama) {
  document.querySelectorAll(".halaman").forEach((h) => {
    h.hidden = h.id !== "halaman-" + nama;
  });
  $("drawer").hidden = true;
  if (nama === "tukar" || nama === "akun") muatProfil();
  if (nama === "akun") muatMembership();
  if (nama === "pesanan") muatPesananSaya();
  window.scrollTo(0, 0);
}

document.querySelectorAll("[data-halaman]").forEach((b) => {
  b.addEventListener("click", () => pindahHalaman(b.dataset.halaman));
});

$("btn-lihat-pesanan").addEventListener("click", () => pindahHalaman("pesanan"));

// ===== TOP UP =====
function isiNominal(game) {
  const data = DAFTAR[game];
  $("id-label").textContent = data.label;
  $("id-game").placeholder = data.placeholder;
  $("nominal").innerHTML = data.opsi
    .map((o) => `<option value="${o.harga}">${esc(o.nama)} - ${rupiah(o.harga)}</option>`)
    .join("");
}

function isiMetode() {
  $("metode").innerHTML = Object.keys(PEMBAYARAN)
    .map((m) => `<option value="${esc(m)}">${esc(m)}</option>`)
    .join("");
}

$("game").addEventListener("change", (e) => isiNominal(e.target.value));
isiNominal("Free Fire");
isiMetode();

$("form-order").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = crypto.randomUUID();
  const game = $("game").value;
  const idGame = $("id-game").value.trim();
  const nominal = Number($("nominal").value);
  const metode = $("metode").value;

  const { error } = await sb.from("orders").insert({
    id,
    user_id: userAktif.id,
    game,
    id_game: idGame,
    nominal,
    nama: profil ? profil.username : "-",
    status: "pending",
    metode_bayar: metode,
  });
  if (error) return tampilHasil("hasil-topup", "Gagal mengirim pesanan: " + error.message, true);

  tampilHasil(
    "hasil-topup",
    "Pesanan dibuat. Kode: " + kode(id) +
    "\n\n1. Bayar " + rupiah(nominal) + " via " + metode + ":\n" + PEMBAYARAN[metode] +
    "\n\n2. Setelah transfer, buka Pesanan Saya dan upload bukti."
  );
  $("btn-lihat-pesanan").hidden = false;
  e.target.reset();
  isiNominal($("game").value);
  isiMetode();
});

// ===== PESANAN SAYA =====
async function muatPesananSaya() {
  const box = $("daftar-pesanan-saya");
  const { data, error } = await sb.from("orders").select("*")
    .eq("user_id", userAktif.id)
    .order("created_at", { ascending: false });

  if (error) { box.textContent = "Gagal memuat: " + error.message; return; }
  if (!data.length) { box.innerHTML = '<p class="sub">Belum ada pesanan.</p>'; return; }

  box.innerHTML = data.map((o) => `
    <div class="pesanan-item">
      <div class="pesanan-info">
        <strong>${esc(o.game)} | ${esc(o.id_game)}</strong>
        <span class="sub">${rupiah(o.nominal)} | Kode ${kode(o.id)}</span>
        <span class="badge-status s-${esc(o.status)}">${LABEL_STATUS[o.status] || esc(o.status)}</span>
      </div>
      ${o.status === "pending" ? `
        <label class="unggah">Upload bukti transfer
          <input type="file" accept="image/*" class="input-bukti" data-order="${o.id}">
        </label>` : ""}
    </div>`).join("");
}

$("daftar-pesanan-saya").addEventListener("change", async (e) => {
  const input = e.target;
  if (!input.classList.contains("input-bukti")) return;
  const file = input.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    alert("Ukuran file maksimal 5 MB");
    input.value = "";
    return;
  }

  const orderId = input.dataset.order;
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const path = `${userAktif.id}/${orderId}.${ext}`;

  const { error: upErr } = await sb.storage.from("bukti").upload(path, file);
  if (upErr) { alert("Gagal upload: " + upErr.message); input.value = ""; return; }

  const { error } = await sb.rpc("kirim_bukti", { order_id: orderId, path });
  if (error) { alert("Gagal menyimpan bukti: " + error.message); return; }

  alert("Bukti terkirim. Tunggu admin memproses.");
  muatPesananSaya();
});

// ===== DEPOSIT =====
$("form-deposit").addEventListener("submit", async (e) => {
  e.preventDefault();
  const { data, error } = await sb.rpc("ajukan_deposit", {
    jumlah: Number($("deposit-jumlah").value),
  });
  if (error) return tampilHasil("hasil-deposit", "Gagal: " + error.message, true);
  tampilHasil(
    "hasil-deposit",
    "Deposit diajukan. Kode: " + kode(data) +
    "\n\nTransfer ke DANA: " + PEMBAYARAN["DANA"] +
    "\nLalu kirim bukti ke CS dengan kode deposit. Saldo masuk setelah disetujui admin."
  );
});

// ===== TUKAR KOIN =====
$("form-tukar").addEventListener("submit", async (e) => {
  e.preventDefault();
  const { data, error } = await sb.rpc("tukar_ke_koin", {
    jumlah_rupiah: Number($("tukar-jumlah").value),
  });
  if (error) return tampilHasil("hasil-tukar", "Gagal: " + error.message, true);
  tampilHasil("hasil-tukar", "Berhasil. Kamu mendapat " + data + " koin.");
  e.target.reset();
  muatProfil();
});

// ===== MEMBERSHIP =====
async function muatMembership() {
  const { data } = await sb.rpc("cek_membership");
  $("status-membership").textContent = data ? "Aktif" : "Belum aktif";
  $("btn-membership").disabled = !!data;
}

$("btn-membership").addEventListener("click", async () => {
  const { data, error } = await sb.rpc("beli_membership_tahunan");
  if (error) return tampilHasil("hasil-membership", "Gagal: " + error.message, true);
  tampilHasil("hasil-membership", "Membership aktif sampai " + new Date(data).toLocaleDateString("id-ID"));
  muatProfil();
  muatMembership();
});

cekLogin();
