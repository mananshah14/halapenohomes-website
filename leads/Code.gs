/**
 * Halapeno Homes — lead capture for halapenohomes.com
 *
 * Paste this whole file into a Google Apps Script bound to a Google Sheet
 * (Sheet → Extensions → Apps Script), run setup() once, then deploy it as a
 * web app (Deploy → New deployment → Web app, execute as Me, access: Anyone)
 * and put the web-app URL into CONFIG.leads in src/template.html.
 *
 * Every "Book a viewing" submission lands in the Leads tab and you get an
 * email. Button clicks (WhatsApp / Instagram / Email / video play) land in
 * the Clicks tab so you can see interest even before someone fills the form.
 */

const NOTIFY_EMAIL = "mananbshah1@gmail.com";            // where lead alerts go; empty = the Sheet owner's address
const LEADS_SHEET  = "Leads";
const CLICKS_SHEET = "Clicks";

const LEAD_HEADERS  = ["Received", "Name", "Phone", "Preferred viewing", "Status", "Notes", "Page", "Referrer", "UTM source", "UTM medium", "UTM campaign", "Device"];
const CLICK_HEADERS = ["Time", "Event", "Label", "Page", "Referrer", "UTM source", "UTM campaign"];
const STATUSES      = ["New", "Contacted", "Viewing booked", "Viewed", "Signed", "Not now"];

/** Run once from the editor (▶ with setup selected). Creates the tabs, headers and the Status dropdown. */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const leads = sheet_(ss, LEADS_SHEET, LEAD_HEADERS);
  const clicks = sheet_(ss, CLICKS_SHEET, CLICK_HEADERS);
  const rule = SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build();
  leads.getRange(2, 5, leads.getMaxRows() - 1, 1).setDataValidation(rule);
  leads.setFrozenRows(1); clicks.setFrozenRows(1);
  leads.setColumnWidths(1, 1, 150); leads.setColumnWidths(2, 3, 170); leads.setColumnWidths(6, 1, 260);
  Logger.log("Ready. Now Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone).");
}

/** The website POSTs JSON here (Content-Type text/plain so the browser sends it without a preflight). */
function doPost(e) {
  let d = {};
  try { d = JSON.parse(e.postData.contents || "{}"); } catch (err) { return out_({ ok: false, error: "bad json" }); }
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const when = new Date();
  const device = /Mobile|Android|iPhone/i.test(d.ua || "") ? "Phone" : "Desktop";

  if (d.type === "lead") {
    const name = String(d.name || "").trim().slice(0, 120);
    const phone = String(d.phone || "").trim().slice(0, 40);
    if (!phone) return out_({ ok: false, error: "no phone" });
    const sheet = sheet_(ss, LEADS_SHEET, LEAD_HEADERS);
    sheet.appendRow([when, txt_(name), txt_(phone), txt_(d.how), "New", "", txt_(d.page), txt_(d.referrer), txt_(d.utm_source), txt_(d.utm_medium), txt_(d.utm_campaign), device]);
    notify_(name, phone, d.how || "", d.page || "", ss.getUrl());
    return out_({ ok: true });
  }

  const sheet = sheet_(ss, CLICKS_SHEET, CLICK_HEADERS);
  sheet.appendRow([when, txt_(d.event || d.type), txt_(d.label || d.how), txt_(d.page), txt_(d.referrer), txt_(d.utm_source), txt_(d.utm_campaign)]);
  return out_({ ok: true });
}

/** Opening the web-app URL in a browser shows this — handy to check the deployment is live. */
function doGet() {
  return out_({ ok: true, service: "halapeno-leads" });
}

function notify_(name, phone, how, page, sheetUrl) {
  const to = NOTIFY_EMAIL || Session.getEffectiveUser().getEmail();
  const subject = "New viewing request — " + (name || phone);
  const body = [
    "Someone asked to see the home.",
    "",
    "Name:      " + name,
    "Phone:     " + phone,
    "Prefers:   " + how,
    "From page: " + page,
    "",
    "WhatsApp them: https://wa.me/" + phone.replace(/[^0-9]/g, ""),
    "All leads:     " + sheetUrl,
  ].join("\n");
  try { MailApp.sendEmail(to, subject, body); } catch (err) { Logger.log("mail failed: " + err); }
}

function sheet_(ss, name, headers) {
  let s = ss.getSheetByName(name);
  if (!s) { s = ss.insertSheet(name); }
  if (s.getLastRow() === 0) {
    s.appendRow(headers);
    s.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#eadccc").setFontColor("#543e2c");
  }
  return s;
}

/** Store as plain text: "+91 …" would otherwise be read as a formula (#ERROR!), and "=…" could inject one. */
function txt_(v) {
  const s = String(v == null ? "" : v).slice(0, 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
