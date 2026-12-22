// Saves website enquiries to the Google Sheet, then emails an alert to ALERT_EMAIL.
// The website waits for this reply before it says "sent".
//
// 1. Open the enquiry Google Sheet, then Extensions > Apps Script, and paste this file in. Save.
// 2. Check that COLUMNS matches the order of the columns in the sheet.
// 3. Choose "allowEmails" next to the Run button, press Run, and allow access when Google asks.
//    Do this before step 4, or the published script may refuse enquiries.
// 4. Deploy > Manage deployments > Edit > New version, with:
//      Execute as: Me
//      Who has access: Anyone      (anything else blocks visitors with a 403 error)
// 5. If the web app address changed, update NEXT_PUBLIC_GOOGLE_SHEET_URL and redeploy the site.

const COLUMNS = ['timestamp', 'name', 'phone', 'email', 'service', 'location', 'message'];
const ALERT_EMAIL = 'interfaceeands@gmail.com';

function doPost(e) {
  let enquiry;
  try {
    enquiry = readEnquiry(e.postData.contents);
    saveEnquiry(enquiry);
  } catch (err) {
    return reply('error');
  }

  // The enquiry is already saved, so a failed email must not tell the visitor that sending failed
  try {
    sendAlert(enquiry);
  } catch (err) {
    console.error('Alert email not sent: ' + err);
  }
  return reply('success');
}

function readEnquiry(contents) {
  const data = JSON.parse(contents);
  const enquiry = { timestamp: new Date() };
  COLUMNS.slice(1).forEach((column) => { enquiry[column] = String(data[column] || '').trim().slice(0, 1000); });
  return enquiry;
}

function saveEnquiry(enquiry) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const row = COLUMNS.map((column) => asText(enquiry[column]));
    SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow(row);
  } finally {
    lock.releaseLock();
  }
}

// Stops a value that starts with = + - or @ from running as a formula
function asText(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function sendAlert(enquiry) {
  const line = (label, value) => label + ': ' + (value || 'not given');
  const message = {
    to: ALERT_EMAIL,
    name: 'Website enquiries',
    subject: ('New website enquiry: ' + enquiry.service + ', ' + enquiry.location).replace(/\s+/g, ' ').slice(0, 120),
    body: [
      line('Name', enquiry.name),
      line('Phone', enquiry.phone),
      line('Email', enquiry.email),
      line('Service', enquiry.service),
      line('Location', enquiry.location),
      line('Message', enquiry.message),
      '',
      'All enquiries: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
    ].join('\n'),
  };
  // Pressing Reply then writes to the visitor
  if (/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(enquiry.email)) message.replyTo = enquiry.email;
  MailApp.sendEmail(message);
}

// Run this once by hand so Google asks for permission to send email. It does not send anything.
function allowEmails() {
  console.log('Emails left today: ' + MailApp.getRemainingDailyQuota());
}

function reply(result) {
  return ContentService.createTextOutput(JSON.stringify({ result: result })).setMimeType(ContentService.MimeType.JSON);
}
