// Saves website enquiries to the Google Sheet. The website waits for this reply before it says "sent".
//
// 1. Open the enquiry Google Sheet, then Extensions > Apps Script, and paste this file in.
// 2. Check that COLUMNS matches the order of the columns in the sheet.
// 3. Deploy > Manage deployments > Edit > New version, with:
//      Execute as: Me
//      Who has access: Anyone      (anything else blocks visitors with a 403 error)
// 4. If the web app address changed, update NEXT_PUBLIC_GOOGLE_SHEET_URL and redeploy the site.

const COLUMNS = ['timestamp', 'name', 'phone', 'email', 'service', 'location', 'message'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const data = JSON.parse(e.postData.contents);
    data.timestamp = new Date();
    const row = COLUMNS.map((column) => clean(data[column]));
    SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow(row);
    return reply('success');
  } catch (err) {
    return reply('error');
  } finally {
    lock.releaseLock();
  }
}

// Stops a value that starts with = + - or @ from running as a formula
function clean(value) {
  if (value instanceof Date) return value;
  const text = String(value || '').slice(0, 1000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function reply(result) {
  return ContentService.createTextOutput(JSON.stringify({ result: result })).setMimeType(ContentService.MimeType.JSON);
}
