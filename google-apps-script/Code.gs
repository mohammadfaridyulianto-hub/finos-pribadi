/**
 * ============================================================================
 * FINOS — GOOGLE APPS SCRIPT BACKEND (DATABASE: GOOGLE SHEETS MILIK PENGGUNA)
 * Arsitektur Multi-User / Bring-Your-Own-Sheet (100% Privasi di Google Drive Sendiri)
 * ============================================================================
 *
 * CARA PASANG (HANYA 1 MENIT):
 * 1. Buat atau buka Google Sheets kosong milikmu (bisa ketik https://sheets.new).
 * 2. Klik menu Extensions (Ekstensi) -> Apps Script.
 * 3. Hapus semua kode bawaan, lalu tempel (Paste) seluruh kode ini dan tekan Ctrl+S.
 * 4. Klik tombol "Deploy" (kanan atas) -> "New deployment" (Deployment baru).
 * 5. Pilih jenis (ikon gerigi): "Web app".
 *    - Execute as (Jalankan sebagai): Me (Saya)
 *    - Who has access (Siapa yang memiliki akses): Anyone (Siapa saja)
 * 6. Klik "Deploy", berikan izin akses Google Sheets, lalu salin "Web app URL"
 *    (berakhiran /exec) dan tempelkan ke menu "Sheets & PWA" di aplikasi FinOS!
 */

// Biarkan kosong ('') agar otomatis memakai Google Sheets tempat Apps Script ini dipasang.
// Hanya isi ID manual jika kamu menjalankan Apps Script secara terpisah (standalone).
const SPREADSHEET_ID = '';

// Opsional: Isi PIN rahasia (misal: '123456') jika ingin mengunci akses API Web App.
// Pastikan PIN yang sama diisi pada pengaturan aplikasi FinOS.
const ACCESS_PIN = '';

const SHEETS_SCHEMA = {
  Transaksi: [
    'ID', 'Tanggal', 'Bulan', 'Tipe', 'Kategori',
    'Dompet', 'Nominal', 'Catatan', 'RefID', 'WaktuInput'
  ],
  Cicilan: [
    'ID', 'NamaCicilan', 'Jenis', 'Lembaga', 'TotalPokok',
    'CicilanBulanan', 'TenorTotal', 'TenorTerbayar', 'JatuhTempoHari',
    'DompetDefault', 'BulanTerbayar', 'Status', 'Catatan'
  ],
  PosDana: [
    'ID', 'TipePos', 'NamaPos', 'Instrumen',
    'SaldoAwal', 'TargetNominal', 'Prioritas', 'Catatan'
  ]
};

function getSpreadsheet_() {
  if (SPREADSHEET_ID && SPREADSHEET_ID.trim()) {
    return SpreadsheetApp.openById(SPREADSHEET_ID.trim());
  }
  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (!active) {
    throw new Error('Buka Apps Script langsung dari Google Sheets (Extensions -> Apps Script) atau isi SPREADSHEET_ID.');
  }
  return active;
}

