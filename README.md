# FinOS Pribadi — Web App & PWA Keuangan Bulanan + Manajemen Cicilan

Aplikasi Web & **PWA (Progressive Web App)** bergaya *Smart Cockpit* (terinspirasi **Copilot Money / FinOS**) untuk mencatat laporan pembayaran pribadi setiap bulan di **PC** maupun **HP**, terhubung langsung ke database Google Sheets **`Data Base Report Daily`**.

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
4. **Database Google Sheets (`Data Base Report Daily`)**
   - Terstruktur otomatis menjadi 4 tab: `Transaksi`, `Cicilan`, `PosDana`, dan `Ringkasan_Bulanan` (lengkap dengan rumus otomatis di dalam Google Sheets).
5. **Siap Pasang di HP & PC (PWA) + Hosting Gratis GitHub Pages**
   - Mendukung *Install App / Add to Home Screen* di Android, iPhone (Safari), dan Chrome/Edge Desktop.
   - Dilengkapi *Offline-First Storage* agar tetap bisa mencatat transaksi saat sinyal lemah.

---

## Cara Hosting Gratis di GitHub Pages

Repository ini sudah dilengkapi workflow otomatis `.github/workflows/deploy.yml` dan aset statis murni tanpa proses build rumit:

1. Buat repository baru di GitHub (misalnya `finos-pribadi`).
2. Push atau upload isi folder ini ke branch `main`:
   ```bash
   git remote add origin https://github.com/<USERNAME_KAMU>/finos-pribadi.git
   git push -u origin main
   ```
3. Buka repository di GitHub → **Settings** → **Pages**.
4. Pada bagian **Build and deployment → Source**, pilih **GitHub Actions** (atau **Deploy from a branch → `main` / `/ (root)`**).
5. Dalam ±1 menit aplikasi langsung aktif di `https://<USERNAME_KAMU>.github.io/finos-pribadi/`.

---

## Cara Menghubungkan GitHub Pages ke Google Sheets (`Data Base Report Daily`)

1. Buka Google Sheets **Data Base Report Daily**:
   `https://docs.google.com/spreadsheets/d/1eO21wgE6tVb2tz7oScfSp_7IdxKjlBmNEHtg9rTa5sU/edit`
2. Klik menu **Extensions (Ekstensi) → Apps Script**.
3. Salin seluruh isi file [`google-apps-script/Code.gs`](./google-apps-script/Code.gs) (atau klik tombol **Salin Kode Code.gs** langsung dari menu **Sheets & PWA** di dalam aplikasi), tempelkan ke Apps Script, lalu tekan `Ctrl+S`.
4. Klik **Deploy → New deployment** → pilih tipe **Web app**:
   - **Execute as**: `Me` (Saya)
   - **Who has access**: `Anyone` (Siapa saja)
5. Klik **Deploy**, salin **Web app URL** (`https://script.google.com/macros/s/.../exec`), lalu tempelkan ke menu **Sheets & PWA** di aplikasi FinOS pada PC dan HP-mu.
