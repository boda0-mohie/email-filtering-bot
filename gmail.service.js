const { google } = require("googleapis");

async function getUnreadEmails(auth) {
  const gmail = google.gmail({ version: "v1", auth });

  const res = await gmail.users.messages.list({
    userId: "me",
    q: "is:unread",
  });

  if (!res.data.messages) return [];

  const emails = [];

  for (const msg of res.data.messages) {
    const fullMsg = await gmail.users.messages.get({
      userId: "me",
      id: msg.id,
    });

    const headers = fullMsg.data.payload.headers;
    const subject = headers.find(h => h.name === "Subject")?.value || "";
    const from = headers.find(h => h.name === "From")?.value || "";
    const date = headers.find(h => h.name === "Date")?.value || "";
    
    emails.push({
      date,
      id: msg.id,
      from,
      subject,
      body: "",
    });
  }

  return emails;
}

module.exports = { getUnreadEmails };