function ensureSheet_(ss, name) {
  let sheet = ss.getSheetByName(name);
  const headers = SHEETS_SCHEMA[name];
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
  } else if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function ensureSummarySheet_(ss) {
  let sheet = ss.getSheetByName('Ringkasan_Bulanan');
  if (!sheet) {
    sheet = ss.insertSheet('Ringkasan_Bulanan');
    const headers = [
      'Bulan', 'Total Pemasukan', 'Pengeluaran Hidup',
      'Pembayaran Cicilan', 'Alokasi Masa Depan', 'Sisa Cashflow Bersih'
    ];
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
    sheet.getRange('A2').setFormula('=IFERROR(SORT(UNIQUE(FILTER(Transaksi!C2:C; Transaksi!C2:C<>"")); 1; FALSE); "")');
    sheet.getRange('B2').setFormula('=ARRAYFORMULA(IF(A2:A=""; ""; SUMIFS(Transaksi!G2:G; Transaksi!C2:C; A2:A; Transaksi!D2:D; "income")))');
    sheet.getRange('C2').setFormula('=ARRAYFORMULA(IF(A2:A=""; ""; SUMIFS(Transaksi!G2:G; Transaksi!C2:C; A2:A; Transaksi!D2:D; "expense")))');
    sheet.getRange('D2').setFormula('=ARRAYFORMULA(IF(A2:A=""; ""; SUMIFS(Transaksi!G2:G; Transaksi!C2:C; A2:A; Transaksi!D2:D; "installment")))');
    sheet.getRange('E2').setFormula('=ARRAYFORMULA(IF(A2:A=""; ""; SUMIFS(Transaksi!G2:G; Transaksi!C2:C; A2:A; Transaksi!D2:D; "emergency") + SUMIFS(Transaksi!G2:G; Transaksi!C2:C; A2:A; Transaksi!D2:D; "investment") + SUMIFS(Transaksi!G2:G; Transaksi!C2:C; A2:A; Transaksi!D2:D; "saving")))');
    sheet.getRange('F2').setFormula('=ARRAYFORMULA(IF(A2:A=""; ""; B2:B - C2:C - D2:D - E2:E))');
  }
  return sheet;
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function checkAuth_(pin) {
  if (!ACCESS_PIN) return true;
  return String(pin || '') === String(ACCESS_PIN);
}

function formatCellDate_(val) {
  if (!val) return '';
  if (Object.prototype.toString.call(val) === '[object Date]' && !isNaN(val)) {
    return Utilities.formatDate(val, Session.getScriptTimeZone() || 'Asia/Jakarta', 'yyyy-MM-dd');
  }
  return String(val).slice(0, 10);
}

function readAllState_(ss) {
  const txSheet = ensureSheet_(ss, 'Transaksi');
  const instSheet = ensureSheet_(ss, 'Cicilan');
  const goalSheet = ensureSheet_(ss, 'PosDana');
  ensureSummarySheet_(ss);

  const txVals = txSheet.getLastRow() > 1
    ? txSheet.getRange(2, 1, txSheet.getLastRow() - 1, 10).getValues()
    : [];
  const transactions = txVals
    .filter(r => r[0] && r[6] !== '')
    .map(r => {
      const dateStr = formatCellDate_(r[1]);
      return {
        id: String(r[0]),
        date: dateStr,
        month: r[2] ? String(r[2]).slice(0, 7) : dateStr.slice(0, 7),
        type: String(r[3] || 'expense'),
        category: String(r[4] || 'Lainnya'),
        wallet: String(r[5] || 'Rekening Utama'),
        amount: Number(r[6]) || 0,
        note: String(r[7] || ''),
        refId: String(r[8] || ''),
        createdAt: r[9] ? String(r[9]) : ''
      };
    });

  const instVals = instSheet.getLastRow() > 1
    ? instSheet.getRange(2, 1, instSheet.getLastRow() - 1, 13).getValues()
    : [];
  const installments = instVals
    .filter(r => r[0] && r[1])
    .map(r => ({
      id: String(r[0]),
      name: String(r[1]),
      category: String(r[2] || 'Lainnya'),
      provider: String(r[3] || ''),
      principalTotal: Number(r[4]) || (Number(r[5] || 0) * Number(r[6] || 1)),
      monthlyAmount: Number(r[5]) || 0,
      totalTenor: Math.max(1, Number(r[6]) || 1),
      paidTenor: Math.max(0, Number(r[7]) || 0),
      dueDay: Math.min(31, Math.max(1, Number(r[8]) || 5)),
      defaultWallet: String(r[9] || 'BCA Utama'),
      paidMonths: String(r[10] || '').split(';').map(s => s.trim()).filter(Boolean),
      status: String(r[11] || 'Aktif'),
      note: String(r[12] || '')
    }));

  const goalVals = goalSheet.getLastRow() > 1
    ? goalSheet.getRange(2, 1, goalSheet.getLastRow() - 1, 8).getValues()
    : [];
  const goals = goalVals
    .filter(r => r[0] && r[2])
    .map(r => ({
      id: String(r[0]),
      type: String(r[1] || 'saving'),
      name: String(r[2]),
      instrument: String(r[3] || ''),
      initialBalance: Number(r[4]) || 0,
      targetAmount: Number(r[5]) || 0,
      priority: String(r[6] || 'Utama'),
      note: String(r[7] || '')
    }));

  return {
    ok: true,
    source: 'google-apps-script',
    spreadsheetId: ss.getId(),
    spreadsheetTitle: ss.getName(),
    updatedAt: new Date().toISOString(),
    transactions: transactions,
    installments: installments,
    goals: goals
  };
}

function writeTable_(sheet, headersCount, rows) {
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.getRange(2, 1, lastRow - 1, headersCount).clearContent();
  }
  if (rows.length > 0) {
    sheet.getRange(2, 1, rows.length, headersCount).setValues(rows);
  }
}

