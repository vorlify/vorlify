const SUPABASE_URL = "https://qwwlygypjwzqlhpjftam.supabase.co";
const SUPABASE_KEY = "sb_publishable_Zn_BhDdvtDketAbcjeDwCQ_OepUWfHx";

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

document.getElementById("form-order").addEventListener("submit", async function (e) {
  e.preventDefault();

  const hasil = document.getElementById("hasil");
  const tombol = e.target.querySelector("button");
  tombol.disabled = true;

  const id = crypto.randomUUID();
  const { error } = await sb.from("orders").insert({
    id,
    game: document.getElementById("game").value,
    id_game: document.getElementById("id-game").value.trim(),
    nominal: Number(document.getElementById("nominal").value),
    nama: document.getElementById("nama").value.trim() || "-",
    status: "pending",
  });

  tombol.disabled = false;
  hasil.hidden = false;

  if (error) {
    hasil.textContent = "Gagal mengirim pesanan. Coba lagi.";
    return;
  }

  hasil.textContent = "Pesanan terkirim! Kode pesanan: " + id.slice(0, 8).toUpperCase() + ". Admin akan menghubungi kamu untuk pembayaran.";
  e.target.reset();
});
