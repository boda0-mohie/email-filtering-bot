const { Client, GatewayIntentBits } = require("discord.js");
require("dotenv").config();
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

async function startBot() {
  await client.login(process.env.DISCORD_TOKEN);
}

async function sendToDiscord(email) {
  const channel = await client.channels.fetch(process.env.CHANNEL_ID);
  if (!channel) return;

  await channel.send(`
    **New Important Email**
    **From:** ${email.from}
    **Subject:** ${email.subject}
    **Date:** ${email.date}
    **ID:** ${email.id}
    `);
}

module.exports = { startBot, sendToDiscord };
