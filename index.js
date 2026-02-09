const { authorize } = require("./google.auth");
const { getUnreadEmails } = require("./gmail.service");
const { isImportantEmail } = require("./filter");
const { saveToSheet, emailExists } = require("./sheets.service");
const { startBot, sendToDiscord } = require("./discord.service");

async function start() {
  const auth = await authorize();
  await startBot();

  const emails = await getUnreadEmails(auth);

  for (const email of emails) {
    // Check if email is important
    if (!isImportantEmail(email)) continue;

    // Check if email already exists in the sheet
    if (await emailExists(auth, email.id)) continue;

    // Send email to Discord
    await sendToDiscord(email);

    // Save email to the sheet
    await saveToSheet(auth, email);
  }
}

start();
