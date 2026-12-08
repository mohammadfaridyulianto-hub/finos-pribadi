/* ==========================================================================
   FINOS — CORE ENGINE (WEB APP & PWA + MULTI-USER GOOGLE SHEETS SYNC)
   Arsitektur Bring-Your-Own-Sheet: 100% Privasi di Google Drive Pengguna
   ========================================================================== */

const STORAGE_STATE_KEY = 'finos_state_v2';
const STORAGE_CFG_KEY = 'finos_config_v2';
const STORAGE_THEME_KEY = 'finos_theme_v2';
const LEGACY_STATE_KEY = 'finos_pribadi_state_v1';
const LEGACY_CFG_KEY = 'finos_pribadi_config_v1';
const LEGACY_THEME_KEY = 'finos_pribadi_theme_v1';

const MONTH_NAMES_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];
const MONTH_SHORT_ID = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
];

const TYPE_INFO = {
  income:      { label: 'Pemasukan',         badge: 'badge-emerald', color: 'var(--emerald)', sign: '+' },
  expense:     { label: 'Pengeluaran Hidup', badge: 'badge-coral',   color: 'var(--coral)',   sign: '-' },
  installment: { label: 'Cicilan',           badge: 'badge-amber',   color: 'var(--amber)',   sign: '-' },
  emergency:   { label: 'Dana Ketenangan',   badge: 'badge-cyan',    color: 'var(--cyan)',    sign: '-' },
  investment:  { label: 'Investasi',         badge: 'badge-emerald', color: 'var(--emerald)', sign: '-' },
  saving:      { label: 'Tabungan Tujuan',   badge: 'badge-sky',     color: 'var(--sky)',     sign: '-' }
};

const CATEGORY_PRESETS = {
  expense: ['Makan & Minum', 'Belanja Dapur & Rumah', 'Transport & BBM', 'Listrik, Air & WiFi', 'Kesehatan', 'Hiburan & Jajan', 'Kebutuhan Pribadi'],
  income: ['Gaji Bulanan', 'Bonus / THR', 'Proyek Freelance', 'Hasil Usaha', 'Dividen / Bunga'],
  installment: ['Cicilan Motor', 'KPR / Sewa Hunian', 'Cicilan Gadget', 'Tagihan Kartu Kredit', 'Paylater'],
  emergency: ['Dana Ketenangan Darurat', 'Cadangan Medis Darurat'],
  investment: ['Portofolio Reksadana & SBN', 'Tabungan Emas Digital', 'Saham / ETF', 'Deposito'],
  saving: ['Sinking Fund Tahunan & Liburan', 'Dana Pajak & Servis', 'Tabungan Gadget / Barang']
};

const SAMPLE_STATE = {
  transactions: [
    { id: 'tx_101', date: '2026-11-01', month: '2026-11', type: 'income',      category: 'Gaji Bulanan',                   wallet: 'BCA Utama',    amount: 12500000, note: 'Gaji bulan November',                     refId: '',          createdAt: '2026-11-01T08:00:00Z' },
    { id: 'tx_102', date: '2026-11-02', month: '2026-11', type: 'emergency',   category: 'Dana Ketenangan Darurat',        wallet: 'Seabank',      amount: 1200000,  note: 'Alokasi rutin awal bulan',                refId: 'pos_emg_1', createdAt: '2026-11-02T09:00:00Z' },
    { id: 'tx_103', date: '2026-11-03', month: '2026-11', type: 'investment',  category: 'Portofolio Reksadana & SBN',     wallet: 'Bibit',        amount: 1800000,  note: 'Auto-debit Reksadana',                    refId: 'pos_inv_1', createdAt: '2026-11-03T09:15:00Z' },
    { id: 'tx_104', date: '2026-11-03', month: '2026-11', type: 'saving',      category: 'Sinking Fund Tahunan & Liburan', wallet: 'Kantong Jago', amount: 1000000,  note: 'Sisihkan dana tahunan',                   refId: 'pos_sav_1', createdAt: '2026-11-03T09:20:00Z' },
    { id: 'tx_105', date: '2026-11-05', month: '2026-11', type: 'installment', category: 'Cicilan Motor Vario 160',        wallet: 'BCA Utama',    amount: 1350000,  note: 'Pembayaran cicilan ke-8 dari 18',         refId: 'inst_1',    createdAt: '2026-11-05T10:00:00Z' },
    { id: 'tx_106', date: '2026-11-12', month: '2026-11', type: 'installment', category: 'MacBook Air Kerja 0%',           wallet: 'Mandiri',      amount: 1150000,  note: 'Pembayaran cicilan ke-5 dari 12',         refId: 'inst_2',    createdAt: '2026-11-12T11:00:00Z' },
    { id: 'tx_107', date: '2026-11-20', month: '2026-11', type: 'installment', category: 'Smartwatch / Paylater',          wallet: 'Kantong Jago', amount: 400000,   note: 'Pembayaran cicilan ke-5 dari 6',          refId: 'inst_3',    createdAt: '2026-11-20T14:00:00Z' },
    { id: 'tx_108', date: '2026-11-25', month: '2026-11', type: 'expense',     category: 'Kebutuhan Hidup & Makan',        wallet: 'BCA Utama',    amount: 4350000,  note: 'Rekap makan, belanja, listrik & transport', refId: '',        createdAt: '2026-11-25T19:00:00Z' },
    { id: 'tx_201', date: '2026-12-01', month: '2026-12', type: 'income',      category: 'Gaji Bulanan',                   wallet: 'BCA Utama',    amount: 12500000, note: 'Gaji bulan Desember',                     refId: '',          createdAt: '2026-12-01T08:00:00Z' },
    { id: 'tx_202', date: '2026-12-02', month: '2026-12', type: 'income',      category: 'Bonus Proyek / Freelance',       wallet: 'Mandiri',      amount: 2500000,  note: 'Fee project akhir tahun',                 refId: '',          createdAt: '2026-12-02T13:30:00Z' },
    { id: 'tx_203', date: '2026-12-02', month: '2026-12', type: 'emergency',   category: 'Dana Ketenangan Darurat',        wallet: 'Seabank',      amount: 1500000,  note: 'Top-up dana darurat Desember',            refId: 'pos_emg_1', createdAt: '2026-12-02T14:00:00Z' },
    { id: 'tx_204', date: '2026-12-03', month: '2026-12', type: 'investment',  category: 'Portofolio Reksadana & SBN',     wallet: 'Bibit',        amount: 2000000,  note: 'Investasi bulanan rutin',                 refId: 'pos_inv_1', createdAt: '2026-12-03T09:00:00Z' },
    { id: 'tx_205', date: '2026-12-03', month: '2026-12', type: 'saving',      category: 'Sinking Fund Tahunan & Liburan', wallet: 'Kantong Jago', amount: 1000000,  note: 'Tabungan tujuan',                         refId: 'pos_sav_1', createdAt: '2026-12-03T09:10:00Z' },
    { id: 'tx_206', date: '2026-12-05', month: '2026-12', type: 'installment', category: 'Cicilan Motor Vario 160',        wallet: 'BCA Utama',    amount: 1350000,  note: 'Pembayaran cicilan ke-9 dari 18',         refId: 'inst_1',    createdAt: '2026-12-05T08:45:00Z' },
    { id: 'tx_207', date: '2026-12-05', month: '2026-12', type: 'expense',     category: 'Belanja Dapur & Rumah',          wallet: 'BCA Utama',    amount: 1650000,  note: 'Belanja bulanan supermarket',             refId: '',          createdAt: '2026-12-05T17:20:00Z' },
    { id: 'tx_208', date: '2026-12-06', month: '2026-12', type: 'expense',     category: 'Listrik, Air & WiFi',            wallet: 'Mandiri',      amount: 720000,   note: 'Tagihan utilitas rumah',                  refId: '',          createdAt: '2026-12-06T10:15:00Z' }
  ],
  installments: [
    { id: 'inst_1', name: 'Cicilan Motor Vario 160', category: 'Kendaraan',           provider: 'BCA Finance',          principalTotal: 24300000, monthlyAmount: 1350000, totalTenor: 18, paidTenor: 9, dueDay: 5,  defaultWallet: 'BCA Utama',    paidMonths: ['2026-11', '2026-12'], status: 'Aktif', note: 'Auto-debit tiap tanggal 5' },
    { id: 'inst_2', name: 'MacBook Air Kerja 0%',    category: 'Gadget & Elektronik', provider: 'Kartu Kredit Mandiri', principalTotal: 13800000, monthlyAmount: 1150000, totalTenor: 12, paidTenor: 5, dueDay: 12, defaultWallet: 'Mandiri',      paidMonths: ['2026-11'],            status: 'Aktif', note: 'Cicilan 0% 12 bulan' },
    { id: 'inst_3', name: 'Smartwatch / Paylater',   category: 'Paylater',            provider: 'ShopeePayLater',       principalTotal: 2400000,  monthlyAmount: 400000,  totalTenor: 6,  paidTenor: 5, dueDay: 20, defaultWallet: 'Kantong Jago', paidMonths: ['2026-11'],            status: 'Aktif', note: 'Tinggal 1x cicilan lagi lunas!' }
  ],
  goals: [
    { id: 'pos_emg_1', type: 'emergency',  name: 'Dana Ketenangan Darurat',        instrument: 'Seabank & RDPU Likuid', initialBalance: 23300000, targetAmount: 36000000, priority: 'Utama',  note: 'Target ideal 6x pengeluaran bulanan' },
    { id: 'pos_inv_1', type: 'investment', name: 'Portofolio Reksadana & SBN',     instrument: 'Bibit & SBN Ritel',     initialBalance: 26500000, targetAmount: 50000000, priority: 'Utama',  note: 'Investasi jangka panjang' },
    { id: 'pos_inv_2', type: 'investment', name: 'Tabungan Emas Digital',          instrument: 'Pegadaian Digital',     initialBalance: 4200000,  targetAmount: 15000000, priority: 'Normal', note: 'Aset pelindung inflasi' },
    { id: 'pos_sav_1', type: 'saving',     name: 'Sinking Fund Tahunan & Liburan', instrument: 'Kantong Jago',          initialBalance: 7500000,  targetAmount: 15000000, priority: 'Tinggi', note: 'Dana pajak kendaraan, servis & liburan' }
  ]
};

