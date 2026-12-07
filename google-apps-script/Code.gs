/**
 * SRI ACHARI SILKS — Google Sheets Backend (Google Apps Script)
 *
 * Setup:
 * 1. Open Google Sheets (https://sheets.new) and name it "Sri Achari Silks".
 * 2. Go to Extensions -> Apps Script.
 * 3. Paste this entire file into Code.gs and save.
 * 4. Click Deploy -> New deployment -> Select type: Web app.
 * 5. Execute as: Me | Who has access: Anyone.
 * 6. Click Deploy, authorize, and copy the Web App URL.
 * 7. Paste that URL into Admin Dashboard -> "Google Sheets Setup" (or set VITE_GSHEETS_WEBAPP_URL in Vercel).
 */

const COLLECTIONS_SHEET = 'Collections';
const BOOKINGS_SHEET = 'Bookings';

const COLLECTION_HEADERS = ['id', 'sno', 'name', 'category', 'description', 'cost', 'image', 'status', 'created_at'];
const BOOKING_HEADERS = ['id', 'product_id', 'product_name', 'sno', 'cost', 'image', 'customer_name', 'phone', 'address', 'blouse_config', 'status', 'created_at'];

function getOrCreateSheet(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
  }
  return sheet;
}

function sheetToObjects(sheet) {
  const rows = sheet.getDataRange().getValues();
  if (rows.length <= 1) return [];
  const headers = rows[0];
  return rows.slice(1).map((row) => {
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = row[i];
    });
    return obj;
  });
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || 'getCollections';

  if (action === 'getCollections') {
    const sheet = getOrCreateSheet(COLLECTIONS_SHEET, COLLECTION_HEADERS);
    const items = sheetToObjects(sheet).reverse();
    return jsonResponse({ ok: true, data: items });
  }

  if (action === 'getBookings') {
    const sheet = getOrCreateSheet(BOOKINGS_SHEET, BOOKING_HEADERS);
    const items = sheetToObjects(sheet).reverse();
    return jsonResponse({ ok: true, data: items });
  }

  return jsonResponse({ ok: false, error: 'Unknown action' });
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    const action = body.action;

    if (action === 'addCollection') {
      const sheet = getOrCreateSheet(COLLECTIONS_SHEET, COLLECTION_HEADERS);
      const id = Utilities.getUuid();
      const now = new Date().toISOString();
      const p = body.payload || {};
      const row = [
        id,
        Number(p.sno || 1),
        String(p.name || ''),
        String(p.category || 'Kanchipuram'),
        String(p.description || ''),
        Number(p.cost || 0),
        String(p.image || ''),
        String(p.status || 'Live'),
        now
      ];
      sheet.appendRow(row);
      return jsonResponse({ ok: true, id: id });
    }

    if (action === 'updateCollection') {
      const sheet = getOrCreateSheet(COLLECTIONS_SHEET, COLLECTION_HEADERS);
      const rows = sheet.getDataRange().getValues();
      const targetId = String(body.id || '');
      const p = body.payload || {};

      for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][0]) === targetId) {
          sheet.getRange(i + 1, 2, 1, 7).setValues([[
            Number(p.sno || rows[i][1]),
            String(p.name || rows[i][2]),
            String(p.category || rows[i][3]),
            String(p.description || ''),
            Number(p.cost || 0),
            String(p.image || ''),
            String(p.status || 'Live')
          ]]);
          return jsonResponse({ ok: true });
        }
      }
      return jsonResponse({ ok: false, error: 'Collection not found' });
    }

    if (action === 'deleteCollection') {
      const sheet = getOrCreateSheet(COLLECTIONS_SHEET, COLLECTION_HEADERS);
      const rows = sheet.getDataRange().getValues();
      const targetId = String(body.id || '');
      for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][0]) === targetId) {
          sheet.deleteRow(i + 1);
          return jsonResponse({ ok: true });
        }
      }
      return jsonResponse({ ok: false, error: 'Collection not found' });
    }

    if (action === 'addBooking') {
      const sheet = getOrCreateSheet(BOOKINGS_SHEET, BOOKING_HEADERS);
      const id = Utilities.getUuid();
      const now = new Date().toISOString();
      const p = body.payload || {};
      const row = [
        id,
        String(p.product_id || ''),
        String(p.product_name || ''),
        String(p.sno || ''),
        Number(p.cost || 0),
        String(p.image || ''),
        String(p.customer_name || ''),
        String(p.phone || ''),
        String(p.address || ''),
        String(p.blouse_config || ''),
        String(p.status || 'New'),
        now
      ];
      sheet.appendRow(row);
      return jsonResponse({ ok: true, id: id });
    }

    if (action === 'updateBookingStatus') {
      const sheet = getOrCreateSheet(BOOKINGS_SHEET, BOOKING_HEADERS);
      const rows = sheet.getDataRange().getValues();
      const targetId = String(body.id || '');
      for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][0]) === targetId) {
          sheet.getRange(i + 1, 11).setValue(String(body.status || 'Confirmed'));
          return jsonResponse({ ok: true });
        }
      }
      return jsonResponse({ ok: false, error: 'Booking not found' });
    }

    return jsonResponse({ ok: false, error: 'Unknown action' });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  }
}
