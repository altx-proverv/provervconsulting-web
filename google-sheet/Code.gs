/** @OnlyCurrentDoc */
/**
 * ProVerv Consulting: receives website leads and writes them to the "Leads" tab.
 *
 * Setup (once): in the ProVerv Consulting Leads sheet, open Extensions > Apps Script,
 * replace everything with this file, then Deploy > New deployment > Web app,
 * Execute as: Me, Who has access: Anyone. Copy the Web app URL.
 */

const TOKEN = "PASTE_YOUR_TOKEN_HERE"; // must match LEADS_SHEET_TOKEN in Vercel
const TAB = "Leads";

function doPost(e) {
  let body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ ok: false, error: "bad json" });
  }
  if (body.token !== TOKEN) return reply({ ok: false, error: "unauthorized" });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB);

    if (body.action === "add") {
      const l = body.lead || {};
      sheet.appendRow([
        l.received || new Date().toISOString(),
        l.id || "",
        text(l.name),
        text(l.email),
        l.personalEmail ? "Yes" : "No",
        text(l.company),
        text(l.website),
        text(l.location),
        text(l.fn),
        text(l.challenge),
        text(l.cost),
        text(l.source),
        text(l.utmSource),
        text(l.utmMedium),
        text(l.utmCampaign),
        "No",
        "",
        "New",
        "",
      ]);
      return reply({ ok: true });
    }

    if (body.action === "booked" && body.id) {
      const ids = sheet.getRange(2, 2, Math.max(sheet.getLastRow() - 1, 1), 1).getValues();
      for (let i = ids.length - 1; i >= 0; i--) {
        if (ids[i][0] === body.id) {
          sheet.getRange(i + 2, 16, 1, 2).setValues([["Yes", new Date().toISOString()]]);
          return reply({ ok: true });
        }
      }
      return reply({ ok: false, error: "id not found" });
    }

    return reply({ ok: false, error: "unknown action" });
  } finally {
    lock.releaseLock();
  }
}

// Store user-typed values as plain text, so nothing is read as a formula.
function text(v) {
  const s = v == null ? "" : String(v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