function doGet(e) {
  try {
    const params = (e && e.parameter) ? e.parameter : {};
    if (!checkAuth_(params.pin)) {
      return jsonResponse_({ ok: false, error: 'PIN akses tidak sesuai.' });
    }
    const ss = getSpreadsheet_();
    if (params.action === 'ping') {
      return jsonResponse_({
        ok: true,
        spreadsheetId: ss.getId(),
        spreadsheetTitle: ss.getName(),
        updatedAt: new Date().toISOString()
      });
    }
    return jsonResponse_(readAllState_(ss));
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const body = JSON.parse((e && e.postData && e.postData.contents) ? e.postData.contents : '{}');
    if (!checkAuth_(body.pin)) {
      return jsonResponse_({ ok: false, error: 'PIN akses tidak sesuai.' });
    }

    const ss = getSpreadsheet_();
    const action = body.action || 'syncState';

    if (action === 'syncState') {
      const txSheet = ensureSheet_(ss, 'Transaksi');
      const instSheet = ensureSheet_(ss, 'Cicilan');
      const goalSheet = ensureSheet_(ss, 'PosDana');
      ensureSummarySheet_(ss);

      const txRows = (body.transactions || []).map(t => [
        String(t.id),
        String(t.date || ''),
        String(t.month || String(t.date || '').slice(0, 7)),
        String(t.type || 'expense'),
        String(t.category || ''),
        String(t.wallet || 'Rekening Utama'),
        Number(t.amount) || 0,
        String(t.note || ''),
        String(t.refId || ''),
        String(t.createdAt || new Date().toISOString())
      ]);

      const instRows = (body.installments || []).map(i => {
        const paidTenor = Math.max(0, Number(i.paidTenor) || 0);
        const totalTenor = Math.max(1, Number(i.totalTenor) || 1);
        const status = paidTenor >= totalTenor ? 'Lunas' : (i.status || 'Aktif');
        return [
          String(i.id),
          String(i.name || ''),
          String(i.category || 'Lainnya'),
          String(i.provider || ''),
          Number(i.principalTotal) || (Number(i.monthlyAmount || 0) * totalTenor),
          Number(i.monthlyAmount) || 0,
          totalTenor,
          paidTenor,
          Math.min(31, Math.max(1, Number(i.dueDay) || 5)),
          String(i.defaultWallet || 'BCA Utama'),
          Array.isArray(i.paidMonths) ? i.paidMonths.join(';') : String(i.paidMonths || ''),
          status,
          String(i.note || '')
        ];
      });

      const goalRows = (body.goals || []).map(g => [
        String(g.id),
        String(g.type || 'saving'),
        String(g.name || ''),
        String(g.instrument || ''),
        Number(g.initialBalance) || 0,
        Number(g.targetAmount) || 0,
        String(g.priority || 'Utama'),
        String(g.note || '')
      ]);

      writeTable_(txSheet, 10, txRows);
      writeTable_(instSheet, 13, instRows);
      writeTable_(goalSheet, 8, goalRows);

      SpreadsheetApp.flush();
      return jsonResponse_({
        ok: true,
        spreadsheetId: ss.getId(),
        spreadsheetTitle: ss.getName(),
        syncedAt: new Date().toISOString(),
        counts: {
          transactions: txRows.length,
          installments: instRows.length,
          goals: goalRows.length
        }
      });
    }

    return jsonResponse_({ ok: false, error: 'Action tidak dikenali: ' + action });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err && err.message ? err.message : err) });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}
