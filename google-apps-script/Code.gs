/**
 * RSVP backend for the Anand & Sharon (Christian Edition) wedding invitation.
 * Appends each RSVP to the "RSVP Responses" sheet and optionally emails notifications.
 * (Guestbook wishes are handled separately via Cloud Firestore.)
 */
const SHEET_NAME = 'RSVP Responses';
const NOTIFY_EMAIL = ''; // Optional: add an email address to receive RSVP notifications

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const sheet = getSheet_();
    sheet.appendRow([
      new Date(),
      d.name || '',
      d.phone || '',
      d.guests || '',
      d.christian || '',
      d.reception || '',
      d.message || ''
    ]);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(
        NOTIFY_EMAIL,
        'New RSVP — ' + (d.name || 'Guest'),
        'Name: ' + (d.name || '') +
        '\nPhone: ' + (d.phone || '') +
        '\nGuests: ' + (d.guests || '') +
        '\nChristian Wedding Ceremony: ' + (d.christian || '') +
        '\nWedding Reception: ' + (d.reception || '') +
        '\nWishes: ' + (d.message || '(none)')
      );
    }
    return json_({ result: 'success' });
  } catch (err) {
    return json_({ result: 'error', error: String(err) });
  }
}

function doGet() {
  return ContentService.createTextOutput('Anand & Sharon (Christian Edition) RSVP endpoint is live.');
}

function json_(o) {
  return ContentService
    .createTextOutput(JSON.stringify(o))
    .setMimeType(ContentService.MimeType.JSON);
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(SHEET_NAME);
  if (!s) {
    s = ss.insertSheet(SHEET_NAME);
    s.appendRow([
      'Timestamp',
      'Name',
      'Phone',
      'Guests',
      'Christian Wedding Ceremony',
      'Wedding Reception',
      'Wishes'
    ]);
    s.setFrozenRows(1);
  }
  return s;
}