// Multi-user Embedded Apps Script Code.gs for 1-click copy inside UI (uses active user's own Google Sheet!)
function buildEmbeddedGasCode(pin = '') {
  const safePin = String(pin || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  return `// FinOS — Konektor Google Sheets Pribadi (Multi-User / Bring-Your-Own-Sheet)
// Otomatis terhubung ke Google Sheets tempat Apps Script ini dibuka (Extensions -> Apps Script)
const SPREADSHEET_ID = '';
const ACCESS_PIN = '${safePin}';

const SHEETS_SCHEMA = {
  Transaksi: ['ID','Tanggal','Bulan','Tipe','Kategori','Dompet','Nominal','Catatan','RefID','WaktuInput'],
  Cicilan: ['ID','NamaCicilan','Jenis','Lembaga','TotalPokok','CicilanBulanan','TenorTotal','TenorTerbayar','JatuhTempoHari','DompetDefault','BulanTerbayar','Status','Catatan'],
  PosDana: ['ID','TipePos','NamaPos','Instrumen','SaldoAwal','TargetNominal','Prioritas','Catatan']
};

function getSpreadsheet_() {
  if (SPREADSHEET_ID && SPREADSHEET_ID.trim()) return SpreadsheetApp.openById(SPREADSHEET_ID.trim());
  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (!active) throw new Error('Buka Apps Script langsung dari Google Sheets (Extensions -> Apps Script).');
  return active;
}
function ensureSheet_(ss, name) {
  let sh = ss.getSheetByName(name);
  const h = SHEETS_SCHEMA[name];
  if (!sh) { sh = ss.insertSheet(name); sh.getRange(1, 1, 1, h.length).setValues([h]); sh.setFrozenRows(1); }
  else if (sh.getLastRow() === 0) { sh.getRange(1, 1, 1, h.length).setValues([h]); sh.setFrozenRows(1); }
  return sh;
}
function ensureSummarySheet_(ss) {
  let sh = ss.getSheetByName('Ringkasan_Bulanan');
  if (!sh) {
    sh = ss.insertSheet('Ringkasan_Bulanan');
    const h = ['Bulan','Total Pemasukan','Pengeluaran Hidup','Pembayaran Cicilan','Alokasi Masa Depan','Sisa Cashflow Bersih'];
    sh.getRange(1, 1, 1, h.length).setValues([h]); sh.setFrozenRows(1);
    sh.getRange('A2').setFormula('=IFERROR(SORT(UNIQUE(FILTER(Transaksi!C2:C; Transaksi!C2:C<>"")); 1; FALSE); "")');
    sh.getRange('B2').setFormula('=ARRAYFORMULA(IF(A2:A=""; ""; SUMIFS(Transaksi!G2:G; Transaksi!C2:C; A2:A; Transaksi!D2:D; "income")))');
    sh.getRange('C2').setFormula('=ARRAYFORMULA(IF(A2:A=""; ""; SUMIFS(Transaksi!G2:G; Transaksi!C2:C; A2:A; Transaksi!D2:D; "expense")))');
    sh.getRange('D2').setFormula('=ARRAYFORMULA(IF(A2:A=""; ""; SUMIFS(Transaksi!G2:G; Transaksi!C2:C; A2:A; Transaksi!D2:D; "installment")))');
    sh.getRange('E2').setFormula('=ARRAYFORMULA(IF(A2:A=""; ""; SUMIFS(Transaksi!G2:G; Transaksi!C2:C; A2:A; Transaksi!D2:D; "emergency") + SUMIFS(Transaksi!G2:G; Transaksi!C2:C; A2:A; Transaksi!D2:D; "investment") + SUMIFS(Transaksi!G2:G; Transaksi!C2:C; A2:A; Transaksi!D2:D; "saving")))');
    sh.getRange('F2').setFormula('=ARRAYFORMULA(IF(A2:A=""; ""; B2:B - C2:C - D2:D - E2:E))');
  }
  return sh;
}
function jsonResponse_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function checkAuth_(pin) { return !ACCESS_PIN || String(pin || '') === String(ACCESS_PIN); }
function fmtDate_(v) {
  if (!v) return '';
  if (Object.prototype.toString.call(v) === '[object Date]' && !isNaN(v))
    return Utilities.formatDate(v, Session.getScriptTimeZone() || 'Asia/Jakarta', 'yyyy-MM-dd');
  return String(v).slice(0, 10);
}
function doGet(e) {
  try {
    const p = (e && e.parameter) ? e.parameter : {};
    if (!checkAuth_(p.pin)) return jsonResponse_({ ok: false, error: 'PIN tidak sesuai' });
    const ss = getSpreadsheet_();
    if (p.action === 'ping') return jsonResponse_({ ok: true, spreadsheetId: ss.getId(), spreadsheetTitle: ss.getName() });
    const txS = ensureSheet_(ss, 'Transaksi'), inS = ensureSheet_(ss, 'Cicilan'), goS = ensureSheet_(ss, 'PosDana');
    ensureSummarySheet_(ss);
    const txs = (txS.getLastRow() > 1 ? txS.getRange(2, 1, txS.getLastRow() - 1, 10).getValues() : [])
      .filter(r => r[0] && r[6] !== '').map(r => {
        const d = fmtDate_(r[1]);
        return { id: String(r[0]), date: d, month: r[2] ? String(r[2]).slice(0,7) : d.slice(0,7), type: String(r[3]||'expense'),
          category: String(r[4]||'Lainnya'), wallet: String(r[5]||'BCA Utama'), amount: Number(r[6])||0,
          note: String(r[7]||''), refId: String(r[8]||''), createdAt: String(r[9]||'') };
      });
    const insts = (inS.getLastRow() > 1 ? inS.getRange(2, 1, inS.getLastRow() - 1, 13).getValues() : [])
      .filter(r => r[0] && r[1]).map(r => ({
        id: String(r[0]), name: String(r[1]), category: String(r[2]||'Lainnya'), provider: String(r[3]||''),
        principalTotal: Number(r[4]) || (Number(r[5]||0)*Number(r[6]||1)), monthlyAmount: Number(r[5])||0,
        totalTenor: Math.max(1, Number(r[6])||1), paidTenor: Math.max(0, Number(r[7])||0),
        dueDay: Math.min(31, Math.max(1, Number(r[8])||5)), defaultWallet: String(r[9]||'BCA Utama'),
        paidMonths: String(r[10]||'').split(';').map(s=>s.trim()).filter(Boolean), status: String(r[11]||'Aktif'), note: String(r[12]||'')
      }));
    const goals = (goS.getLastRow() > 1 ? goS.getRange(2, 1, goS.getLastRow() - 1, 8).getValues() : [])
      .filter(r => r[0] && r[2]).map(r => ({
        id: String(r[0]), type: String(r[1]||'saving'), name: String(r[2]), instrument: String(r[3]||''),
        initialBalance: Number(r[4])||0, targetAmount: Number(r[5])||0, priority: String(r[6]||'Utama'), note: String(r[7]||'')
      }));
    return jsonResponse_({ ok: true, spreadsheetId: ss.getId(), spreadsheetTitle: ss.getName(), transactions: txs, installments: insts, goals: goals });
  } catch (err) { return jsonResponse_({ ok: false, error: String(err) }); }
}
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const body = JSON.parse((e && e.postData && e.postData.contents) ? e.postData.contents : '{}');
    if (!checkAuth_(body.pin)) return jsonResponse_({ ok: false, error: 'PIN tidak sesuai' });
    const ss = getSpreadsheet_();
    ensureSummarySheet_(ss);
    const writeTbl = (sh, cols, rows) => {
      if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, cols).clearContent();
      if (rows.length) sh.getRange(2, 1, rows.length, cols).setValues(rows);
    };
    writeTbl(ensureSheet_(ss, 'Transaksi'), 10, (body.transactions||[]).map(t => [
      String(t.id), String(t.date||''), String(t.month||String(t.date||'').slice(0,7)), String(t.type||'expense'),
      String(t.category||''), String(t.wallet||'BCA Utama'), Number(t.amount)||0, String(t.note||''), String(t.refId||''), String(t.createdAt||new Date().toISOString())
    ]));
    writeTbl(ensureSheet_(ss, 'Cicilan'), 13, (body.installments||[]).map(i => {
      const pt = Math.max(0, Number(i.paidTenor)||0), tt = Math.max(1, Number(i.totalTenor)||1);
      return [String(i.id), String(i.name||''), String(i.category||'Lainnya'), String(i.provider||''),
        Number(i.principalTotal)||(Number(i.monthlyAmount||0)*tt), Number(i.monthlyAmount)||0, tt, pt,
        Math.min(31, Math.max(1, Number(i.dueDay)||5)), String(i.defaultWallet||'BCA Utama'),
        Array.isArray(i.paidMonths) ? i.paidMonths.join(';') : String(i.paidMonths||''), pt >= tt ? 'Lunas' : 'Aktif', String(i.note||'')];
    }));
    writeTbl(ensureSheet_(ss, 'PosDana'), 8, (body.goals||[]).map(g => [
      String(g.id), String(g.type||'saving'), String(g.name||''), String(g.instrument||''),
      Number(g.initialBalance)||0, Number(g.targetAmount)||0, String(g.priority||'Utama'), String(g.note||'')
    ]));
    SpreadsheetApp.flush();
    return jsonResponse_({ ok: true, spreadsheetId: ss.getId(), spreadsheetTitle: ss.getName(), syncedAt: new Date().toISOString() });
  } catch (err) { return jsonResponse_({ ok: false, error: String(err) }); }
  finally { try { lock.releaseLock(); } catch (_) {} }
}`;
}

/* ==========================================================================
   STATE & CONFIG MANAGEMENT
   ========================================================================== */

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function getTodayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parseSpreadsheetIdFromUrl(url) {
  const m = String(url || '').match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  return m ? m[1] : '';
}

function getEffectiveSheetUrl() {
  if (config.sheetUrl && config.sheetUrl.trim()) return config.sheetUrl.trim();
  if (config.spreadsheetId && config.spreadsheetId.trim()) {
    return `https://docs.google.com/spreadsheets/d/${config.spreadsheetId.trim()}/edit`;
  }
  return '';
}

function loadLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_STATE_KEY) || localStorage.getItem(LEGACY_STATE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions)) {
        return {
          transactions: parsed.transactions,
          installments: Array.isArray(parsed.installments) ? parsed.installments : [],
          goals: Array.isArray(parsed.goals) ? parsed.goals : []
        };
      }
    }
  } catch (_) {}
  return clone(SAMPLE_STATE);
}

function saveLocalState() {
  try {
    localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(state));
  } catch (_) {}
}

function loadConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_CFG_KEY) || localStorage.getItem(LEGACY_CFG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        gasUrl: parsed.gasUrl || '',
        gasPin: parsed.gasPin || '',
        sheetUrl: parsed.sheetUrl || '',
        spreadsheetId: parsed.spreadsheetId || parseSpreadsheetIdFromUrl(parsed.sheetUrl || ''),
        spreadsheetTitle: parsed.spreadsheetTitle || '',
        pendingSync: Boolean(parsed.pendingSync)
      };
    }
  } catch (_) {}
  return { gasUrl: '', gasPin: '', sheetUrl: '', spreadsheetId: '', spreadsheetTitle: '', pendingSync: false };
}

function saveConfig() {
  try {
    localStorage.setItem(STORAGE_CFG_KEY, JSON.stringify(config));
  } catch (_) {}
}

let state = loadLocalState();
let config = loadConfig();
let activeView = 'cockpit';
let currentMonth = getTodayStr().slice(0, 7);
let selectedTxType = 'expense';
let localBridgeAvailable = false;
let deferredPwaPrompt = null;
let syncInFlight = false;

// Ensure currentMonth defaults to latest month with data if today's month has none yet
function ensureInitialMonth() {
  const months = getAvailableMonths();
  if (!months.includes(currentMonth) && months.length > 0) {
    currentMonth = months[0];
  }
}

/* ==========================================================================
   FORMATTING & HELPERS
   ========================================================================== */

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function rp(val) {
  const num = Math.round(Number(val) || 0);
  const abs = Math.abs(num).toLocaleString('id-ID');
  return num < 0 ? `-Rp ${abs}` : `Rp ${abs}`;
}

function rpShort(val) {
  const n = Math.abs(Number(val) || 0);
  const sign = (Number(val) || 0) < 0 ? '-' : '';
  if (n >= 1_000_000_000) return `${sign}Rp ${(n / 1_000_000_000).toFixed(1).replace('.', ',')} M`;
  if (n >= 1_000_000) return `${sign}Rp ${(n / 1_000_000).toFixed(1).replace(',0', '').replace('.', ',')} jt`;
  if (n >= 1_000) return `${sign}Rp ${Math.round(n / 1_000)} rb`;
  return `${sign}Rp ${Math.round(n)}`;
}

function formatMonthLong(ym) {
  const [y, m] = String(ym || '2026-12').split('-');
  const idx = Math.max(0, Math.min(11, (Number(m) || 12) - 1));
  return `${MONTH_NAMES_ID[idx]} ${y}`;
}

function formatMonthShort(ym) {
  const [y, m] = String(ym || '2026-12').split('-');
  const idx = Math.max(0, Math.min(11, (Number(m) || 12) - 1));
  return `${MONTH_SHORT_ID[idx]} '${String(y).slice(-2)}`;
}

function addMonthsToYM(ym, addCount) {
  const [y, m] = String(ym).split('-').map(Number);
  const total = (y * 12) + (m - 1) + Math.max(0, Number(addCount) || 0);
  const ny = Math.floor(total / 12);
  const nm = (total % 12) + 1;
  return `${ny}-${String(nm).padStart(2, '0')}`;
}

function daysInMonth(ym) {
  const [y, m] = String(ym).split('-').map(Number);
  return new Date(y, m, 0).getDate();
}

function buildDateInMonth(ym, dayNum) {
  const maxD = daysInMonth(ym);
  const d = Math.max(1, Math.min(maxD, Number(dayNum) || 1));
  return `${ym}-${String(d).padStart(2, '0')}`;
}

function showToast(msg) {
  const box = document.getElementById('toastContainer');
  if (!box) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 2900);
}

/* ==========================================================================
   GOOGLE SHEETS TWO-WAY SYNC ENGINE (APPS SCRIPT + LIVE CLI BRIDGE + OFFLINE)
   ========================================================================== */

function setSyncStatus(mode, label) {
  const dDot = document.getElementById('desktopSyncDot');
  const mDot = document.getElementById('mobileSyncDot');
  const dTxt = document.getElementById('desktopSyncText');
  const mTxt = document.getElementById('mobileSyncText');
  const navBadge = document.getElementById('navBadgeSyncMode');
  const settingsBadge = document.getElementById('settingsConnModeBadge');

  const dotClass = mode === 'syncing' ? 'sync-dot syncing'
    : mode === 'offline' ? 'sync-dot offline'
    : mode === 'error' ? 'sync-dot error'
    : 'sync-dot';

  if (dDot) dDot.className = dotClass;
  if (mDot) mDot.className = dotClass;
  if (dTxt) dTxt.textContent = label;
  if (mTxt) {
    mTxt.textContent = mode === 'live' ? 'Sheets Live ✓'
      : mode === 'syncing' ? 'Syncing...'
      : mode === 'error' ? 'Offline Queue'
      : 'Siap Sync';
  }

  if (navBadge) {
    navBadge.textContent = mode === 'live' ? 'Live' : mode === 'syncing' ? 'Sync...' : 'Lokal';
  }
  if (settingsBadge) {
    settingsBadge.className = mode === 'live' ? 'badge badge-emerald' : mode === 'error' ? 'badge badge-coral' : 'badge badge-sky';
    settingsBadge.textContent = label;
  }
}

function getActiveEndpoint() {
  if (config.gasUrl && config.gasUrl.trim()) {
    return { type: 'gas', url: config.gasUrl.trim() };
  }
  if (localBridgeAvailable) {
    return { type: 'bridge', url: './api/sheets' };
  }
  return null;
}

async function detectLocalBridge() {
  try {
    const res = await fetch('./api/sheets?action=ping', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (data && data.ok) {
        localBridgeAvailable = true;
        return true;
      }
    }
  } catch (_) {}
  localBridgeAvailable = false;
  return false;
}

function updateSheetMetaFromResponse(data) {
  if (!data) return;
  if (data.spreadsheetId) {
    config.spreadsheetId = String(data.spreadsheetId);
    if (!config.sheetUrl) {
      config.sheetUrl = `https://docs.google.com/spreadsheets/d/${config.spreadsheetId}/edit`;
    }
  }
  if (data.spreadsheetTitle) {
    config.spreadsheetTitle = String(data.spreadsheetTitle);
  }
  const sheetInp = document.getElementById('sheetUrlInput');
  if (sheetInp && config.sheetUrl && !sheetInp.value) {
    sheetInp.value = config.sheetUrl;
  }
}

async function pullFromSheets({ silent = false } = {}) {
  const ep = getActiveEndpoint();
  if (!ep) {
    setSyncStatus('offline', 'Mode Offline-First (Siap Sync)');
    return false;
  }
  try {
    setSyncStatus('syncing', 'Menarik data Sheets...');
    const sep = ep.url.includes('?') ? '&' : '?';
    const pinParam = config.gasPin ? `&pin=${encodeURIComponent(config.gasPin)}` : '';
    const res = await fetch(`${ep.url}${sep}action=loadAll${pinParam}`, { cache: 'no-store' });
    const data = await res.json();
    if (!data || !data.ok) {
      throw new Error((data && data.error) || 'Gagal membaca Google Sheets');
    }

    updateSheetMetaFromResponse(data);
    const txs = Array.isArray(data.transactions) ? data.transactions : [];
    const insts = Array.isArray(data.installments) ? data.installments : [];
    const gls = Array.isArray(data.goals) ? data.goals : [];

    // If connecting to a brand-new blank Google Sheet, initialize clean starter Pos Dana buckets
    if (txs.length === 0 && insts.length === 0 && gls.length === 0) {
      state = {
        transactions: [],
        installments: [],
        goals: [
          { id: 'pos_emg_1', type: 'emergency',  name: 'Dana Ketenangan Darurat',    instrument: 'Rekening Darurat', initialBalance: 0, targetAmount: 30000000, priority: 'Utama',  note: 'Target 6x biaya hidup bulanan' },
          { id: 'pos_inv_1', type: 'investment', name: 'Portofolio Investasi Utama', instrument: 'Reksadana / Emas', initialBalance: 0, targetAmount: 50000000, priority: 'Utama',  note: 'Pertumbuhan aset jangka panjang' },
          { id: 'pos_sav_1', type: 'saving',     name: 'Tabungan Tujuan (Sinking)',  instrument: 'Rekening Tabungan',initialBalance: 0, targetAmount: 10000000, priority: 'Tinggi', note: 'Kebutuhan tahunan & rencana' }
        ]
      };
    } else {
      state = { transactions: txs, installments: insts, goals: gls };
    }

    config.pendingSync = false;
    saveLocalState();
    saveConfig();
    ensureInitialMonth();
    renderAll();
    const sheetLabel = config.spreadsheetTitle ? `Sheets Live • ${config.spreadsheetTitle}` : 'Sheets Live • Terhubung';
    setSyncStatus('live', sheetLabel);
    if (!silent) showToast(`✓ Terhubung & data ditarik dari Google Sheets${config.spreadsheetTitle ? ` "${config.spreadsheetTitle}"` : ''}!`);
    return true;
  } catch (err) {
    setSyncStatus('error', 'Gagal Sync (Tersimpan Lokal)');
    if (!silent) showToast(`⚠️ ${err.message || 'Koneksi gagal, menggunakan data lokal'}`);
    return false;
  }
}

