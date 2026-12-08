# FinOS — Smart Financial Cockpit, Wealth Tracker & Manajemen Cicilan (Web App & PWA)

Aplikasi Web & **PWA (Progressive Web App)** bergaya *Smart Financial Cockpit* untuk mencatat keuangan bulanan, pos aset masa depan, dan manajemen cicilan di **PC** maupun **HP**, dengan arsitektur **Bring-Your-Own-Google-Sheet (100% Privasi di Google Drive Pengguna Sendiri)**.

## Fitur Utama

1. **Cockpit Bulanan Pintar (Dark & Light Mode)**
   - **Radar Laju Pengeluaran (*Smart Burn-Rate*)**: Grafik akumulasi pengeluaran harian dibandingkan plafon aman bulanan.
   - **Ring 5 Ember Alokasi Otomatis**: Pengeluaran Hidup, Cicilan, Investasi, Dana Ketenangan, dan Tabungan Tujuan.
   - **Skor Kesehatan Keuangan (0–100)**: Evaluasi otomatis *Saving & Investment Rate* (target ≥20%) dan *Debt-to-Income Ratio* (aman ≤30%).
2. **Fitur Khusus Manajemen Cicilan**
   - Catat berbagai kontrak cicilan (Kendaraan, KPR/Properti, Gadget, Kartu Kredit, Paylater, Pinjaman).
   - Visualisasi kotak progres tenor (`TenorTerbayar / TenorTotal`), sisa kewajiban Rupiah, pengingat tanggal jatuh tempo (`H-x`), dan estimasi bulan **Bebas Cicilan**.
   - **1-Klik Bayar Bulan Ini**: Otomatis memperbarui progres tenor kontrak cicilan sekaligus mencatat pengeluaran di Buku Transaksi.
   - **+1 Angsuran Dipercepat** & **Advisor Strategi Pelunasan** (*Snowball* vs *Cashflow Relief*).
3. **Pos Masa Depan (Dana Ketenangan, Investasi & Tabungan)**
   - Kalkulator *Emergency Runway* (berapa bulan biaya hidup yang sanggup ditutup oleh Dana Ketenangan saat ini).
   - Setor cepat dan pantau persentase target masing-masing instrumen.
4. **Database Google Sheets Pribadi (Multi-User / Bring-Your-Own-Sheet)**
   - Setiap pengguna menghubungkan Google Sheets miliknya sendiri — tanpa server pihak ketiga, 100% privasi di Google Drive masing-masing.
   - Terstruktur otomatis menjadi 4 tab: `Transaksi`, `Cicilan`, `PosDana`, dan `Ringkasan_Bulanan` (lengkap dengan rumus otomatis di dalam Google Sheets).
5. **Siap Pasang di HP & PC (PWA)**
   - Mendukung *Install App / Add to Home Screen* di Android, iPhone (Safari), dan Chrome/Edge Desktop.
   - Dilengkapi *Offline-First Storage* agar tetap bisa mencatat transaksi saat sinyal lemah.

---

## Cara Pengguna Menghubungkan Google Sheets Pribadinya (Hanya 1 Menit)

1. Buka aplikasi **FinOS** → masuk ke menu **Sheets & PWA**.
2. Klik **➕ Buat Google Sheets Baru** (atau buka Google Sheets kosong milikmu di `https://sheets.new`).
3. Di Google Sheets tersebut, klik menu **Extensions (Ekstensi) → Apps Script**.
4. Kembali ke FinOS, klik tombol **📋 Salin Kode Code.gs**, tempelkan ke editor Apps Script menggantikan kode bawaan, lalu tekan `Ctrl+S`.
5. Klik **Deploy → New deployment** → pilih tipe **Web app**:
   - **Execute as**: `Me` (Saya)
   - **Who has access**: `Anyone` (Siapa saja)
6. Klik **Deploy**, salin **Web app URL** (`https://script.google.com/macros/s/.../exec`), tempelkan ke kolom URL di menu **Sheets & PWA** FinOS, lalu klik **Simpan & Tes Koneksi**.

---

## Panduan Custom Domain / URL Brand Komersial

Aplikasi ini adalah *pure static PWA* tanpa proses build rumit sehingga dapat dipasang dengan URL profesional:

- **Custom Domain di GitHub Pages** (misal `finos.my.id` atau `finos.id`):
  1. Buka repository GitHub → **Settings → Pages → Custom domain**.
  2. Masukkan domain Anda (misal `finos.id`), lalu arahkan DNS `CNAME` domain ke `<username>.github.io` (atau `A` record ke IP resmi GitHub Pages) dan aktifkan **Enforce HTTPS**.
- **Cloudflare Pages / Vercel (Gratis Subdomain Produk)**:
  - Import repository ini ke **Cloudflare Pages** (`finos.pages.dev`) atau **Vercel** (`finos.vercel.app`) dengan *Framework Preset: Other / Static* dan *Output Directory: `.`*.
