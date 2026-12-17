/**
 * Sběr odpovědí z dotaznik.html do Google Tabulky.
 * Návod: README.md, oddíl „Dotazník pro cestující → Zapnutí sběru odpovědí“.
 * Skript neukládá IP adresu ani žádný jiný identifikátor respondenta.
 */
const SHEET = 'Odpovedi';
const COLS = ['prijato','datum','hodina','kanal','verze','doba_s',
  'q1','q2','q3','q4d','q4n','q5','q6','q6_jine','q7','q8','q9','q9b','q9b_jine','q10','q10_jine','q11','q12'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const r = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET);
    if (!sh) { sh = ss.insertSheet(SHEET); sh.appendRow(COLS); sh.setFrozenRows(1); }
    r.prijato = new Date();
    sh.appendRow(COLS.map(c => clean(r[c])));
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

/* Zkrátí text a zabrání tomu, aby se odpověď začínající „=“ vložila jako vzorec. */
function clean(v) {
  if (v === undefined || v === null) return '';
  if (v instanceof Date) return v;
  const s = String(v).slice(0, 200);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
