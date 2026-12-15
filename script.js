<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Vorlify Store - Top Up</title>
  <link rel="stylesheet" href="style.css">
  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
</head>
<body>
  <header class="topbar">
    <h1>Vorlify Store</h1>
    <a href="game.html" class="link-game">Main Game</a>
  </header>

  <main>
    <section class="kartu-besar">
      <h2>Top Up Cepat</h2>
      <p class="sub">Pilih nominal, isi ID, lalu kirim pesanan.</p>

      <form id="form-order">
        <label>Game
          <select id="game" required>
            <option value="Free Fire">Free Fire</option>
            <option value="Mobile Legends">Mobile Legends</option>
            <option value="PUBG Mobile">PUBG Mobile</option>
          </select>
        </label>

        <label>ID Game
          <input id="id-game" type="text" placeholder="Masukkan ID game" required>
        </label>

        <label>Nominal
          <select id="nominal" required>
            <option value="10000">Rp 10.000</option>
            <option value="25000">Rp 25.000</option>
            <option value="50000">Rp 50.000</option>
            <option value="100000">Rp 100.000</option>
          </select>
        </label>

        <label>Nama Kamu (opsional)
          <input id="nama" type="text" placeholder="Nama pembeli">
        </label>

        <button type="submit" class="tombol-utama">Kirim Pesanan</button>
      </form>

      <p id="hasil" class="hasil" hidden></p>
    </section>

    <section class="cara-bayar">
      <h3>Cara Bayar</h3>
      <ol>
        <li>Kirim pesanan di atas.</li>
        <li>Admin akan memberikan rekening atau QRIS untuk pembayaran.</li>
        <li>Pesanan dipros
