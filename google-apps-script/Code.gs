/**
 * Google Apps Script for Visionary Women™ Website Forms
 * Stores both "Business Enquiries" and "Network Applications" into separate,
 * structured tabs within the same Google Spreadsheet.
 */

const SPREADSHEET_ID = '1z3DSd5inuLNYTEfvaueYwkXn1I66x8JGgio3VXTz0-c';

const SHEET_CONFIG = {
  business: {
    gid: 0,
    name: 'Business Enquiries',
    prefix: 'BUS',
    headerColor: '#1E3A5F', // Brand Navy
    headers: [
      'Submission ID',
      'Submitted At (IST)',
      'Full Name',
      'Email Address',
      'Phone Number',
      'Company / Firm Name',
      'Service Required',
      'Message',
      'Status',
    ],
    columnWidths: [130, 175, 180, 220, 150, 200, 220, 360, 110],
  },
  professional: {
    gid: 1001,
    name: 'Network Applications',
    prefix: 'NET',
    headerColor: '#B8860B', // Brand Gold
    headers: [
      'Submission ID',
      'Submitted At (IST)',
      'Full Name',
      'Email Address',
      'Phone Number',
      'Qualification',
      'Community / Program',
      'Message',
      'Status',
    ],
    columnWidths: [130, 175, 180, 220, 150, 180, 280, 360, 110],
  },
};

function getTargetSpreadsheet() {
  return SPREADSHEET_ID
    ? SpreadsheetApp.openById(SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();
}

function getOrCreateStructuredSheet(spreadsheet, config) {
  let sheet = null;

  if (typeof config.gid === 'number') {
    const sheets = spreadsheet.getSheets();
    for (let i = 0; i < sheets.length; i++) {
      if (sheets[i].getSheetId() === config.gid) {
        sheet = sheets[i];
        break;
      }
    }
  }

  if (!sheet) {
    sheet = spreadsheet.getSheetByName(config.name);
  }
  if (!sheet) {
    sheet = spreadsheet.insertSheet(config.name);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(config.headers);
    const headerRange = sheet.getRange(1, 1, 1, config.headers.length);
    headerRange
      .setFontWeight('bold')
      .setFontColor('#FFFFFF')
      .setBackground(config.headerColor)
      .setVerticalAlignment('middle')
      .setWrap(true);

    sheet.setRowHeight(1, 32);
    sheet.setFrozenRows(1);

    // Apply structured column widths
    config.columnWidths.forEach((width, index) => {
      sheet.setColumnWidth(index + 1, width);
    });

    // Enable filter on header row
    headerRange.createFilter();
  }

  return sheet;
}

function formatISTTimestamp() {
  return Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss') + ' IST';
}

function buildJsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/**
 * Optional: Run this once from the Apps Script editor to pre-create both tabs
 * and inspect the structured headers before any form is submitted.
 */
function setupSheets() {
  const spreadsheet = getTargetSpreadsheet();
  getOrCreateStructuredSheet(spreadsheet, SHEET_CONFIG.business);
  getOrCreateStructuredSheet(spreadsheet, SHEET_CONFIG.professional);
}

function doGet() {
  return buildJsonResponse({
    ok: true,
    message: 'Visionary Women Google Sheets endpoint is active.',
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);

    if (!e || !e.postData || !e.postData.contents) {
      return buildJsonResponse({ ok: false, error: 'Empty request body.' });
    }

    const body = JSON.parse(e.postData.contents);
    const formType =
      body.formType === 'professional'
        ? 'professional'
        : body.formType === 'business'
        ? 'business'
        : null;

    if (!formType) {
      return buildJsonResponse({
        ok: false,
        error: 'Invalid formType. Expected "business" or "professional".',
      });
    }

    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const phone = String(body.phone || '').trim();
    const message = String(body.message || '').trim();

    if (!name || !email || !phone || !message) {
      return buildJsonResponse({
        ok: false,
        error: 'Missing required fields (name, email, phone, message).',
      });
    }

    const config = SHEET_CONFIG[formType];
    const spreadsheet = getTargetSpreadsheet();
    const sheet = getOrCreateStructuredSheet(spreadsheet, config);

    const nextSeq = sheet.getLastRow(); // Row 1 is header, so lastRow equals next 1-based sequence
    const submissionId = config.prefix + '-' + String(nextSeq).padStart(4, '0');
    const submittedAt = formatISTTimestamp();

    const rowValues =
      formType === 'business'
        ? [
            submissionId,
            submittedAt,
            name,
            email,
            phone,
            String(body.company || '').trim() || '-',
            String(body.service || '').trim() || '-',
            message,
            'New',
          ]
        : [
            submissionId,
            submittedAt,
            name,
            email,
            phone,
            String(body.qualification || '').trim() || '-',
            String(body.expertise || '').trim() || '-',
            message,
            'New',
          ];

    sheet.appendRow(rowValues);

    const addedRowIndex = sheet.getLastRow();
    const rowRange = sheet.getRange(addedRowIndex, 1, 1, config.headers.length);
    rowRange
      .setVerticalAlignment('top')
      .setWrap(true)
      .setBackground(addedRowIndex % 2 === 0 ? '#F8FAFC' : '#FFFFFF')
      .setBorder(true, true, true, true, true, true, '#E5E7EB', SpreadsheetApp.BorderStyle.SOLID);

    return buildJsonResponse({
      ok: true,
      submissionId: submissionId,
      submittedAt: submittedAt,
      sheetName: sheet.getName(),
    });
  } catch (err) {
    return buildJsonResponse({
      ok: false,
      error: err && err.message ? err.message : 'Unexpected server error.',
    });
  } finally {
    lock.releaseLock();
  }
}
