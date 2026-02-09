require("dotenv").config();
module.exports = {
  GOOGLE: {
    SCOPES: [
      "https://www.googleapis.com/auth/gmail.readonly",
      "https://www.googleapis.com/auth/spreadsheets",
    ],
    SPREADSHEET_ID: process.env.SPREADSHEET_ID,
  },

  DISCORD: {
    token: process.env.DISCORD_TOKEN,
    channelId: process.env.DISCORD_CHANNEL_ID,
  },

  IMPORTANT_KEYWORDS: ["urgent", "invoice", "payment", "asap"],
};
