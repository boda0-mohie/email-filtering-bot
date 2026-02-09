const { google } = require("googleapis");
require("dotenv").config();

/**
 * Check if email already exists in the sheet
 * @param {object} auth - Google Sheets authentication
 * @param {string} emailId - Email ID to check
 * @returns {Promise<boolean>} - True if email exists, false otherwise
 */
async function emailExists(auth, emailId) {
  const sheets = google.sheets({ version: "v4", auth });

  // Get all email IDs from the sheet
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.SPREADSHEET_ID,
    range: "Emails!D:D",
  });

  // Get all email IDs from the sheet
  const rows = res.data.values || [];

  // Flatten the array
  const existingIds = rows.flat();

  // Check if email exists
  return existingIds.includes(emailId);
}

/**
 * Save email to the sheet
 * @param {object} auth - Google Sheets authentication
 * @param {object} email - Email object
 * @returns {Promise<void>}
 */
async function saveToSheet(auth, email) {
  const sheets = google.sheets({ version: "v4", auth });

  await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.SPREADSHEET_ID,
    range: "Emails!A:C",
    valueInputOption: "RAW",
    requestBody: {
      values: [[new Date().toISOString(), email.from, email.subject, email.id]],
    },
  });
}

module.exports = { emailExists, saveToSheet };