async function pushToSheets({ silent = false } = {}) {
  saveLocalState();
  const ep = getActiveEndpoint();
  if (!ep) {
    config.pendingSync = true;
    saveConfig();
    setSyncStatus('offline', 'Tersimpan di Perangkat');
    return false;
  }
  if (syncInFlight) return false;

  try {
    syncInFlight = true;
    setSyncStatus('syncing', 'Menyimpan ke Sheets...');
    const payload = {
      action: 'syncState',
      pin: config.gasPin || '',
      transactions: state.transactions,
      installments: state.installments,
      goals: state.goals
    };
    // Content-Type: text/plain avoids CORS preflight on Google Apps Script Web Apps
    const res = await fetch(ep.url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!data || !data.ok) {
      throw new Error((data && data.error) || 'Gagal menulis ke Google Sheets');
    }
    updateSheetMetaFromResponse(data);
    config.pendingSync = false;
    saveConfig();
    renderSheetConnectionMeta();
    const sheetLabel = config.spreadsheetTitle ? `Sheets Live • ${config.spreadsheetTitle}` : 'Sheets Live • Tersinkron';
    setSyncStatus('live', sheetLabel);
    if (!silent) showToast(`✓ Berhasil disinkronkan ke Google Sheets${config.spreadsheetTitle ? ` "${config.spreadsheetTitle}"` : ''}!`);
    return true;
  } catch (err) {
    config.pendingSync = true;
    saveConfig();
    setSyncStatus('error', 'Antrean Offline (Akan Sync)');
    if (!silent) showToast(`⚠️ Disimpan lokal (${err.message || 'Menunggu koneksi'})`);
    return false;
  } finally {
    syncInFlight = false;
  }
}

/* ==========================================================================
   COMPUTED FINANCIAL ANALYTICS
   ========================================================================== */

function getAvailableMonths() {
  const set = new Set([getTodayStr().slice(0, 7), '2026-12', '2026-11']);
  state.transactions.forEach(t => {
    const ym = (t.month || String(t.date || '').slice(0, 7));
    if (/^\d{4}-\d{2}$/.test(ym)) set.add(ym);
  });
  return Array.from(set).sort((a, b) => b.localeCompare(a));
}

function getMonthTransactions(ym = currentMonth) {
  return state.transactions
    .filter(t => (t.month || String(t.date || '').slice(0, 7)) === ym)
    .sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.id).localeCompare(String(a.id)));
}

function computeGoalBalances() {
  // Attribute linked transactions to their exact goal, and unlinked transactions to primary goal of same type
  const balances = {};
  state.goals.forEach(g => {
    balances[g.id] = Number(g.initialBalance) || 0;
  });

  state.transactions.forEach(t => {
    if (!['emergency', 'investment', 'saving'].includes(t.type)) return;
    const amt = Number(t.amount) || 0;
    if (t.refId && Object.prototype.hasOwnProperty.call(balances, t.refId)) {
      balances[t.refId] += amt;
    } else {
      const primary = state.goals.find(g => g.type === t.type);
      if (primary) balances[primary.id] += amt;
    }
  });

  const sumType = (type) => {
    const goalInit = state.goals.filter(g => g.type === type).reduce((s, g) => s + (Number(g.initialBalance) || 0), 0);
    const txAdd = state.transactions.filter(t => t.type === type).reduce((s, t) => s + (Number(t.amount) || 0), 0);
    return goalInit + txAdd;
  };

  return {
    byGoalId: balances,
    emergencyTotal: sumType('emergency'),
    investmentTotal: sumType('investment'),
    savingTotal: sumType('saving')
  };
}

function computeMonthMetrics(ym = currentMonth) {
  const txs = getMonthTransactions(ym);
  const sum = (type) => txs.filter(t => t.type === type).reduce((s, t) => s + (Number(t.amount) || 0), 0);

  const income = sum('income');
  const expense = sum('expense');
  const installment = sum('installment');
  const emergency = sum('emergency');
  const investment = sum('investment');
  const saving = sum('saving');

  const outLivingAndDebt = expense + installment;
  const futureAlloc = emergency + investment + saving;
  const netBalance = income - outLivingAndDebt - futureAlloc;

  // Active installments obligation
  const activeInstallments = state.installments.filter(i => i.paidTenor < i.totalTenor || (i.paidMonths || []).includes(ym));
  const monthlyDebtCommitment = state.installments
    .filter(i => i.paidTenor < i.totalTenor)
    .reduce((s, i) => s + (Number(i.monthlyAmount) || 0), 0);

  const effectiveDebtMonth = Math.max(installment, monthlyDebtCommitment);
  const savingRate = income > 0 ? Math.round((futureAlloc / income) * 100) : 0;
  const debtRatio = income > 0 ? Math.round((effectiveDebtMonth / income) * 100) : 0;
  const paidDebtRatio = income > 0 ? Math.round((installment / income) * 100) : 0;

  // Health Score (0..100)
  let score = 50;
  if (income > 0) {
    // + up to 25 pts for future allocation >= 20%
    score += Math.min(25, Math.round((savingRate / 25) * 25));
    // + up to 15 pts for debt ratio <= 30%
    if (debtRatio <= 20) score += 15;
    else if (debtRatio <= 30) score += 9;
    else score -= Math.min(20, debtRatio - 30);
    // + 10 pts for positive cashflow
    if (netBalance >= 0) score += 10;
    else score -= 15;
  }
  score = Math.max(10, Math.min(100, score));

  return {
    txs,
    income,
    expense,
    installment,
    emergency,
    investment,
    saving,
    outLivingAndDebt,
    futureAlloc,
    netBalance,
    activeInstallments,
    monthlyDebtCommitment,
    savingRate,
    debtRatio,
    paidDebtRatio,
    score
  };
}

function isInstallmentPaidInMonth(inst, ym = currentMonth) {
  return Array.isArray(inst.paidMonths) && inst.paidMonths.includes(ym);
}

/* ==========================================================================
   RENDERING ENGINE
   ========================================================================== */

function renderMonthSelectors() {
  const months = getAvailableMonths();
  const desktopHtml = months
    .map(m => `<option value="${esc(m)}" ${m === currentMonth ? 'selected' : ''}>${esc(formatMonthLong(m))}</option>`)
    .join('');
  const mobileHtml = months
    .map(m => `<option value="${esc(m)}" ${m === currentMonth ? 'selected' : ''}>${esc(formatMonthShort(m))}</option>`)
    .join('');

  const dSel = document.getElementById('desktopMonthSelect');
  const mSel = document.getElementById('mobileMonthSelect');
  if (dSel) dSel.innerHTML = desktopHtml;
  if (mSel) mSel.innerHTML = mobileHtml;

  const badgeM = document.getElementById('navBadgeMonth');
  if (badgeM) badgeM.textContent = formatMonthShort(currentMonth);
}

function updateHeaderForView() {
  const eyebrow = document.getElementById('pageEyebrow');
  const heading = document.getElementById('pageHeading');
  const mLong = formatMonthLong(currentMonth);

  const titles = {
    cockpit:      ['LAPORAN KEUANGAN BULANAN', `Cockpit ${mLong}`],
    installments: ['FITUR KHUSUS KEWAJIBAN & TENOR', `Manajemen Cicilan (${mLong})`],
    transactions: ['CATATAN HARIAN & FILTER', `Buku Transaksi ${mLong}`],
    goals:        ['ASET & CADANGAN PRIBADI', 'Dana Ketenangan, Investasi & Tabungan'],
    settings:     ['SINKRONISASI CLOUD & PERANGKAT', 'Database Google Sheets & Aplikasi PWA']
  };
  const [ey, hd] = titles[activeView] || titles.cockpit;
  if (eyebrow) eyebrow.textContent = ey;
  if (heading) heading.textContent = hd;
}

function renderSidebarAndBadges(metrics, goalData) {
  // Installments badge: paid / active due this month
  const dueList = state.installments.filter(i => i.paidTenor < i.totalTenor || isInstallmentPaidInMonth(i, currentMonth));
  const paidThisMonth = dueList.filter(i => isInstallmentPaidInMonth(i, currentMonth)).length;
  const instBadge = document.getElementById('navBadgeInstallments');
  if (instBadge) {
    instBadge.textContent = `${paidThisMonth}/${dueList.length} Lunas`;
    instBadge.className = paidThisMonth === dueList.length && dueList.length > 0
      ? 'nav-badge num'
      : 'nav-badge warn num';
  }

  const txBadge = document.getElementById('navBadgeTxCount');
  if (txBadge) txBadge.textContent = String(metrics.txs.length);

  const totalTarget = state.goals.reduce((s, g) => s + (Number(g.targetAmount) || 0), 0);
  const totalSaved = goalData.emergencyTotal + goalData.investmentTotal + goalData.savingTotal;
  const goalsPct = totalTarget > 0 ? Math.min(100, Math.round((totalSaved / totalTarget) * 100)) : 0;
  const goalsBadge = document.getElementById('navBadgeGoalsPct');
  if (goalsBadge) goalsBadge.textContent = `${goalsPct}%`;

  // Health Score card
  const scoreEl = document.getElementById('railHealthScore');
  const barEl = document.getElementById('railHealthBar');
  const descEl = document.getElementById('railHealthDesc');
  if (scoreEl) scoreEl.textContent = `${metrics.score} / 100`;
  if (barEl) {
    barEl.style.width = `${metrics.score}%`;
    barEl.style.background = metrics.score >= 75 ? 'var(--emerald)' : metrics.score >= 55 ? 'var(--amber)' : 'var(--coral)';
  }
  if (descEl) {
    if (metrics.income === 0) {
      descEl.textContent = 'Belum ada catatan pemasukan di bulan ini. Tambahkan pemasukan untuk analisis rasio otomatis.';
    } else {
      descEl.innerHTML = `Alokasi aset masa depan <strong>${metrics.savingRate}%</strong> (target ≥20%) &amp; rasio beban cicilan <strong>${metrics.debtRatio}%</strong> (aman ≤30%).`;
    }
  }
}

function renderBurnRateSvg(metrics) {
  const box = document.getElementById('burnRateChartBox');
  const badge = document.getElementById('burnRateStatusBadge');
  if (!box) return;

  const totalDays = daysInMonth(currentMonth);
  const todayStr = getTodayStr();
  const isCurrentRealMonth = todayStr.slice(0, 7) === currentMonth;
  const maxPlotDay = isCurrentRealMonth
    ? Math.min(totalDays, Math.max(1, Number(todayStr.slice(8, 10))))
    : totalDays;

  // Daily cumulative spending (expense + installment)
  const dailySpend = new Array(totalDays + 1).fill(0);
  metrics.txs.forEach(t => {
    if (t.type === 'expense' || t.type === 'installment') {
      const d = Math.max(1, Math.min(totalDays, Number(String(t.date).slice(8, 10)) || 1));
      dailySpend[d] += Number(t.amount) || 0;
    }
  });

  // Ensure plot extends at least to latest transaction day in that month
  let latestTxDay = 1;
  for (let d = totalDays; d >= 1; d--) {
    if (dailySpend[d] > 0) { latestTxDay = d; break; }
  }
  const activeDay = isCurrentRealMonth ? Math.max(maxPlotDay, latestTxDay) : totalDays;

  const cum = [0];
  for (let d = 1; d <= totalDays; d++) cum[d] = cum[d - 1] + dailySpend[d];

  // Safe spend ceiling = Income - Future Allocations (or fallback to max spend * 1.2)
  const spendCeiling = metrics.income > 0
    ? Math.max(1, metrics.income - metrics.futureAlloc)
    : Math.max(1, cum[totalDays] * 1.25 || 5000000);

  const yMax = Math.max(spendCeiling, cum[activeDay], 1000000) * 1.08;
  const W = 520, H = 165, padL = 12, padR = 16, padT = 18, padB = 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const xOf = (d) => padL + ((d - 1) / Math.max(1, totalDays - 1)) * plotW;
  const yOf = (v) => padT + plotH - Math.min(1, Math.max(0, v / yMax)) * plotH;

  let pathD = '';
  for (let d = 1; d <= activeDay; d++) {
    const x = xOf(d).toFixed(1);
    const y = yOf(cum[d]).toFixed(1);
    pathD += (d === 1 ? `M${x},${y}` : ` L${x},${y}`);
  }

  const areaD = `${pathD} L${xOf(activeDay).toFixed(1)},${(padT + plotH).toFixed(1)} L${xOf(1).toFixed(1)},${(padT + plotH).toFixed(1)} Z`;

  const idealToday = (spendCeiling / totalDays) * activeDay;
  const diff = idealToday - cum[activeDay];
  const isOver = cum[activeDay] > spendCeiling;
  const lineColor = isOver ? 'var(--coral)' : diff >= 0 ? 'var(--emerald)' : 'var(--amber)';

  if (badge) {
    if (metrics.income === 0 && cum[activeDay] === 0) {
      badge.className = 'badge badge-neutral';
      badge.textContent = 'Belum Ada Data';
    } else if (isOver) {
      badge.className = 'badge badge-coral';
      badge.textContent = 'Melewati Plafon';
    } else if (diff >= 0) {
      badge.className = 'badge badge-emerald';
      badge.textContent = `Hemat ${rpShort(diff)}`;
    } else {
      badge.className = 'badge badge-amber';
      badge.textContent = `Laju Cepat (${rpShort(Math.abs(diff))})`;
    }
  }

  const endX = xOf(activeDay).toFixed(1);
  const endY = yOf(cum[activeDay]).toFixed(1);
  const ceilYStart = yOf(spendCeiling / totalDays).toFixed(1);
  const ceilYEnd = yOf(spendCeiling).toFixed(1);

  box.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" style="width:100%; height:auto; display:block; overflow:visible;">
      <defs>
        <linearGradient id="burnAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${lineColor}" stop-opacity="0.26"/>
          <stop offset="100%" stop-color="${lineColor}" stop-opacity="0.0"/>
        </linearGradient>
      </defs>
      <!-- Baseline -->
      <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="var(--border-subtle)" stroke-width="1"/>
      <!-- Ideal Ceiling Pace Line -->
      <line x1="${xOf(1).toFixed(1)}" y1="${ceilYStart}" x2="${xOf(totalDays).toFixed(1)}" y2="${ceilYEnd}"
            stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="5 5" opacity="0.65"/>
      <text x="${W - padR}" y="${Math.max(12, Number(ceilYEnd) - 5)}" text-anchor="end" fill="var(--text-muted)" font-size="11">
        Plafon Aman ${rpShort(spendCeiling)}
      </text>
      <!-- Actual Area & Line -->
      <path d="${areaD}" fill="url(#burnAreaGrad)"/>
      <path d="${pathD}" fill="none" stroke="${lineColor}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="${endX}" cy="${endY}" r="4.8" fill="${lineColor}"/>
      <text x="${Math.min(W - 95, Math.max(padL, Number(endX) - 20))}" y="${Math.max(13, Number(endY) - 9)}"
            fill="var(--text-primary)" font-size="11.5" font-weight="700">
        ${rpShort(cum[activeDay])}
      </text>
      <!-- X Axis Labels -->
      <text x="${padL}" y="${H - 5}" fill="var(--text-muted)" font-size="11">Tgl 1</text>
      <text x="${xOf(Math.round(totalDays / 2)).toFixed(1)}" y="${H - 5}" text-anchor="middle" fill="var(--text-muted)" font-size="11">Tgl ${Math.round(totalDays / 2)}</text>
      <text x="${W - padR}" y="${H - 5}" text-anchor="end" fill="var(--text-muted)" font-size="11">Tgl ${totalDays}</text>
    </svg>
  `;
}

function renderFiveBucketRing(metrics) {
  const box = document.getElementById('fiveBucketRingBox');
  if (!box) return;

  const base = metrics.income > 0
    ? metrics.income
    : Math.max(1, metrics.outLivingAndDebt + metrics.futureAlloc);

  const segments = [
    { label: 'Biaya Hidup',     val: metrics.expense,     color: 'var(--coral)' },
    { label: 'Cicilan',         val: metrics.installment, color: 'var(--amber)' },
    { label: 'Investasi',       val: metrics.investment,  color: 'var(--emerald)' },
    { label: 'Dana Ketenangan', val: metrics.emergency,   color: 'var(--cyan)' },
    { label: 'Tabungan',        val: metrics.saving,      color: 'var(--sky)' }
  ];

  // SVG Donut with r = 15.9155 (circumference = 100)
  let offset = 25;
  const circles = segments.map(seg => {
    const pctRaw = Math.max(0, Math.min(100, (seg.val / base) * 100));
    if (pctRaw <= 0.2) return '';
    const dash = `${pctRaw.toFixed(2)} ${(100 - pctRaw).toFixed(2)}`;
    const c = `<circle cx="21" cy="21" r="15.9155" fill="transparent" stroke="${seg.color}" stroke-width="5.2" stroke-dasharray="${dash}" stroke-dashoffset="${offset.toFixed(2)}"></circle>`;
    offset -= pctRaw;
    return c;
  }).join('');

  const usedPct = Math.min(100, Math.round(((metrics.outLivingAndDebt + metrics.futureAlloc) / base) * 100));

  box.innerHTML = `
    <div style="position:relative; width:112px; height:112px; flex-shrink:0;">
      <svg viewBox="0 0 42 42" style="width:112px; height:112px; display:block;">
        <circle cx="21" cy="21" r="15.9155" fill="transparent" stroke="var(--bg-elevated)" stroke-width="5.2"></circle>
        ${circles}
      </svg>
      <div style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; pointer-events:none;">
        <span class="num" style="font-size:0.96rem; font-weight:800;">${usedPct}%</span>
        <span style="font-size:0.66rem; color:var(--text-muted);">Teralokasi</span>
      </div>
    </div>
    <div class="ring-legend">
      ${segments.map(seg => {
        const pct = metrics.income > 0 ? Math.round((seg.val / metrics.income) * 100) : 0;
        return `
          <div class="legend-row">
            <span style="color:var(--text-secondary); white-space:nowrap;">
              <span class="legend-dot" style="background:${seg.color};"></span>${esc(seg.label)}
            </span>
            <span class="num" style="font-weight:700; white-space:nowrap;">${esc(rpShort(seg.val))} <span style="color:var(--text-muted); font-weight:500;">(${pct}%)</span></span>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderCockpit(metrics, goalData) {
  const incomeCount = metrics.txs.filter(t => t.type === 'income').length;
  document.getElementById('kpiIncomeCount').textContent = `${incomeCount} masuk`;
  document.getElementById('kpiIncomeVal').textContent = rp(metrics.income);

  const outPct = metrics.income > 0 ? Math.round((metrics.outLivingAndDebt / metrics.income) * 100) : 0;
  document.getElementById('kpiOutPct').textContent = `${outPct}%`;
  document.getElementById('kpiOutVal').textContent = rp(metrics.outLivingAndDebt);
  document.getElementById('kpiOutFoot').textContent = `Hidup ${rpShort(metrics.expense)} • Cicilan ${rpShort(metrics.installment)}`;

  document.getElementById('kpiFuturePct').textContent = `${metrics.savingRate}%`;
  document.getElementById('kpiFutureVal').textContent = rp(metrics.futureAlloc);

  const balEl = document.getElementById('kpiBalanceVal');
  balEl.textContent = rp(metrics.netBalance);
  balEl.style.color = metrics.netBalance >= 0 ? 'var(--text-primary)' : 'var(--coral)';

  const totalDays = daysInMonth(currentMonth);
  const todayStr = getTodayStr();
  const remDays = todayStr.slice(0, 7) === currentMonth
    ? Math.max(1, totalDays - Number(todayStr.slice(8, 10)) + 1)
    : totalDays;
  const dailySafe = metrics.netBalance > 0 ? Math.floor(metrics.netBalance / remDays) : 0;
  const safeBadge = document.getElementById('kpiDailySafeBadge');
  safeBadge.className = metrics.netBalance >= 0 ? 'badge badge-emerald' : 'badge badge-coral';
  safeBadge.textContent = metrics.netBalance >= 0 ? 'Surplus' : 'Defisit';
  document.getElementById('kpiBalanceFoot').textContent = metrics.netBalance > 0
    ? `≈ ${rpShort(dailySafe)} / hari sisa bulan ini`
    : 'Pengeluaran melebihi pemasukan bulan ini';

  renderBurnRateSvg(metrics);
  renderFiveBucketRing(metrics);

  // 4 Mini Trackers Strip (Ketenangan, Investasi, Tabungan, Cicilan)
  const emgTarget = state.goals.filter(g => g.type === 'emergency').reduce((s, g) => s + (Number(g.targetAmount) || 0), 0) || 36000000;
  const invTarget = state.goals.filter(g => g.type === 'investment').reduce((s, g) => s + (Number(g.targetAmount) || 0), 0) || 50000000;
  const savTarget = state.goals.filter(g => g.type === 'saving').reduce((s, g) => s + (Number(g.targetAmount) || 0), 0) || 15000000;

  const emgPct = Math.min(100, Math.round((goalData.emergencyTotal / emgTarget) * 100));
  const invPct = Math.min(100, Math.round((goalData.investmentTotal / invTarget) * 100));
  const savPct = Math.min(100, Math.round((goalData.savingTotal / savTarget) * 100));

  const monthlyEssential = Math.max(1000000, metrics.outLivingAndDebt || 5500000);
  const runwayMonths = (goalData.emergencyTotal / monthlyEssential).toFixed(1);

  const dueInst = state.installments.filter(i => i.paidTenor < i.totalTenor || isInstallmentPaidInMonth(i, currentMonth));
  const paidInstCount = dueInst.filter(i => isInstallmentPaidInMonth(i, currentMonth)).length;
  const instPct = dueInst.length > 0 ? Math.round((paidInstCount / dueInst.length) * 100) : 100;

  document.getElementById('cockpitMiniTrackers').innerHTML = `
    <div class="mini-tracker" style="cursor:pointer;" data-goto="goals">
      <div style="display:flex; justify-content:space-between; font-size:0.77rem;">
        <span style="color:var(--text-secondary); font-weight:600;">🛡️ Dana Ketenangan</span>
        <span class="num" style="color:var(--cyan); font-weight:700;">${emgPct}%</span>
      </div>
      <div class="num" style="font-size:1.05rem; font-weight:800;">${esc(rp(goalData.emergencyTotal))}</div>
      <div class="progress-track"><div class="progress-fill" style="width:${emgPct}%; background:var(--cyan);"></div></div>
      <div style="font-size:0.73rem; color:var(--text-muted);">Cukup untuk <strong>${runwayMonths}x</strong> pengeluaran bulanan</div>
    </div>

    <div class="mini-tracker" style="cursor:pointer;" data-goto="goals">
      <div style="display:flex; justify-content:space-between; font-size:0.77rem;">
        <span style="color:var(--text-secondary); font-weight:600;">📈 Portofolio Investasi</span>
        <span class="num" style="color:var(--emerald); font-weight:700;">+${esc(rpShort(metrics.investment))}</span>
      </div>
      <div class="num" style="font-size:1.05rem; font-weight:800;">${esc(rp(goalData.investmentTotal))}</div>
      <div class="progress-track"><div class="progress-fill" style="width:${invPct}%; background:var(--emerald);"></div></div>
      <div style="font-size:0.73rem; color:var(--text-muted);">${invPct}% dari target ${esc(rpShort(invTarget))}</div>
    </div>

    <div class="mini-tracker" style="cursor:pointer;" data-goto="goals">
      <div style="display:flex; justify-content:space-between; font-size:0.77rem;">
        <span style="color:var(--text-secondary); font-weight:600;">🎯 Tabungan Tujuan</span>
        <span class="num" style="color:var(--sky); font-weight:700;">${savPct}%</span>
      </div>
      <div class="num" style="font-size:1.05rem; font-weight:800;">${esc(rp(goalData.savingTotal))}</div>
      <div class="progress-track"><div class="progress-fill" style="width:${savPct}%; background:var(--sky);"></div></div>
      <div style="font-size:0.73rem; color:var(--text-muted);">Bulan ini +${esc(rpShort(metrics.saving))}</div>
    </div>

    <div class="mini-tracker" style="cursor:pointer;" data-goto="installments">
      <div style="display:flex; justify-content:space-between; font-size:0.77rem;">
        <span style="color:var(--text-secondary); font-weight:600;">🗓️ Tracker Cicilan</span>
        <span class="num" style="color:var(--amber); font-weight:700;">${paidInstCount}/${dueInst.length} Lunas</span>
      </div>
      <div class="num" style="font-size:1.05rem; font-weight:800;">${esc(rp(metrics.monthlyDebtCommitment))}<span style="font-size:0.72rem; font-weight:500; color:var(--text-muted);">/bln</span></div>
      <div class="progress-track"><div class="progress-fill" style="width:${instPct}%; background:var(--amber);"></div></div>
      <div style="font-size:0.73rem; color:var(--text-muted);">Klik untuk bayar &amp; kelola tenor →</div>
    </div>
  `;

  document.querySelectorAll('#cockpitMiniTrackers [data-goto]').forEach(el => {
    el.addEventListener('click', () => switchView(el.dataset.goto));
  });

  // Cockpit Installment Preview
  const instPreviewBox = document.getElementById('cockpitInstallmentPreview');
  if (dueInst.length === 0) {
    instPreviewBox.innerHTML = `<div style="padding:1rem 0; font-size:0.8rem; color:var(--text-muted); text-align:center;">Tidak ada kontrak cicilan aktif. Klik <strong>+ Cicilan</strong> untuk mencatat cicilan baru.</div>`;
  } else {
    const sorted = [...dueInst].sort((a, b) => {
      const pa = isInstallmentPaidInMonth(a, currentMonth) ? 1 : 0;
      const pb = isInstallmentPaidInMonth(b, currentMonth) ? 1 : 0;
      return pa - pb || (a.dueDay - b.dueDay);
    });
    instPreviewBox.innerHTML = sorted.slice(0, 4).map(inst => {
      const paid = isInstallmentPaidInMonth(inst, currentMonth);
      return `
        <div class="tx-row-item">
          <div style="min-width:0;">
            <div style="font-size:0.84rem; font-weight:700; display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap;">
              <span>${esc(inst.name)}</span>
              <span class="badge ${paid ? 'badge-emerald' : 'badge-amber'}">${paid ? 'Lunas Bln Ini ✓' : `Jatuh Tempo Tgl ${inst.dueDay}`}</span>
            </div>
            <div class="num" style="font-size:0.75rem; color:var(--text-secondary); margin-top:0.12rem;">
              ${esc(rp(inst.monthlyAmount))}/bln • Tenor ${inst.paidTenor}/${inst.totalTenor}
            </div>
          </div>
          <div>
            ${paid
              ? `<span style="font-size:0.76rem; color:var(--emerald); font-weight:700;">Tercatat</span>`
              : `<button type="button" class="btn btn-primary btn-sm" data-pay-inst="${esc(inst.id)}">Bayar</button>`}
          </div>
        </div>
      `;
    }).join('');
    instPreviewBox.querySelectorAll('[data-pay-inst]').forEach(btn => {
      btn.addEventListener('click', () => payInstallmentForMonth(btn.dataset.payInst));
    });
  }

  // Recent Transactions Preview
  const recentBox = document.getElementById('cockpitRecentTxList');
  const recent = metrics.txs.slice(0, 5);
  if (recent.length === 0) {
    recentBox.innerHTML = `<div style="padding:1rem 0; font-size:0.8rem; color:var(--text-muted); text-align:center;">Belum ada transaksi pada ${esc(formatMonthLong(currentMonth))}.</div>`;
  } else {
    recentBox.innerHTML = recent.map(t => {
      const info = TYPE_INFO[t.type] || TYPE_INFO.expense;
      return `
        <div class="tx-row-item">
          <div style="min-width:0;">
            <div style="font-size:0.84rem; font-weight:700; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${esc(t.category)}</div>
            <div style="font-size:0.74rem; color:var(--text-secondary); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
              <span class="num">${esc(t.date)}</span> • ${esc(info.label)} • ${esc(t.wallet || 'Rekening')}
            </div>
          </div>
          <div class="num" style="font-size:0.86rem; font-weight:700; color:${info.color}; white-space:nowrap;">
            ${info.sign}${esc(rp(t.amount))}
          </div>
        </div>
      `;
    }).join('');
  }
}

/* ==========================================================================
   DEDICATED INSTALLMENT SUITE (MANAJEMEN CICILAN)
   ========================================================================== */

function getDueStatusBadge(inst) {
  const paidThisMonth = isInstallmentPaidInMonth(inst, currentMonth);
  if (inst.paidTenor >= inst.totalTenor) {
    return { cls: 'badge-emerald', text: 'Kontrak Lunas 100% 🎉' };
  }
  if (paidThisMonth) {
    return { cls: 'badge-emerald', text: `Lunas ${formatMonthShort(currentMonth)} ✓` };
  }
  const todayStr = getTodayStr();
  const todayYM = todayStr.slice(0, 7);
  const todayDay = Number(todayStr.slice(8, 10));
  if (currentMonth < todayYM || (currentMonth === todayYM && todayDay > inst.dueDay)) {
    return { cls: 'badge-coral', text: `Lewat Jatuh Tempo (Tgl ${inst.dueDay})` };
  }
  if (currentMonth === todayYM && (inst.dueDay - todayDay) <= 7) {
    const diff = inst.dueDay - todayDay;
    return { cls: 'badge-amber', text: diff === 0 ? 'Jatuh Tempo Hari Ini!' : `Jatuh Tempo H-${diff} (Tgl ${inst.dueDay})` };
  }
  return { cls: 'badge-neutral', text: `Jatuh Tempo Tgl ${inst.dueDay}` };
}

function buildTenorSegmentsHtml(paidTenor, totalTenor, paidThisMonth) {
  const maxBoxes = 24;
  const boxes = Math.min(maxBoxes, Math.max(1, totalTenor));
  let html = '';
  for (let i = 0; i < boxes; i++) {
    const threshold = ((i + 1) / boxes) * totalTenor;
    const prevThreshold = (i / boxes) * totalTenor;
    let cls = 'tenor-seg';
    if (paidTenor >= Math.ceil(threshold) || (totalTenor <= maxBoxes && i < paidTenor)) {
      cls += ' done';
    } else if (!paidThisMonth && paidTenor >= Math.floor(prevThreshold) && (totalTenor <= maxBoxes ? i === paidTenor : paidTenor < threshold)) {
      cls += ' next';
    }
    html += `<span class="${cls}"></span>`;
  }
  return `<div class="tenor-segments" aria-label="Progres Tenor ${paidTenor} dari ${totalTenor} bulan">${html}</div>`;
}

function renderInstallmentsView(metrics) {
  const all = state.installments;
  const activeContracts = all.filter(i => i.paidTenor < i.totalTenor);
  const monthlyActiveSum = activeContracts.reduce((s, i) => s + (Number(i.monthlyAmount) || 0), 0);

  const paidInMonthSum = all
    .filter(i => isInstallmentPaidInMonth(i, currentMonth))
    .reduce((s, i) => s + (Number(i.monthlyAmount) || 0), 0);

  const unpaidInMonthSum = all
    .filter(i => i.paidTenor < i.totalTenor && !isInstallmentPaidInMonth(i, currentMonth))
    .reduce((s, i) => s + (Number(i.monthlyAmount) || 0), 0);

  const totalRemainingRupiah = activeContracts.reduce(
    (s, i) => s + (Math.max(0, i.totalTenor - i.paidTenor) * (Number(i.monthlyAmount) || 0)),
    0
  );
  const totalContractValue = all.reduce(
    (s, i) => s + ((Number(i.totalTenor) || 1) * (Number(i.monthlyAmount) || 0)),
    0
  );
  const totalPaidValue = Math.max(0, totalContractValue - totalRemainingRupiah);
  const overallPaidPct = totalContractValue > 0 ? Math.round((totalPaidValue / totalContractValue) * 100) : 100;

  const maxMonthsLeft = activeContracts.reduce((m, i) => Math.max(m, Math.max(0, i.totalTenor - i.paidTenor)), 0);
  const debtFreeYM = maxMonthsLeft > 0 ? addMonthsToYM(currentMonth, maxMonthsLeft) : null;

  document.getElementById('instActiveCountBadge').textContent = `${activeContracts.length} aktif`;
  document.getElementById('instMonthlyTotalVal').textContent = rp(monthlyActiveSum + (paidInMonthSum > 0 && activeContracts.length === 0 ? paidInMonthSum : 0));
  document.getElementById('instMonthlySubFoot').textContent = `Terbayar ${rpShort(paidInMonthSum)} • Sisa bln ini ${rpShort(unpaidInMonthSum)}`;

  const dti = metrics.debtRatio;
  document.getElementById('instDtiPctVal').textContent = `${dti}%`;
  const dtiBadge = document.getElementById('instDtiStatusBadge');
  if (dti <= 20) { dtiBadge.className = 'badge badge-emerald'; dtiBadge.textContent = 'Sangat Sehat'; }
  else if (dti <= 30) { dtiBadge.className = 'badge badge-amber'; dtiBadge.textContent = 'Batas Aman'; }
  else { dtiBadge.className = 'badge badge-coral'; dtiBadge.textContent = 'Di Atas 30%!'; }

  document.getElementById('instOverallPaidPct').textContent = `${overallPaidPct}% selesai`;
  document.getElementById('instRemainingTotalVal').textContent = rp(totalRemainingRupiah);
  document.getElementById('instRemainingSubFoot').textContent = `Sudah terlunasi ${rpShort(totalPaidValue)} dari total kontrak`;

  document.getElementById('instDebtFreeDateVal').textContent = debtFreeYM ? formatMonthLong(debtFreeYM) : 'Bebas Cicilan 🎉';
  document.getElementById('instDebtFreeSubFoot').textContent = maxMonthsLeft > 0
    ? `${maxMonthsLeft} bulan tersisa hingga lunas semua`
    : 'Seluruh kontrak cicilan sudah lunas!';

  // Filter contracts
  const statusFilter = document.getElementById('instFilterStatus').value;
  const catFilter = document.getElementById('instFilterCategory').value;

  let filtered = [...all];
  if (statusFilter === 'unpaid') {
    filtered = filtered.filter(i => i.paidTenor < i.totalTenor && !isInstallmentPaidInMonth(i, currentMonth));
  } else if (statusFilter === 'paid') {
    filtered = filtered.filter(i => isInstallmentPaidInMonth(i, currentMonth));
  } else if (statusFilter === 'completed') {
    filtered = filtered.filter(i => i.paidTenor >= i.totalTenor);
  }
  if (catFilter !== 'all') {
    filtered = filtered.filter(i => i.category === catFilter);
  }

  // Sort: unpaid active by dueDay first, then paid this month, then completed
  filtered.sort((a, b) => {
    const rank = (x) => x.paidTenor >= x.totalTenor ? 2 : isInstallmentPaidInMonth(x, currentMonth) ? 1 : 0;
    return rank(a) - rank(b) || (a.dueDay - b.dueDay);
  });

  const listBox = document.getElementById('installmentCardsContainer');
  if (filtered.length === 0) {
    listBox.innerHTML = `
      <div class="card" style="text-align:center; padding:2.2rem 1rem;">
        <div style="font-size:0.95rem; font-weight:700;">Tidak ada cicilan pada filter ini</div>
        <p style="font-size:0.8rem; color:var(--text-secondary); margin:0.35rem 0 1rem;">
          Tambahkan kontrak cicilan seperti KPR, motor, laptop, kartu kredit, atau paylater untuk dipantau otomatis setiap bulan.
        </p>
        <button type="button" class="btn btn-primary" id="emptyAddInstBtn">+ Catat Cicilan Pertama</button>
      </div>
    `;
    const emptyBtn = document.getElementById('emptyAddInstBtn');
    if (emptyBtn) emptyBtn.addEventListener('click', () => openInstModal());
  } else {
    listBox.innerHTML = filtered.map(inst => {
      const paidThisMonth = isInstallmentPaidInMonth(inst, currentMonth);
      const dueBadge = getDueStatusBadge(inst);
      const remMonths = Math.max(0, inst.totalTenor - inst.paidTenor);
      const remRupiah = remMonths * (Number(inst.monthlyAmount) || 0);
      const pct = Math.min(100, Math.round((inst.paidTenor / inst.totalTenor) * 100));
      const estFinish = remMonths > 0
        ? formatMonthShort(addMonthsToYM(currentMonth, paidThisMonth ? remMonths : Math.max(0, remMonths - 1)))
        : 'Selesai';

      return `
        <article class="inst-card ${paidThisMonth ? 'paid-month' : ''}">
          <div class="inst-top">
            <div class="inst-title-group">
              <div class="inst-title-row">
                <h3 class="inst-name">${esc(inst.name)}</h3>
                <span class="badge badge-neutral">${esc(inst.category)}</span>
                <span class="badge ${dueBadge.cls}">${esc(dueBadge.text)}</span>
              </div>
              <div class="inst-meta">
                ${inst.provider ? `<strong>${esc(inst.provider)}</strong> • ` : ''}Dompet: ${esc(inst.defaultWallet || 'BCA Utama')}
                ${inst.note ? ` • <em>${esc(inst.note)}</em>` : ''}
              </div>
            </div>

            <div class="num" style="text-align:right;">
              <div style="font-size:1.12rem; font-weight:800;">${esc(rp(inst.monthlyAmount))}<span style="font-size:0.74rem; font-weight:500; color:var(--text-muted);"> / bln</span></div>
              <div style="font-size:0.74rem; color:var(--text-secondary);">Progres ${pct}%</div>
            </div>
          </div>

          ${buildTenorSegmentsHtml(inst.paidTenor, inst.totalTenor, paidThisMonth)}

          <div class="inst-metrics">
            <div>
              <div class="inst-metric-label">Tenor Berjalan</div>
              <div class="inst-metric-val num">${inst.paidTenor} / ${inst.totalTenor} bln</div>
            </div>
            <div>
              <div class="inst-metric-label">Sisa Angsuran</div>
              <div class="inst-metric-val num">${remMonths}x bayar</div>
            </div>
            <div>
              <div class="inst-metric-label">Sisa Kewajiban</div>
              <div class="inst-metric-val num" style="color:${remRupiah > 0 ? 'var(--amber)' : 'var(--emerald)'};">${esc(rp(remRupiah))}</div>
            </div>
            <div>
              <div class="inst-metric-label">Estimasi Lunas</div>
              <div class="inst-metric-val">${esc(estFinish)}</div>
            </div>
          </div>

          <div class="inst-actions">
            <div class="inst-btn-row">
              ${paidThisMonth ? `
                <button type="button" class="btn btn-secondary btn-sm" data-unpay-inst="${esc(inst.id)}">
                  ↺ Batalkan Bayar ${esc(formatMonthShort(currentMonth))}
                </button>
              ` : inst.paidTenor < inst.totalTenor ? `
                <button type="button" class="btn btn-primary btn-sm" data-pay-inst="${esc(inst.id)}">
                  ✓ Bayar ${esc(formatMonthShort(currentMonth))} (${esc(rpShort(inst.monthlyAmount))})
                </button>
              ` : `
                <span class="badge badge-emerald">Seluruh Tenor Telah Lunas</span>
              `}

              ${inst.paidTenor < inst.totalTenor ? `
                <button type="button" class="btn btn-amber btn-sm" data-extra-inst="${esc(inst.id)}" title="Bayar 1 angsuran ekstra untuk mempercepat pelunasan">
                  ⚡ +1 Angsuran Dipercepat
                </button>
              ` : ''}
            </div>

            <div class="inst-btn-row">
              <button type="button" class="btn btn-secondary btn-sm" data-edit-inst="${esc(inst.id)}">Edit</button>
              <button type="button" class="btn btn-danger-ghost btn-sm" data-del-inst="${esc(inst.id)}">Hapus</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    listBox.querySelectorAll('[data-pay-inst]').forEach(b => b.addEventListener('click', () => payInstallmentForMonth(b.dataset.payInst)));
    listBox.querySelectorAll('[data-unpay-inst]').forEach(b => b.addEventListener('click', () => unpayInstallmentForMonth(b.dataset.unpayInst)));
    listBox.querySelectorAll('[data-extra-inst]').forEach(b => b.addEventListener('click', () => extraPayInstallment(b.dataset.extraInst)));
    listBox.querySelectorAll('[data-edit-inst]').forEach(b => b.addEventListener('click', () => openInstModal(b.dataset.editInst)));
    listBox.querySelectorAll('[data-del-inst]').forEach(b => b.addEventListener('click', () => deleteInstallment(b.dataset.delInst)));
  }

  // Advisor Box
  const advBox = document.getElementById('installmentAdvisorGrid');
  if (activeContracts.length === 0) {
    advBox.innerHTML = `
      <div class="advisor-box">
        <span class="badge badge-emerald" style="width:fit-content;">Bebas Hutang Konsumtif</span>
        <div style="font-size:0.86rem; font-weight:700;">Seluruh cicilanmu telah lunas!</div>
        <div style="font-size:0.77rem; color:var(--text-secondary);">Alihkan eks-anggaran cicilan langsung ke <strong>Investasi</strong> atau <strong>Dana Ketenangan</strong> agar aset tumbuh lebih cepat.</div>
      </div>
      <div class="advisor-box">
        <span class="badge badge-cyan" style="width:fit-content;">Aturan Aman Cicilan Baru</span>
        <div style="font-size:0.86rem; font-weight:700;">Jaga komitmen di bawah 30% pemasukan</div>
        <div style="font-size:0.77rem; color:var(--text-secondary);">Batas maksimal cicilan sehat untuk pemasukan bulan ini adalah <strong class="num">${esc(rp(metrics.income * 0.3))} / bulan</strong>.</div>
      </div>
    `;
  } else {
    const snowball = [...activeContracts].sort((a, b) => (a.totalTenor - a.paidTenor) - (b.totalTenor - b.paidTenor))[0];
    const cashRelief = [...activeContracts].sort((a, b) => b.monthlyAmount - a.monthlyAmount)[0];
    const sbRem = (snowball.totalTenor - snowball.paidTenor) * snowball.monthlyAmount;

    advBox.innerHTML = `
      <div class="advisor-box">
        <span class="badge badge-emerald" style="width:fit-content;">🎯 Strategi Quick-Win (Snowball)</span>
        <div style="font-size:0.87rem; font-weight:700;">Prioritaskan lunasi: ${esc(snowball.name)}</div>
        <div style="font-size:0.78rem; color:var(--text-secondary);">
          Tinggal <strong>${snowball.totalTenor - snowball.paidTenor}x bayar</strong> lagi (<span class="num">${esc(rp(sbRem))}</span>). Melunasi ini lebih cepat langsung menghilangkan 1 pos tagihan bulanan!
        </div>
      </div>

      <div class="advisor-box">
        <span class="badge badge-amber" style="width:fit-content;">💨 Strategi Longgarkan Cashflow</span>
        <div style="font-size:0.87rem; font-weight:700;">Beban bulanan terbesar: ${esc(cashRelief.name)}</div>
        <div style="font-size:0.78rem; color:var(--text-secondary);">
          Menyerap <strong class="num">${esc(rp(cashRelief.monthlyAmount))}/bln</strong>. Begitu kontrak ini selesai, ruang tabungan/investasimu bertambah drastis tiap bulan.
        </div>
      </div>
    `;
  }
}

/* ==========================================================================
   TRANSACTIONS LEDGER VIEW
   ========================================================================== */

function renderTransactionsView(metrics) {
  // Populate dynamic wallet filter options
  const walletSel = document.getElementById('txFilterWallet');
  const prevVal = walletSel.value || 'all';
  const wallets = Array.from(new Set(state.transactions.map(t => t.wallet).filter(Boolean))).sort();
  walletSel.innerHTML = `<option value="all">Semua Dompet/Rekening</option>` +
    wallets.map(w => `<option value="${esc(w)}" ${w === prevVal ? 'selected' : ''}>${esc(w)}</option>`).join('');

  const fType = document.getElementById('txFilterType').value;
  const fWallet = walletSel.value;
  const q = document.getElementById('txSearchInput').value.trim().toLowerCase();

  let list = [...metrics.txs];
  if (fType !== 'all') list = list.filter(t => t.type === fType);
  if (fWallet !== 'all') list = list.filter(t => t.wallet === fWallet);
  if (q) {
    list = list.filter(t => `${t.category} ${t.note} ${t.wallet}`.toLowerCase().includes(q));
  }

  const tbody = document.getElementById('txLedgerTableBody');
  if (list.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align:center; padding:2rem 1rem; color:var(--text-muted);">
          Tidak ada transaksi yang sesuai filter pada ${esc(formatMonthLong(currentMonth))}.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = list.map(t => {
    const info = TYPE_INFO[t.type] || TYPE_INFO.expense;
    return `
      <tr>
        <td class="num" style="white-space:nowrap; color:var(--text-secondary);">${esc(t.date)}</td>
        <td><span class="badge ${info.badge}">${esc(info.label)}</span></td>
        <td>
          <div style="font-weight:700;">${esc(t.category)}</div>
          ${t.note ? `<div style="font-size:0.75rem; color:var(--text-secondary);">${esc(t.note)}</div>` : ''}
        </td>
        <td style="white-space:nowrap; color:var(--text-secondary);">${esc(t.wallet || '-')}</td>
        <td class="num" style="text-align:right; font-weight:700; color:${info.color}; white-space:nowrap;">
          ${info.sign}${esc(rp(t.amount))}
        </td>
        <td style="text-align:right; white-space:nowrap;">
          <button type="button" class="btn btn-secondary btn-sm" data-edit-tx="${esc(t.id)}" style="margin-right:0.25rem;">Edit</button>
          <button type="button" class="btn btn-danger-ghost btn-sm" data-del-tx="${esc(t.id)}">Hapus</button>
        </td>
      </tr>
    `;
  }).join('');

  tbody.querySelectorAll('[data-edit-tx]').forEach(b => b.addEventListener('click', () => openTxModal({ editId: b.dataset.editTx })));
  tbody.querySelectorAll('[data-del-tx]').forEach(b => b.addEventListener('click', () => deleteTransaction(b.dataset.delTx)));
}

/* ==========================================================================
   POS MASA DEPAN VIEW (DANA KETENANGAN, INVESTASI, TABUNGAN)
   ========================================================================== */

function renderGoalsView(metrics, goalData) {
  const totalWealth = goalData.emergencyTotal + goalData.investmentTotal + goalData.savingTotal;
  document.getElementById('goalsTotalWealthVal').textContent = rp(totalWealth);
  document.getElementById('goalsEmergencyTotalVal').textContent = rp(goalData.emergencyTotal);
  document.getElementById('goalsInvestmentTotalVal').textContent = rp(goalData.investmentTotal);
  document.getElementById('goalsSavingTotalVal').textContent = rp(goalData.savingTotal);

  const monthlyOut = Math.max(1000000, metrics.outLivingAndDebt || 5500000);
  const runway = (goalData.emergencyTotal / monthlyOut).toFixed(1);
  document.getElementById('goalsEmergencyRunwayBadge').textContent = `${runway}x bln`;
  document.getElementById('goalsEmergencyFoot').textContent = `Menutup ±${runway} bulan pengeluaran wajib`;

  const grid = document.getElementById('goalsCardsGrid');
  if (state.goals.length === 0) {
    grid.innerHTML = `<div class="card" style="grid-column:1/-1; text-align:center; padding:2rem;">Belum ada pos dana masa depan. Klik <strong>+ Tambah Pos Tujuan Baru</strong>.</div>`;
    return;
  }

  const metaMap = {
    emergency:  { badge: 'badge-cyan',    label: '🛡️ Dana Ketenangan', color: 'var(--cyan)' },
    investment: { badge: 'badge-emerald', label: '📈 Investasi',       color: 'var(--emerald)' },
    saving:     { badge: 'badge-sky',     label: '🎯 Tabungan Tujuan', color: 'var(--sky)' }
  };

  grid.innerHTML = state.goals.map(g => {
    const m = metaMap[g.type] || metaMap.saving;
    const currentVal = goalData.byGoalId[g.id] ?? (Number(g.initialBalance) || 0);
    const targetVal = Math.max(1, Number(g.targetAmount) || 1);
    const pct = Math.min(100, Math.round((currentVal / targetVal) * 100));
    const addedMonth = metrics.txs
      .filter(t => t.refId === g.id || (!t.refId && t.type === g.type && state.goals.find(x => x.type === g.type)?.id === g.id))
      .reduce((s, t) => s + (Number(t.amount) || 0), 0);

    return `
      <article class="goal-card">
        <div style="display:flex; flex-direction:column; gap:0.65rem;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem;">
            <span class="badge ${m.badge}">${m.label}</span>
            <span class="badge badge-neutral">Prioritas ${esc(g.priority || 'Utama')}</span>
          </div>

          <div>
            <h3 style="margin:0; font-size:1.02rem; font-weight:800;">${esc(g.name)}</h3>
            <div style="font-size:0.77rem; color:var(--text-secondary); margin-top:0.15rem;">
              Instrumen: <strong>${esc(g.instrument || 'Rekening Khusus')}</strong>
              ${g.note ? ` • ${esc(g.note)}` : ''}
            </div>
          </div>

          <div style="margin-top:0.3rem;">
            <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:0.4rem;">
              <span class="num" style="font-size:1.25rem; font-weight:800;">${esc(rp(currentVal))}</span>
              <span class="num" style="font-size:0.8rem; font-weight:700; color:${m.color};">${pct}%</span>
            </div>
            <div class="progress-track" style="height:9px;">
              <div class="progress-fill" style="width:${pct}%; background:${m.color};"></div>
            </div>
            <div class="num" style="display:flex; justify-content:space-between; font-size:0.74rem; color:var(--text-muted); margin-top:0.38rem;">
              <span>Setoran bln ini: +${esc(rpShort(addedMonth))}</span>
              <span>Target: ${esc(rp(g.targetAmount))}</span>
            </div>
          </div>
        </div>

        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.5rem; padding-top:0.5rem; border-top:1px solid var(--border-subtle);">
          <button type="button" class="btn btn-primary btn-sm" data-topup-goal="${esc(g.id)}">
            + Setor ke Pos Ini
          </button>
          <div style="display:flex; gap:0.4rem;">
            <button type="button" class="btn btn-secondary btn-sm" data-edit-goal="${esc(g.id)}">Edit</button>
            <button type="button" class="btn btn-danger-ghost btn-sm" data-del-goal="${esc(g.id)}">Hapus</button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-topup-goal]').forEach(b => {
    b.addEventListener('click', () => {
      const g = state.goals.find(x => x.id === b.dataset.topupGoal);
      if (g) openTxModal({ presetType: g.type, presetRefId: g.id, presetCategory: g.name });
    });
  });
  grid.querySelectorAll('[data-edit-goal]').forEach(b => b.addEventListener('click', () => openGoalModal(b.dataset.editGoal)));
  grid.querySelectorAll('[data-del-goal]').forEach(b => b.addEventListener('click', () => deleteGoal(b.dataset.delGoal)));
}

function renderSheetConnectionMeta() {
  const sheetUrl = getEffectiveSheetUrl();
  const railBtn = document.getElementById('railOpenSheetBtn');
  const settingsBtn = document.getElementById('settingsOpenSheetBtn');
  const titleEl = document.getElementById('settingsSheetTitle');
  const idCodeEl = document.getElementById('settingsSheetIdCode');

  if (railBtn) {
    if (sheetUrl) {
      railBtn.href = sheetUrl;
      railBtn.target = '_blank';
      railBtn.rel = 'noopener noreferrer';
      railBtn.textContent = config.spreadsheetTitle
        ? `📊 Buka ${config.spreadsheetTitle} ↗`
        : '📊 Buka Google Sheets ↗';
    } else {
      railBtn.href = '#settings';
      railBtn.removeAttribute('target');
      railBtn.removeAttribute('rel');
      railBtn.textContent = '🔗 Hubungkan Google Sheets';
    }
  }

  if (settingsBtn) {
    if (sheetUrl) {
      settingsBtn.href = sheetUrl;
      settingsBtn.style.display = 'inline-flex';
    } else {
      settingsBtn.style.display = 'none';
    }
  }

  if (titleEl) {
    titleEl.textContent = config.spreadsheetTitle
      ? `Database Google Sheets: ${config.spreadsheetTitle}`
      : 'Database Google Sheets Pribadi (100% Privasi Milikmu)';
  }

  if (idCodeEl) {
    if (config.spreadsheetId) {
      idCodeEl.textContent = `Terhubung (ID: ${config.spreadsheetId})`;
    } else if (config.gasUrl) {
      idCodeEl.textContent = 'URL Apps Script tersimpan — Klik Tarik/Kirim Data untuk verifikasi';
    } else {
      idCodeEl.textContent = 'Mode Lokal Perangkat — Hubungkan Google Sheets milikmu di bawah';
    }
  }
}

function renderAll() {
  renderMonthSelectors();
  updateHeaderForView();
  const metrics = computeMonthMetrics(currentMonth);
  const goalData = computeGoalBalances();

  renderSidebarAndBadges(metrics, goalData);
  renderSheetConnectionMeta();
  renderCockpit(metrics, goalData);
  renderInstallmentsView(metrics);
  renderTransactionsView(metrics);
  renderGoalsView(metrics, goalData);
}

/* ==========================================================================
   CRUD ACTIONS: TRANSACTIONS, INSTALLMENTS & GOALS
   ========================================================================== */

function payInstallmentForMonth(instId) {
  const inst = state.installments.find(i => i.id === instId);
  if (!inst) return;
  if (!Array.isArray(inst.paidMonths)) inst.paidMonths = [];
  if (inst.paidMonths.includes(currentMonth)) {
    showToast('Cicilan ini sudah tercatat lunas pada bulan terpilih.');
    return;
  }

  inst.paidMonths.push(currentMonth);
  inst.paidMonths.sort();
  if (inst.paidTenor < inst.totalTenor) {
    inst.paidTenor += 1;
  }
  inst.status = inst.paidTenor >= inst.totalTenor ? 'Lunas' : 'Aktif';

  const txDate = buildDateInMonth(currentMonth, inst.dueDay);
  state.transactions.push({
    id: `tx_${Date.now()}`,
    date: txDate,
    month: currentMonth,
    type: 'installment',
    category: inst.name,
    wallet: inst.defaultWallet || 'BCA Utama',
    amount: Number(inst.monthlyAmount) || 0,
    note: `Pembayaran cicilan ke-${inst.paidTenor} dari ${inst.totalTenor}`,
    refId: inst.id,
    createdAt: new Date().toISOString()
  });

  renderAll();
  showToast(`✓ ${inst.name} (${formatMonthShort(currentMonth)}) tercatat lunas!`);
  pushToSheets({ silent: true });
}

function unpayInstallmentForMonth(instId) {
  const inst = state.installments.find(i => i.id === instId);
  if (!inst || !Array.isArray(inst.paidMonths)) return;
  if (!inst.paidMonths.includes(currentMonth)) return;

  inst.paidMonths = inst.paidMonths.filter(m => m !== currentMonth);
  if (inst.paidTenor > 0) inst.paidTenor -= 1;
  inst.status = inst.paidTenor >= inst.totalTenor ? 'Lunas' : 'Aktif';

  // Remove linked installment transaction in this month
  const idx = state.transactions.findIndex(
    t => t.refId === inst.id && (t.month || t.date.slice(0, 7)) === currentMonth && t.type === 'installment'
  );
  if (idx !== -1) state.transactions.splice(idx, 1);

  renderAll();
  showToast(`↺ Status bayar ${inst.name} bulan ${formatMonthShort(currentMonth)} dibatalkan.`);
  pushToSheets({ silent: true });
}

function extraPayInstallment(instId) {
  const inst = state.installments.find(i => i.id === instId);
  if (!inst || inst.paidTenor >= inst.totalTenor) return;

  inst.paidTenor += 1;
  inst.status = inst.paidTenor >= inst.totalTenor ? 'Lunas' : 'Aktif';

  const today = getTodayStr();
  const txDate = today.slice(0, 7) === currentMonth ? today : buildDateInMonth(currentMonth, inst.dueDay);
  state.transactions.push({
    id: `tx_${Date.now()}`,
    date: txDate,
    month: currentMonth,
    type: 'installment',
    category: inst.name,
    wallet: inst.defaultWallet || 'BCA Utama',
    amount: Number(inst.monthlyAmount) || 0,
    note: `Pelunasan dipercepat — angsuran ke-${inst.paidTenor} dari ${inst.totalTenor}`,
    refId: inst.id,
    createdAt: new Date().toISOString()
  });

  renderAll();
  showToast(`⚡ Angsuran dipercepat ke-${inst.paidTenor}/${inst.totalTenor} berhasil dicatat!`);
  pushToSheets({ silent: true });
}

function deleteTransaction(txId) {
  const tx = state.transactions.find(t => t.id === txId);
  if (!tx) return;

  // If linked to an installment for that month, roll back installment tenor cleanly
  if (tx.type === 'installment' && tx.refId) {
    const inst = state.installments.find(i => i.id === tx.refId);
    const ym = tx.month || String(tx.date || '').slice(0, 7);
    if (inst) {
      if (Array.isArray(inst.paidMonths) && inst.paidMonths.includes(ym)) {
        inst.paidMonths = inst.paidMonths.filter(m => m !== ym);
      }
      if (inst.paidTenor > 0) inst.paidTenor -= 1;
      inst.status = inst.paidTenor >= inst.totalTenor ? 'Lunas' : 'Aktif';
    }
  }

  state.transactions = state.transactions.filter(t => t.id !== txId);
  renderAll();
  showToast('Transaksi dihapus.');
  pushToSheets({ silent: true });
}

function deleteInstallment(instId) {
  const inst = state.installments.find(i => i.id === instId);
  if (!inst) return;
  if (!window.confirm(`Hapus kontrak cicilan "${inst.name}"? (Riwayat transaksi yang sudah tercatat tetap aman di Buku Transaksi)`)) {
    return;
  }
  state.installments = state.installments.filter(i => i.id !== instId);
  renderAll();
  showToast(`Kontrak cicilan "${inst.name}" dihapus.`);
  pushToSheets({ silent: true });
}

function deleteGoal(goalId) {
  const g = state.goals.find(x => x.id === goalId);
  if (!g) return;
  if (!window.confirm(`Hapus pos dana "${g.name}"?`)) return;
  state.goals = state.goals.filter(x => x.id !== goalId);
  renderAll();
  showToast(`Pos dana "${g.name}" dihapus.`);
  pushToSheets({ silent: true });
}

/* ==========================================================================
   MODALS: TRANSACTION, INSTALLMENT & GOAL
   ========================================================================== */

function selectTxTypeChip(type, presetRefId = '') {
  selectedTxType = type;
  document.querySelectorAll('#txTypeChipGroup .type-chip').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.type === type);
  });

  // Update category suggestions
  const dl = document.getElementById('categorySuggestions');
  const presets = CATEGORY_PRESETS[type] || [];
  dl.innerHTML = presets.map(c => `<option value="${esc(c)}"></option>`).join('');

  // Show linked Pos / Installment selector if relevant
  const wrap = document.getElementById('txLinkedPosWrap');
  const sel = document.getElementById('txLinkedSelect');
  const lbl = document.getElementById('txLinkedLabel');

  if (type === 'installment' && state.installments.length > 0) {
    wrap.style.display = 'block';
    lbl.textContent = 'Pilih Kontrak Cicilan (Otomatis Update Tenor)';
    sel.innerHTML = `<option value="">-- Cicilan Lepas / Manual --</option>` +
      state.installments.map(i => `<option value="${esc(i.id)}" ${i.id === presetRefId ? 'selected' : ''}>${esc(i.name)} (${rp(i.monthlyAmount)} • ${i.paidTenor}/${i.totalTenor})</option>`).join('');
  } else if (['emergency', 'investment', 'saving'].includes(type)) {
    const matching = state.goals.filter(g => g.type === type);
    if (matching.length > 0) {
      wrap.style.display = 'block';
      lbl.textContent = 'Setor ke Pos Tujuan';
      const chosen = presetRefId || matching[0].id;
      sel.innerHTML = matching.map(g => `<option value="${esc(g.id)}" ${g.id === chosen ? 'selected' : ''}>${esc(g.name)} (${esc(g.instrument || 'Pos')})</option>`).join('');
    } else {
      wrap.style.display = 'none';
      sel.innerHTML = '';
    }
  } else {
    wrap.style.display = 'none';
    sel.innerHTML = '';
  }
}

function openTxModal({ editId = '', presetType = 'expense', presetRefId = '', presetCategory = '' } = {}) {
  const overlay = document.getElementById('txModalOverlay');
  const form = document.getElementById('txForm');
  form.reset();

  document.getElementById('txEditId').value = editId;
  document.getElementById('txRefId').value = presetRefId;

  if (editId) {
    const tx = state.transactions.find(t => t.id === editId);
    if (!tx) return;
    document.getElementById('txModalTitle').textContent = 'Edit Transaksi';
    selectTxTypeChip(tx.type, tx.refId || '');
    document.getElementById('txAmountInput').value = tx.amount;
    document.getElementById('txDateInput').value = tx.date;
    document.getElementById('txWalletInput').value = tx.wallet || 'BCA Utama';
    document.getElementById('txCategoryInput').value = tx.category;
    document.getElementById('txNoteInput').value = tx.note || '';
  } else {
    document.getElementById('txModalTitle').textContent = 'Catat Transaksi Baru';
    selectTxTypeChip(presetType, presetRefId);
    const today = getTodayStr();
    document.getElementById('txDateInput').value = today.slice(0, 7) === currentMonth ? today : `${currentMonth}-07`;
    document.getElementById('txWalletInput').value = 'BCA Utama';
    if (presetCategory) {
      document.getElementById('txCategoryInput').value = presetCategory;
    } else if (['emergency', 'investment', 'saving'].includes(presetType)) {
      const selId = document.getElementById('txLinkedSelect').value;
      const g = state.goals.find(x => x.id === selId);
      if (g) document.getElementById('txCategoryInput').value = g.name;
    }
  }

  overlay.classList.add('open');
  setTimeout(() => document.getElementById('txAmountInput').focus(), 60);
}

function closeTxModal() {
  document.getElementById('txModalOverlay').classList.remove('open');
}

function openInstModal(editId = '') {
  const overlay = document.getElementById('instModalOverlay');
  const form = document.getElementById('instForm');
  form.reset();
  document.getElementById('instEditId').value = editId;

  if (editId) {
    const inst = state.installments.find(i => i.id === editId);
    if (!inst) return;
    document.getElementById('instModalTitle').textContent = 'Edit Kontrak Cicilan';
    document.getElementById('instNameInput').value = inst.name;
    document.getElementById('instCategorySelect').value = inst.category;
    document.getElementById('instProviderInput').value = inst.provider || '';
    document.getElementById('instMonthlyInput').value = inst.monthlyAmount;
    document.getElementById('instDueDayInput').value = inst.dueDay;
    document.getElementById('instTotalTenorInput').value = inst.totalTenor;
    document.getElementById('instPaidTenorInput').value = inst.paidTenor;
    document.getElementById('instPrincipalInput').value = inst.principalTotal || '';
    document.getElementById('instWalletInput').value = inst.defaultWallet || 'BCA Utama';
    document.getElementById('instNoteInput').value = inst.note || '';
  } else {
    document.getElementById('instModalTitle').textContent = 'Tambah Kontrak Cicilan Baru';
    document.getElementById('instDueDayInput').value = 5;
    document.getElementById('instTotalTenorInput').value = 12;
    document.getElementById('instPaidTenorInput').value = 0;
    document.getElementById('instWalletInput').value = 'BCA Utama';
  }

  overlay.classList.add('open');
  setTimeout(() => document.getElementById('instNameInput').focus(), 60);
}

function closeInstModal() {
  document.getElementById('instModalOverlay').classList.remove('open');
}

function openGoalModal(editId = '') {
  const overlay = document.getElementById('goalModalOverlay');
  const form = document.getElementById('goalForm');
  form.reset();
  document.getElementById('goalEditId').value = editId;

  if (editId) {
    const g = state.goals.find(x => x.id === editId);
    if (!g) return;
    document.getElementById('goalModalTitle').textContent = 'Edit Pos Dana Masa Depan';
    document.getElementById('goalTypeSelect').value = g.type;
    document.getElementById('goalPrioritySelect').value = g.priority || 'Utama';
    document.getElementById('goalNameInput').value = g.name;
    document.getElementById('goalInstrumentInput').value = g.instrument || '';
    document.getElementById('goalInitialInput').value = g.initialBalance || 0;
    document.getElementById('goalTargetInput').value = g.targetAmount || 10000000;
    document.getElementById('goalNoteInput').value = g.note || '';
  } else {
    document.getElementById('goalModalTitle').textContent = 'Tambah Pos Dana Masa Depan';
    document.getElementById('goalInitialInput').value = 0;
  }

  overlay.classList.add('open');
  setTimeout(() => document.getElementById('goalNameInput').focus(), 60);
}

function closeGoalModal() {
  document.getElementById('goalModalOverlay').classList.remove('open');
}

/* ==========================================================================
   NAVIGATION, THEME & EXPORT HANDLERS
   ========================================================================== */

function switchView(view) {
  activeView = view;
  document.querySelectorAll('.view-section').forEach(sec => {
    sec.classList.toggle('active', sec.id === `view-${view}`);
  });
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === view);
  });
  document.querySelectorAll('.mob-nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === view);
  });
  updateHeaderForView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function applyTheme(theme) {
  const t = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', t);
  const icon = t === 'dark' ? '☀️' : '🌙';
  const dBtn = document.getElementById('desktopThemeBtn');
  const mBtn = document.getElementById('mobileThemeBtn');
  if (dBtn) dBtn.textContent = icon;
  if (mBtn) mBtn.textContent = icon;
  const meta = document.getElementById('metaThemeColor');
  if (meta) meta.setAttribute('content', t === 'dark' ? '#0a1014' : '#f3f6f8');
  try { localStorage.setItem(STORAGE_THEME_KEY, t); } catch (_) {}
}

function exportCurrentMonthCsv() {
  const txs = getMonthTransactions(currentMonth);
  const header = ['ID', 'Tanggal', 'Bulan', 'Pos', 'Kategori', 'Dompet', 'Nominal', 'Catatan'];
  const rows = [header];
  txs.forEach(t => {
    rows.push([
      t.id,
      t.date,
      t.month || t.date.slice(0, 7),
      (TYPE_INFO[t.type] || TYPE_INFO.expense).label,
      t.category,
      t.wallet || '',
      t.amount,
      t.note || ''
    ]);
  });
  const csv = rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `FinOS-Laporan-${currentMonth}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(`⬇️ File CSV ${formatMonthLong(currentMonth)} diunduh.`);
}

/* ==========================================================================
   INITIALIZATION & EVENT WIRING
   ========================================================================== */

async function initApp() {
  // Theme init
  let savedTheme = 'dark';
  try {
    savedTheme = localStorage.getItem(STORAGE_THEME_KEY) || localStorage.getItem(LEGACY_THEME_KEY) || 'dark';
  } catch (_) {}
  applyTheme(savedTheme);

  const toggleTheme = () => {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  };
  document.getElementById('desktopThemeBtn').addEventListener('click', toggleTheme);
  document.getElementById('mobileThemeBtn').addEventListener('click', toggleTheme);
  document.getElementById('mobileSettingsBtn').addEventListener('click', () => switchView('settings'));

  const railSheetBtn = document.getElementById('railOpenSheetBtn');
  if (railSheetBtn) {
    railSheetBtn.addEventListener('click', (e) => {
      if (!getEffectiveSheetUrl()) {
        e.preventDefault();
        switchView('settings');
        showToast('Hubungkan Google Sheets milikmu dalam 1 menit di halaman ini.');
      }
    });
  }

  // Populate Apps Script settings & preview
  document.getElementById('gasUrlInput').value = config.gasUrl || '';
  document.getElementById('gasPinInput').value = config.gasPin || '';
  const sheetUrlInp = document.getElementById('sheetUrlInput');
  if (sheetUrlInp) sheetUrlInp.value = getEffectiveSheetUrl();
  document.getElementById('gasCodePreviewBox').textContent = buildEmbeddedGasCode(config.gasPin || '');

  document.getElementById('gasPinInput').addEventListener('input', (e) => {
    document.getElementById('gasCodePreviewBox').textContent = buildEmbeddedGasCode(e.target.value.trim());
  });

  // Navigation clicks
  document.querySelectorAll('.nav-item[data-view], .mob-nav-btn[data-view]').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });
  document.getElementById('gotoInstallmentsBtn').addEventListener('click', () => switchView('installments'));
  document.getElementById('gotoTransactionsBtn').addEventListener('click', () => switchView('transactions'));

  // Month selectors
  const onMonthChange = (val) => {
    currentMonth = val;
    renderAll();
  };
  document.getElementById('desktopMonthSelect').addEventListener('change', (e) => onMonthChange(e.target.value));
  document.getElementById('mobileMonthSelect').addEventListener('change', (e) => onMonthChange(e.target.value));

  // Top & Floating buttons
  document.getElementById('quickAddTxTopBtn').addEventListener('click', () => openTxModal());
  document.getElementById('addTxFromLedgerBtn').addEventListener('click', () => openTxModal());
  document.getElementById('mobileFabAddTx').addEventListener('click', () => openTxModal());
  document.getElementById('quickAddCicilanTopBtn').addEventListener('click', () => {
    switchView('installments');
    openInstModal();
  });
  document.getElementById('openAddInstallmentBtn').addEventListener('click', () => openInstModal());
  document.getElementById('openAddGoalBtn').addEventListener('click', () => openGoalModal());

  // Sync buttons
  document.getElementById('syncNowTopBtn').addEventListener('click', async () => {
    if (!getActiveEndpoint()) {
      switchView('settings');
      showToast('Tempelkan URL Web App Apps Script untuk sinkronisasi cloud.');
      return;
    }
    if (config.pendingSync) await pushToSheets();
    else await pullFromSheets();
  });
  document.getElementById('btnPullSheets').addEventListener('click', () => pullFromSheets());
  document.getElementById('btnPushSheets').addEventListener('click', () => pushToSheets());

  document.getElementById('saveGasConfigBtn').addEventListener('click', async () => {
    const prevGasUrl = config.gasUrl;
    config.gasUrl = document.getElementById('gasUrlInput').value.trim();
    config.gasPin = document.getElementById('gasPinInput').value.trim();
    const enteredSheetUrl = sheetUrlInp ? sheetUrlInp.value.trim() : '';
    config.sheetUrl = enteredSheetUrl;
    const parsedId = parseSpreadsheetIdFromUrl(enteredSheetUrl);
    if (parsedId) {
      config.spreadsheetId = parsedId;
    } else if (!config.gasUrl && !enteredSheetUrl) {
      config.spreadsheetId = '';
      config.spreadsheetTitle = '';
    } else if (config.gasUrl !== prevGasUrl && !enteredSheetUrl) {
      config.spreadsheetId = '';
      config.spreadsheetTitle = '';
    }
    document.getElementById('gasCodePreviewBox').textContent = buildEmbeddedGasCode(config.gasPin);
    saveConfig();
    renderSheetConnectionMeta();
    if (config.gasUrl) {
      await pullFromSheets();
    } else {
      setSyncStatus('offline', 'Mode Lokal Perangkat');
      showToast('Konfigurasi disimpan.');
      renderAll();
    }
  });

  document.getElementById('copyGasCodeBtn').addEventListener('click', async () => {
    const activeCode = buildEmbeddedGasCode(document.getElementById('gasPinInput').value.trim());
    try {
      await navigator.clipboard.writeText(activeCode);
      showToast('📋 Kode Code.gs disalin! Tempelkan di Extensions → Apps Script.');
    } catch (_) {
      showToast('Silakan blok & salin kode dari kotak di bawah.');
    }
  });

  // Filters
  document.getElementById('instFilterStatus').addEventListener('change', renderAll);
  document.getElementById('instFilterCategory').addEventListener('change', renderAll);
  document.getElementById('txFilterType').addEventListener('change', renderAll);
  document.getElementById('txFilterWallet').addEventListener('change', renderAll);
  document.getElementById('txSearchInput').addEventListener('input', renderAll);
  document.getElementById('exportMonthCsvBtn').addEventListener('click', exportCurrentMonthCsv);

  // Modal 1: Transaction events
  document.getElementById('closeTxModalBtn').addEventListener('click', closeTxModal);
  document.getElementById('cancelTxModalBtn').addEventListener('click', closeTxModal);
  document.getElementById('txModalOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'txModalOverlay') closeTxModal();
  });

  document.querySelectorAll('#txTypeChipGroup .type-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      selectTxTypeChip(chip.dataset.type);
      const selId = document.getElementById('txLinkedSelect').value;
      if (['emergency', 'investment', 'saving'].includes(chip.dataset.type) && selId) {
        const g = state.goals.find(x => x.id === selId);
        if (g) document.getElementById('txCategoryInput').value = g.name;
      }
    });
  });

  document.getElementById('txLinkedSelect').addEventListener('change', (e) => {
    const id = e.target.value;
    if (selectedTxType === 'installment' && id) {
      const inst = state.installments.find(i => i.id === id);
      if (inst) {
        document.getElementById('txCategoryInput').value = inst.name;
        document.getElementById('txAmountInput').value = inst.monthlyAmount;
        document.getElementById('txWalletInput').value = inst.defaultWallet || 'BCA Utama';
      }
    } else if (['emergency', 'investment', 'saving'].includes(selectedTxType) && id) {
      const g = state.goals.find(x => x.id === id);
      if (g) document.getElementById('txCategoryInput').value = g.name;
    }
  });

  document.querySelectorAll('#txForm .amt-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const inp = document.getElementById('txAmountInput');
      if (btn.dataset.clear) {
        inp.value = '';
      } else {
        inp.value = (Number(inp.value) || 0) + Number(btn.dataset.add || 0);
      }
      inp.focus();
    });
  });

  document.getElementById('txForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('txEditId').value;
    const date = document.getElementById('txDateInput').value;
    const ym = date.slice(0, 7);
    const amount = Number(document.getElementById('txAmountInput').value) || 0;
    const wallet = document.getElementById('txWalletInput').value.trim() || 'BCA Utama';
    const category = document.getElementById('txCategoryInput').value.trim();
    const note = document.getElementById('txNoteInput').value.trim();
    const linkedId = document.getElementById('txLinkedSelect').value || '';

    if (!date || !category || amount <= 0) return;

    if (editId) {
      const idx = state.transactions.findIndex(t => t.id === editId);
      if (idx !== -1) {
        state.transactions[idx] = {
          ...state.transactions[idx],
          date,
          month: ym,
          type: selectedTxType,
          category,
          wallet,
          amount,
          note,
          refId: linkedId
        };
      }
      showToast('✓ Transaksi diperbarui.');
    } else {
      // If linked to an installment contract, mark it paid for that month too
      if (selectedTxType === 'installment' && linkedId) {
        const inst = state.installments.find(i => i.id === linkedId);
        if (inst) {
          if (!Array.isArray(inst.paidMonths)) inst.paidMonths = [];
          if (!inst.paidMonths.includes(ym)) {
            inst.paidMonths.push(ym);
            inst.paidMonths.sort();
            if (inst.paidTenor < inst.totalTenor) inst.paidTenor += 1;
            inst.status = inst.paidTenor >= inst.totalTenor ? 'Lunas' : 'Aktif';
          }
        }
      }

      state.transactions.push({
        id: `tx_${Date.now()}`,
        date,
        month: ym,
        type: selectedTxType,
        category,
        wallet,
        amount,
        note,
        refId: linkedId,
        createdAt: new Date().toISOString()
      });
      currentMonth = ym;
      showToast('✓ Transaksi baru tersimpan!');
    }

    closeTxModal();
    renderAll();
    pushToSheets({ silent: true });
  });

  // Modal 2: Installment events
  document.getElementById('closeInstModalBtn').addEventListener('click', closeInstModal);
  document.getElementById('cancelInstModalBtn').addEventListener('click', closeInstModal);
  document.getElementById('instModalOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'instModalOverlay') closeInstModal();
  });

  document.querySelectorAll('.inst-tenor-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('instTotalTenorInput').value = btn.dataset.tenor;
    });
  });

  document.getElementById('instForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('instEditId').value;
    const name = document.getElementById('instNameInput').value.trim();
    const category = document.getElementById('instCategorySelect').value;
    const provider = document.getElementById('instProviderInput').value.trim();
    const monthlyAmount = Number(document.getElementById('instMonthlyInput').value) || 0;
    const dueDay = Math.min(31, Math.max(1, Number(document.getElementById('instDueDayInput').value) || 5));
    const totalTenor = Math.max(1, Number(document.getElementById('instTotalTenorInput').value) || 12);
    const paidTenor = Math.min(totalTenor, Math.max(0, Number(document.getElementById('instPaidTenorInput').value) || 0));
    const principalInput = Number(document.getElementById('instPrincipalInput').value) || 0;
    const principalTotal = principalInput > 0 ? principalInput : monthlyAmount * totalTenor;
    const defaultWallet = document.getElementById('instWalletInput').value.trim() || 'BCA Utama';
    const note = document.getElementById('instNoteInput').value.trim();

    if (!name || monthlyAmount <= 0) return;

    if (editId) {
      const idx = state.installments.findIndex(i => i.id === editId);
      if (idx !== -1) {
        state.installments[idx] = {
          ...state.installments[idx],
          name, category, provider, principalTotal, monthlyAmount,
          totalTenor, paidTenor, dueDay, defaultWallet,
          status: paidTenor >= totalTenor ? 'Lunas' : 'Aktif',
          note
        };
      }
      showToast('✓ Kontrak cicilan diperbarui.');
    } else {
      state.installments.push({
        id: `inst_${Date.now()}`,
        name, category, provider, principalTotal, monthlyAmount,
        totalTenor, paidTenor, dueDay, defaultWallet,
        paidMonths: [],
        status: paidTenor >= totalTenor ? 'Lunas' : 'Aktif',
        note
      });
      showToast(`✓ Cicilan "${name}" ditambahkan!`);
    }

    closeInstModal();
    renderAll();
    pushToSheets({ silent: true });
  });

  // Modal 3: Goal events
  document.getElementById('closeGoalModalBtn').addEventListener('click', closeGoalModal);
  document.getElementById('cancelGoalModalBtn').addEventListener('click', closeGoalModal);
  document.getElementById('goalModalOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'goalModalOverlay') closeGoalModal();
  });

  document.getElementById('goalForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('goalEditId').value;
    const type = document.getElementById('goalTypeSelect').value;
    const priority = document.getElementById('goalPrioritySelect').value;
    const name = document.getElementById('goalNameInput').value.trim();
    const instrument = document.getElementById('goalInstrumentInput').value.trim();
    const initialBalance = Math.max(0, Number(document.getElementById('goalInitialInput').value) || 0);
    const targetAmount = Math.max(10000, Number(document.getElementById('goalTargetInput').value) || 1000000);
    const note = document.getElementById('goalNoteInput').value.trim();

    if (!name) return;

    if (editId) {
      const idx = state.goals.findIndex(g => g.id === editId);
      if (idx !== -1) {
        state.goals[idx] = { ...state.goals[idx], type, priority, name, instrument, initialBalance, targetAmount, note };
      }
      showToast('✓ Pos dana masa depan diperbarui.');
    } else {
      state.goals.push({
        id: `pos_${Date.now()}`,
        type, name, instrument, initialBalance, targetAmount, priority, note
      });
      showToast(`✓ Pos "${name}" ditambahkan!`);
    }

    closeGoalModal();
    renderAll();
    pushToSheets({ silent: true });
  });

  // JSON Backup / Restore / Reset
  document.getElementById('exportJsonBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `finos-backup-${getTodayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('💾 File backup JSON berhasil diunduh.');
  });

  document.getElementById('importJsonInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const txt = await file.text();
      const parsed = JSON.parse(txt);
      if (!Array.isArray(parsed.transactions)) throw new Error('Format JSON tidak valid');
      state = {
        transactions: parsed.transactions,
        installments: Array.isArray(parsed.installments) ? parsed.installments : [],
        goals: Array.isArray(parsed.goals) ? parsed.goals : []
      };
      ensureInitialMonth();
      renderAll();
      await pushToSheets({ silent: true });
      showToast('✓ Data backup berhasil dipulihkan!');
    } catch (err) {
      showToast(`⚠️ Gagal membaca file: ${err.message}`);
    }
    e.target.value = '';
  });

  document.getElementById('clearToZeroBtn').addEventListener('click', () => {
    if (!window.confirm('Mulai dari nol? Semua transaksi & cicilan contoh akan dibersihkan (termasuk di Google Sheets jika terhubung) agar kamu bisa langsung mengisi data pribadimu.')) {
      return;
    }
    state = {
      transactions: [],
      installments: [],
      goals: [
        { id: 'pos_emg_1', type: 'emergency',  name: 'Dana Ketenangan Darurat',    instrument: 'Rekening Darurat', initialBalance: 0, targetAmount: 30000000, priority: 'Utama',  note: 'Target 6x biaya hidup bulanan' },
        { id: 'pos_inv_1', type: 'investment', name: 'Portofolio Investasi Utama', instrument: 'Reksadana / Emas', initialBalance: 0, targetAmount: 50000000, priority: 'Utama',  note: 'Pertumbuhan aset jangka panjang' },
        { id: 'pos_sav_1', type: 'saving',     name: 'Tabungan Tujuan (Sinking)',  instrument: 'Rekening Tabungan',initialBalance: 0, targetAmount: 10000000, priority: 'Tinggi', note: 'Kebutuhan tahunan & rencana' }
      ]
    };
    currentMonth = getTodayStr().slice(0, 7);
    renderAll();
    pushToSheets({ silent: true });
    showToast('🧹 Data contoh dibersihkan — siap mulai mencatat keuanganmu!');
  });

  document.getElementById('restoreSampleBtn').addEventListener('click', () => {
    if (!window.confirm('Muat kembali data simulasi contoh?')) return;
    state = clone(SAMPLE_STATE);
    currentMonth = '2026-12';
    renderAll();
    pushToSheets({ silent: true });
    showToast('↺ Data contoh berhasil dimuat kembali.');
  });

  // Keyboard shortcuts on PC (N = New Transaction, C = New Cicilan, Esc = Close Modal)
  window.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    const inInput = ['input', 'textarea', 'select'].includes(tag);
    if (e.key === 'Escape') {
      closeTxModal();
      closeInstModal();
      closeGoalModal();
      return;
    }
    if (inInput || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'n' || e.key === 'N') {
      e.preventDefault();
      openTxModal();
    } else if (e.key === 'c' || e.key === 'C') {
      e.preventDefault();
      switchView('installments');
      openInstModal();
    }
  });

  // PWA Install Prompt & Service Worker
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPwaPrompt = e;
  });

  document.getElementById('installPwaBtn').addEventListener('click', async () => {
    if (deferredPwaPrompt) {
      deferredPwaPrompt.prompt();
      await deferredPwaPrompt.userChoice;
      deferredPwaPrompt = null;
    } else {
      showToast('Gunakan menu browser (⋮ atau Share) → "Add to Home Screen / Install App".');
    }
  });

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Initial render from fast local storage first
  ensureInitialMonth();
  renderAll();

  // Detect live Google Sheets connection (Apps Script URL or local CLI bridge)
  await detectLocalBridge();
  if (getActiveEndpoint()) {
    await pullFromSheets({ silent: true });
  } else {
    setSyncStatus('offline', 'Siap Sync Google Sheets');
  }

  // Auto-flush offline queue when internet reconnects
  window.addEventListener('online', () => {
    if (config.pendingSync && getActiveEndpoint()) {
      pushToSheets({ silent: true });
    }
  });
}

initApp();
